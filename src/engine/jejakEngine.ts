import {
  ExtractionDraft,
  GapNode,
  RankedSenior,
  RedactionHit,
  SelectionStage,
  SeniorCard,
  StudentProfile,
  TrackCategory,
  WeeklyActionPlan,
} from '../types';
import { CCIT_AI_ARTIFACTS, CCIT_AI_COURSES } from '../data/ccitAiCards';

function inferCardSkills(card: SeniorCard): string[] {
  const skills = new Set<string>(['Python']);
  const blob = `${card.track} ${card.coursesUsed.join(' ')} ${card.artifacts.join(' ')} ${card.keyTakeaway} ${card.prepTip}`.toLowerCase();
  if (/sql|database|data eng|pipeline|window/.test(blob)) skills.add('SQL & Data Cleaning');
  if (/deep learning|pytorch|tensorflow|neural|quantiz/.test(blob)) skills.add('PyTorch / TensorFlow');
  if (/machine learning|tabular|shap|imbalance|classification/.test(blob)) skills.add('Scikit-Learn & Tabular ML');
  if (/nlp|rag|llm|slang|chatbot|prompt/.test(blob)) skills.add('NLP / RAG / LLM Eval');
  if (/vision|yolo|opencv|cctv|image/.test(blob)) skills.add('OpenCV / YOLO');
  if (/fastapi|docker|api|backend|mlops|cloud/.test(blob)) skills.add('FastAPI & Docker');
  if (/github|readme|evaluation|repo/.test(blob)) skills.add('Git & Evaluation README');
  return Array.from(skills);
}

function matchesSemantically(userItem: string, cardBlob: string): boolean {
  const q = userItem.trim().toLowerCase();
  if (!q) return false;
  if (cardBlob.includes(q)) return true;

  // Lightweight semantic alias groups to simulate embedding similarity on custom inputs
  const aliasGroups: string[][] = [
    ['nlp', 'rag', 'llm', 'langchain', 'huggingface', 'transformer', 'chatbot', 'bert', 'gpt', 'prompt'],
    ['vision', 'cv', 'yolo', 'opencv', 'cnn', 'image', 'segmentation', 'detection', 'ocr'],
    ['sql', 'postgres', 'postgresql', 'duckdb', 'dbt', 'airflow', 'spark', 'pyspark', 'etl', 'pipeline', 'bigquery'],
    ['fastapi', 'docker', 'kubernetes', 'k8s', 'mlops', 'backend', 'api', 'rest', 'cloud', 'aws', 'gcp'],
    ['pytorch', 'tensorflow', 'keras', 'deep learning', 'neural', 'onnx', 'quantization'],
    ['sklearn', 'scikit', 'xgboost', 'lightgbm', 'tabular', 'shap', 'kaggle', 'pandas', 'statistics', 'a/b'],
  ];

  for (const group of aliasGroups) {
    if (group.some((term) => q.includes(term)) && group.some((term) => cardBlob.includes(term))) {
      return true;
    }
  }
  return false;
}

export function rankClosestSeniors(
  cards: SeniorCard[],
  profile: StudentProfile
): RankedSenior[] {
  const pool = cards.filter((c) => {
    const trackMatch = c.track === profile.targetTrack;
    const companyMatch =
      profile.targetCompany === 'Any' || c.company === profile.targetCompany;
    return trackMatch && companyMatch;
  });

  const targetPool = pool.length > 0 ? pool : cards.filter((c) => c.track === profile.targetTrack);

  return targetPool
    .map((card) => {
      const cardSkills = inferCardSkills(card);
      const cardBlob = `${card.track} ${card.position} ${card.coursesUsed.join(' ')} ${card.artifacts.join(' ')} ${card.keyTakeaway} ${card.prepTip}`.toLowerCase();

      const sharedCourses = card.coursesUsed.filter(
        (course) =>
          profile.coursesCompleted.includes(course) ||
          profile.coursesCompleted.some((u) => matchesSemantically(u, course.toLowerCase()))
      );
      const missingCourses = card.coursesUsed.filter(
        (course) => !sharedCourses.includes(course)
      );
      const sharedSkills = cardSkills.filter(
        (skill) =>
          profile.skills.includes(skill) ||
          profile.skills.some((u) => matchesSemantically(u, skill.toLowerCase()))
      );
      const customSemanticBonus =
        profile.skills.filter((s) => !cardSkills.includes(s) && matchesSemantically(s, cardBlob)).length * 4 +
        profile.coursesCompleted.filter((c) => !card.coursesUsed.includes(c) && matchesSemantically(c, cardBlob)).length * 3 +
        profile.artifactsBuilt.filter((a) => !card.artifacts.includes(a) && matchesSemantically(a, cardBlob)).length * 5;

      const sharedArtifacts = card.artifacts.filter(
        (art) =>
          profile.artifactsBuilt.includes(art) ||
          profile.artifactsBuilt.some((u) => matchesSemantically(u, art.toLowerCase()))
      );
      const missingArtifacts = card.artifacts.filter(
        (art) => !sharedArtifacts.includes(art)
      );

      const courseRatio =
        card.coursesUsed.length > 0
          ? sharedCourses.length / card.coursesUsed.length
          : 0.5;
      const skillRatio =
        cardSkills.length > 0 ? sharedSkills.length / cardSkills.length : 0.5;
      const artifactRatio =
        card.artifacts.length > 0
          ? sharedArtifacts.length / card.artifacts.length
          : 0.5;

      // Deterministic weighted similarity proxy (0-100) simulating pgvector profile embedding
      const outcomeBonus = card.outcome === 'Accepted' ? 5 : 0;
      const rawScore = Math.round(
        courseRatio * 36 +
          skillRatio * 26 +
          artifactRatio * 28 +
          Math.min(12, customSemanticBonus) +
          outcomeBonus
      );
      const similarityScore = Math.max(15, Math.min(98, rawScore));

      return {
        card,
        similarityScore,
        sharedCourses,
        sharedSkills,
        sharedArtifacts,
        missingArtifacts,
        missingCourses,
      };
    })
    .sort((a, b) => {
      if (a.card.outcome !== b.card.outcome) {
        return a.card.outcome === 'Accepted' ? -1 : 1;
      }
      return b.similarityScore - a.similarityScore;
    });
}

export function buildGapMap(
  rankedSeniors: RankedSenior[],
  profile: StudentProfile
): GapNode[] {
  const accepted = rankedSeniors.filter((r) => r.card.outcome === 'Accepted');
  const referenceSet = accepted.length > 0 ? accepted : rankedSeniors;
  const total = referenceSet.length;

  const nodes: GapNode[] = [];

  // 1. Courses column (top 4 courses across reference seniors)
  const courseCounts = new Map<string, string[]>();
  referenceSet.forEach(({ card }) => {
    card.coursesUsed.forEach((course) => {
      const list = courseCounts.get(course) ?? [];
      list.push(card.id);
      courseCounts.set(course, list);
    });
  });

  Array.from(courseCounts.entries())
    .sort((a, b) => b[1].length - a[1].length)
    .slice(0, 4)
    .forEach(([course, citedCardIds], idx) => {
      const shown = profile.coursesCompleted.includes(course);
      nodes.push({
        id: `course-${idx}`,
        column: 'courses',
        label: course,
        detail: shown
          ? 'Completed in your CCIT FTUI profile'
          : `Used by ${citedCardIds.length} of ${total} accepted seniors`,
        status: shown ? 'shown' : 'gap',
        seniorCount: citedCardIds.length,
        totalSeniors: total,
        citedCardIds,
      });
    });

  // 2. Portfolio Artifacts column (top 3 artifacts)
  const artifactCounts = new Map<string, string[]>();
  referenceSet.forEach(({ card }) => {
    card.artifacts.forEach((art) => {
      const list = artifactCounts.get(art) ?? [];
      list.push(card.id);
      artifactCounts.set(art, list);
    });
  });

  Array.from(artifactCounts.entries())
    .sort((a, b) => b[1].length - a[1].length)
    .slice(0, 3)
    .forEach(([art, citedCardIds], idx) => {
      const shown = profile.artifactsBuilt.includes(art);
      nodes.push({
        id: `artifact-${idx}`,
        column: 'artifacts',
        label: art,
        detail: shown
          ? 'Already shown in your portfolio'
          : `Present in ${citedCardIds.length} of ${total} accepted seniors`,
        status: shown ? 'shown' : 'gap',
        seniorCount: citedCardIds.length,
        totalSeniors: total,
        citedCardIds,
      });
    });

  // 3. Selection Stages column (top 3 stages, including where unsuccessful seniors stopped)
  const stageCounts = new Map<SelectionStage, string[]>();
  const failedStages = new Set<SelectionStage>();
  rankedSeniors.forEach(({ card }) => {
    card.stages.forEach((st) => {
      if (st === 'CV Screening' || st === 'HR Interview') return;
      const list = stageCounts.get(st) ?? [];
      list.push(card.id);
      stageCounts.set(st, list);
    });
    if (card.outcome === 'Unsuccessful' && card.stoppedAtStage) {
      failedStages.add(card.stoppedAtStage);
    }
  });

  Array.from(stageCounts.entries())
    .sort((a, b) => b[1].length - a[1].length)
    .slice(0, 3)
    .forEach(([stage, citedCardIds], idx) => {
      const isRisky = failedStages.has(stage);
      nodes.push({
        id: `stage-${idx}`,
        column: 'stages',
        label: stage,
        detail: isRisky
          ? 'Common drop-off point in unsuccessful peer cards'
          : `Reported in ${citedCardIds.length} senior trajectories`,
        status: isRisky ? 'gap' : 'shown',
        seniorCount: citedCardIds.length,
        totalSeniors: rankedSeniors.length,
        citedCardIds,
      });
    });

  // 4. Target node
  nodes.push({
    id: 'target-role',
    column: 'target',
    label:
      profile.targetCompany === 'Any'
        ? profile.targetTrack
        : `${profile.targetTrack} at ${profile.targetCompany}`,
    detail: `${accepted.length} accepted, ${rankedSeniors.length - accepted.length} unsuccessful peer records`,
    status: 'target',
    seniorCount: accepted.length,
    totalSeniors: rankedSeniors.length,
    citedCardIds: rankedSeniors.slice(0, 3).map((r) => r.card.id),
  });

  return nodes;
}

export function buildWeeklyAction(
  rankedSeniors: RankedSenior[],
  gapNodes: GapNode[],
  profile: StudentProfile
): WeeklyActionPlan {
  const firstArtifactGap = gapNodes.find(
    (n) => n.column === 'artifacts' && n.status === 'gap'
  );
  const firstCourseGap = gapNodes.find(
    (n) => n.column === 'courses' && n.status === 'gap'
  );

  const primaryCard = rankedSeniors[0]?.card;
  const cautionCard = rankedSeniors.find((r) => r.card.outcome === 'Unsuccessful')?.card;

  const citedIds = Array.from(
    new Set(
      [
        ...(firstArtifactGap?.citedCardIds.slice(0, 2) ?? []),
        primaryCard?.id,
        cautionCard?.id,
      ].filter((id): id is string => Boolean(id))
    )
  ).slice(0, 3);

  if (!primaryCard) {
    return {
      title: 'Publish your first documented CCIT FTUI AI course repository',
      durationMinutes: 10,
      whyItMatters: 'No matching senior records were found for this filter combination.',
      citedCardIds: [],
      groundedExplanation:
        'Broaden the target company filter to "Any" to compare against all anonymized CCIT FTUI AI records in this track.',
    };
  }

  const title = primaryCard.weeklyActionSuggestion;
  const gapSummary = firstArtifactGap
    ? `Your biggest gap for ${profile.targetTrack} is "${firstArtifactGap.label}" (${firstArtifactGap.seniorCount} of ${firstArtifactGap.totalSeniors} accepted seniors had it).`
    : firstCourseGap
      ? `You already cover the core portfolio artifacts. Next priority is applying "${firstCourseGap.label}" concepts.`
      : `Your profile already aligns strongly with accepted seniors in ${profile.targetTrack}. Focus on polishing your interview walkthrough.`;

  const cautionSentence = cautionCard
    ? ` Watch out for ${cautionCard.stoppedAtStage ?? 'screening'}: ${cautionCard.id} (${cautionCard.company}) noted that ${cautionCard.keyTakeaway.charAt(0).toLowerCase()}${cautionCard.keyTakeaway.slice(1)}`
    : '';

  return {
    title,
    durationMinutes: 10,
    whyItMatters: gapSummary,
    citedCardIds: citedIds,
    groundedExplanation: `${gapSummary} ${primaryCard.id} (${primaryCard.company}) specifically reported: "${primaryCard.prepTip}"${cautionSentence}`,
  };
}

export function runPdpSafeExtraction(input: {
  company: string;
  position: string;
  track: TrackCategory;
  period: string;
  outcome: 'Accepted' | 'Unsuccessful';
  stoppedAtStage?: SelectionStage;
  creditConversion: string;
  coursesUsed: string[];
  freeText: string;
}): ExtractionDraft {
  let sanitized = input.freeText;
  const redactions: RedactionHit[] = [];

  // 1. Personal name / NIM / campus email redaction (never sent to model)
  const namePatterns = [
    /\b(?:I'm|I am|my name is|nama saya)\s+[A-Z][a-z]+(?:\s+[A-Z][a-z]+)?/gi,
    /\bNIM\s*[:#]?\s*\d{6,12}\b/gi,
    /\b[a-zA-Z0-9._%+-]+@(?:ccit\.ft\.)?ui\.ac\.id\b/gi,
  ];
  namePatterns.forEach((regex) => {
    sanitized = sanitized.replace(regex, (match) => {
      redactions.push({
        category: 'Personal Name / ID',
        matchedText: match,
        action: 'Stripped locally before model call (PDP minimal data)',
      });
      return '[REDACTED_IDENTITY]';
    });
  });

  // 2. GPA / IPK redaction
  const gpaRegex = /\b(?:GPA|IPK)\s*(?:was|is|saya|:)?\s*\d[.,]\d{1,2}\b/gi;
  sanitized = sanitized.replace(gpaRegex, (match) => {
    redactions.push({
      category: 'GPA / Grade',
      matchedText: match,
      action: 'Excluded (Jejak cards never store grades or GPA)',
    });
    return '[EXCLUDED_GRADE]';
  });

  // 3. Allowance / Stipend redaction
  const allowanceRegex =
    /(?:monthly\s+allowance|allowance|stipend|uang\s+saku|gaji)[^.!?\n]*(?:Rp\.?\s*[\d.,]+|\d+\s*(?:juta|jt|rb|ribu))[^.!?\n]*/gi;
  sanitized = sanitized.replace(allowanceRegex, (match) => {
    redactions.push({
      category: 'Allowance / Stipend',
      matchedText: match.trim(),
      action: 'Excluded (Jejak cards never store allowance or salary)',
    });
    return '[EXCLUDED_ALLOWANCE]';
  });

  // 4. Test question leak redaction
  const testQRegex =
    /(?:exact\s+test\s+question|soal\s+tes|exact\s+leetcode\s+question)[^.!?\n]*/gi;
  sanitized = sanitized.replace(testQRegex, (match) => {
    redactions.push({
      category: 'Test Question Leak',
      matchedText: match.trim(),
      action: 'Excluded (Jejak cards never store specific test questions)',
    });
    return '[EXCLUDED_TEST_QUESTION]';
  });

  // Extract stages mentioned in sanitized text
  const stageKeywords: Array<{ stage: SelectionStage; re: RegExp }> = [
    { stage: 'CV Screening', re: /\bcv\b|screening/i },
    { stage: 'Online Test', re: /online test|assessment|hackerrank|sql/i },
    { stage: 'Take-Home Case', re: /take-home|case study|project test/i },
    { stage: 'Technical Interview', re: /technical interview|technical round|coding interview/i },
    { stage: 'User Interview', re: /user interview|hiring manager/i },
    { stage: 'HR Interview', re: /\bhr\b/i },
  ];
  const detectedStages = stageKeywords
    .filter(({ re }) => re.test(sanitized))
    .map(({ stage }) => stage);
  const stages: SelectionStage[] =
    detectedStages.length > 0 ? detectedStages : ['CV Screening', 'Technical Interview'];

  // Detect courses from text + fixed fields
  const detectedCourses = CCIT_AI_COURSES.filter(
    (c) =>
      input.coursesUsed.includes(c) ||
      sanitized.toLowerCase().includes(c.toLowerCase())
  );

  // Detect portfolio artifacts
  const artifactMatchers: Array<{ label: string; re: RegExp }> = [
    { label: CCIT_AI_ARTIFACTS[0], re: /github|readme|evaluation|repo/i },
    { label: CCIT_AI_ARTIFACTS[1], re: /nlp|rag|chatbot|llm/i },
    { label: CCIT_AI_ARTIFACTS[2], re: /vision|yolo|detection|opencv/i },
    { label: CCIT_AI_ARTIFACTS[3], re: /sql|pipeline|airflow|dbt|duckdb/i },
    { label: CCIT_AI_ARTIFACTS[4], re: /fastapi|docker|api|serving/i },
    { label: CCIT_AI_ARTIFACTS[5], re: /kaggle|datathon|competition/i },
  ];
  const artifacts = artifactMatchers
    .filter(({ re }) => re.test(sanitized))
    .map(({ label }) => label);

  // Clean sentences for takeaway & tip
  const cleanSentences = sanitized
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(
      (s) =>
        s.length > 25 &&
        !s.includes('[REDACTED_IDENTITY]') &&
        !s.includes('[EXCLUDED_GRADE]') &&
        !s.includes('[EXCLUDED_ALLOWANCE]') &&
        !s.includes('[EXCLUDED_TEST_QUESTION]')
    );

  const tipSentence =
    cleanSentences.find((s) => /tip|advice|practice|add|focus|prepare/i.test(s)) ??
    'Document evaluation trade-offs clearly in your public course repository before applying.';

  const takeawaySentence =
    cleanSentences.find((s) => s !== tipSentence && /review|help|pass|care|stage|interview/i.test(s)) ??
    cleanSentences[0] ??
    'Structured preparation around department coursework and a documented project made the selection stages predictable.';

  const cleanedTip = tipSentence.replace(/^tip for juniors:\s*/i, '');
  const formattedTip = cleanedTip.charAt(0).toUpperCase() + cleanedTip.slice(1);

  return {
    sanitizedPromptPreview: sanitized,
    redactions,
    extractedCard: {
      company: input.company.trim() || 'Partner Tech Company',
      sector: 'Technology',
      position: input.position.trim() || 'AI / ML Intern',
      track: input.track,
      period: input.period,
      outcome: input.outcome,
      stoppedAtStage: input.outcome === 'Unsuccessful' ? input.stoppedAtStage : undefined,
      creditConversion: input.outcome === 'Accepted' ? input.creditConversion : 'Not converted',
      coursesUsed: detectedCourses.length > 0 ? detectedCourses : ['Python Programming', 'Machine Learning'],
      artifacts: artifacts.length > 0 ? artifacts : [CCIT_AI_ARTIFACTS[0]],
      stages,
      keyTakeaway: takeawaySentence,
      prepTip: formattedTip,
      weeklyActionSuggestion: formattedTip,
      isUserSubmitted: true,
    },
  };
}
