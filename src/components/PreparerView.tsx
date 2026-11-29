import React, { useEffect, useMemo, useState } from 'react';
import { GapNode, SeniorCard, StudentProfile, TrackCategory } from '../types';
import { ALL_TRACKS, CCIT_AI_ARTIFACTS, CCIT_AI_COURSES, CCIT_AI_SKILLS } from '../data/ccitAiCards';
import { buildGapMap, buildWeeklyAction, rankClosestSeniors } from '../engine/jejakEngine';
import { AlertIcon, CheckIcon } from './Icons';
import { PixelCardIcon, PixelMapIcon, PixelMatchIcon, PixelProfileIcon } from './PixelArt';

interface PreparerViewProps {
  cards: SeniorCard[];
  profile: StudentProfile;
  aiOfflineMode: boolean;
  profileOpenTick?: number;
  onUpdateProfile: (next: StudentProfile) => void;
  onInspectCardById: (id: string) => void;
  onGoToContributor: () => void;
}

export const PreparerView: React.FC<PreparerViewProps> = ({
  cards,
  profile,
  aiOfflineMode,
  profileOpenTick = 0,
  onUpdateProfile,
  onInspectCardById,
  onGoToContributor,
}) => {
  const [showProfileEditor, setShowProfileEditor] = useState(false);

  useEffect(() => {
    if (profileOpenTick > 0) {
      setShowProfileEditor(true);
    }
  }, [profileOpenTick]);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [actionCompleted, setActionCompleted] = useState(false);
  const [matchStep, setMatchStep] = useState<'idle' | 'embedding' | 'ranking' | 'done'>('done');
  const [customCourse, setCustomCourse] = useState('');
  const [customSkill, setCustomSkill] = useState('');
  const [customArtifact, setCustomArtifact] = useState('');

  const addCustomCourse = () => {
    const val = customCourse.trim();
    if (!val || profile.coursesCompleted.includes(val)) return;
    onUpdateProfile({ ...profile, coursesCompleted: [...profile.coursesCompleted, val] });
    setCustomCourse('');
  };

  const addCustomSkill = () => {
    const val = customSkill.trim();
    if (!val || profile.skills.includes(val)) return;
    onUpdateProfile({ ...profile, skills: [...profile.skills, val] });
    setCustomSkill('');
  };

  const addCustomArtifact = () => {
    const val = customArtifact.trim();
    if (!val || profile.artifactsBuilt.includes(val)) return;
    onUpdateProfile({ ...profile, artifactsBuilt: [...profile.artifactsBuilt, val] });
    setCustomArtifact('');
  };

  const handleRunAiMatch = () => {
    if (aiOfflineMode) {
      setMatchStep('done');
      return;
    }
    setMatchStep('embedding');
    window.setTimeout(() => setMatchStep('ranking'), 280);
    window.setTimeout(() => setMatchStep('done'), 620);
  };

  const companiesInTrack = useMemo(() => {
    const set = new Set<string>();
    cards
      .filter((c) => c.track === profile.targetTrack)
      .forEach((c) => set.add(c.company));
    return Array.from(set).sort();
  }, [cards, profile.targetTrack]);

  const rankedSeniors = useMemo(() => rankClosestSeniors(cards, profile), [cards, profile]);
  const gapNodes = useMemo(() => buildGapMap(rankedSeniors, profile), [rankedSeniors, profile]);
  const weeklyAction = useMemo(
    () => buildWeeklyAction(rankedSeniors, gapNodes, profile),
    [rankedSeniors, gapNodes, profile]
  );

  const activeNode: GapNode | null = useMemo(() => {
    if (selectedNodeId) {
      return gapNodes.find((n) => n.id === selectedNodeId) ?? null;
    }
    return gapNodes.find((n) => n.status === 'gap') ?? gapNodes[0] ?? null;
  }, [gapNodes, selectedNodeId]);

  const toggleCourse = (course: string) => {
    const exists = profile.coursesCompleted.includes(course);
    const next = exists
      ? profile.coursesCompleted.filter((c) => c !== course)
      : [...profile.coursesCompleted, course];
    onUpdateProfile({ ...profile, coursesCompleted: next });
  };

  const toggleSkill = (skill: string) => {
    const exists = profile.skills.includes(skill);
    const next = exists
      ? profile.skills.filter((s) => s !== skill)
      : [...profile.skills, skill];
    onUpdateProfile({ ...profile, skills: next });
  };

  const toggleArtifact = (artifact: string) => {
    const exists = profile.artifactsBuilt.includes(artifact);
    const next = exists
      ? profile.artifactsBuilt.filter((a) => a !== artifact)
      : [...profile.artifactsBuilt, artifact];
    onUpdateProfile({ ...profile, artifactsBuilt: next });
  };

  const columns: Array<{ key: GapNode['column']; step: string; title: string }> = [
    { key: 'courses', step: '01', title: 'Courses' },
    { key: 'artifacts', step: '02', title: 'Portfolio' },
    { key: 'stages', step: '03', title: 'Hurdles' },
    { key: 'target', step: '04', title: 'Target' },
  ];

  const gapCount = gapNodes.filter((n) => n.status === 'gap').length;
  const shownCount = gapNodes.filter((n) => n.status === 'shown').length;

  return (
    <div className="space-y-6">
      {/* Header + Target Selector */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b-2 border-[var(--px-card-edge)]">
        <div className="space-y-1.5">
          <div className="px-kicker">02 · Preparer Path &amp; Gap Map</div>
          <h1 className="font-pixel text-3xl sm:text-4xl font-bold leading-tight">
            Your <span className="px-highlight">internship path map</span>
          </h1>
          <p className="text-sm text-[var(--muted)] max-w-2xl">
            Plain-rule comparison between your CCIT FTUI AI profile and the closest anonymized
            seniors. Click any map node to trace it back to source cards.
          </p>
        </div>

        <div className="flex flex-wrap items-end gap-2.5">
          <div>
            <label htmlFor="prep-track" className="block font-px-label text-[10px] text-[var(--muted)] mb-1">
              Target track
            </label>
            <select
              id="prep-track"
              value={profile.targetTrack}
              onChange={(e) => {
                setSelectedNodeId(null);
                setActionCompleted(false);
                onUpdateProfile({
                  ...profile,
                  targetTrack: e.target.value as TrackCategory,
                  targetCompany: 'Any',
                });
              }}
              className="px-input min-h-[40px] px-3 py-1.5 text-sm"
            >
              {ALL_TRACKS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="prep-company" className="block font-px-label text-[10px] text-[var(--muted)] mb-1">
              Company focus
            </label>
            <select
              id="prep-company"
              value={profile.targetCompany}
              onChange={(e) => {
                setSelectedNodeId(null);
                onUpdateProfile({ ...profile, targetCompany: e.target.value });
              }}
              className="px-input min-h-[40px] px-3 py-1.5 text-sm"
            >
              <option value="Any">All companies in track</option>
              {companiesInTrack.map((comp) => (
                <option key={comp} value={comp}>
                  {comp}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            aria-expanded={showProfileEditor}
            onClick={() => setShowProfileEditor((v) => !v)}
            className={showProfileEditor ? 'px-btn-primary px-btn-sm !min-h-[40px]' : 'px-btn-quiet px-btn-sm !min-h-[40px]'}
          >
            {showProfileEditor ? 'Hide My Profile' : 'Edit My Profile'} ({profile.coursesCompleted.length}c · {profile.skills.length}s · {profile.artifactsBuilt.length}p)
          </button>
        </div>
      </div>

      {/* Compact 1-Line Profile Summary Bar (keeps Visual Gap Map above the fold on projectors) */}
      {!showProfileEditor && (
        <div className="px-card-cream px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-8 h-8 bg-[var(--surface)] border-2 border-[var(--px-edge)] flex items-center justify-center shrink-0">
              <PixelProfileIcon className="w-5 h-5" />
            </span>
            <div className="text-xs min-w-0">
              <span className="font-bold text-[var(--ink)]">Your Profile (Sem {profile.semester}): </span>
              <span className="font-mono-id text-[var(--muted)]">
                {profile.coursesCompleted.length} courses · {profile.skills.length} skills ·{' '}
                {profile.artifactsBuilt.length} projects
              </span>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowProfileEditor(true)}
              className="px-btn-quiet px-btn-sm"
            >
              Edit courses, skills &amp; projects
            </button>
            <button
              type="button"
              onClick={handleRunAiMatch}
              className="px-btn-primary px-btn-sm"
            >
              {matchStep === 'done' ? 'Match My Profile' : 'Matching...'}
            </button>
          </div>
        </div>
      )}

      {/* Prominent Student Profile Builder (Input for AI Similarity Matching) */}
      {showProfileEditor && (
        <section
          id="student-profile-builder"
          aria-label="Your Student Profile"
          className="px-card-cream p-5 space-y-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b-2 border-[var(--px-card-edge)]">
            <div>
              <div className="px-kicker">Your Profile · Input for AI Matching</div>
              <h2 className="font-pixel text-xl font-bold mt-1">
                Select your courses, skills &amp; portfolio to match with closest seniors
              </h2>
              <p className="text-xs text-[var(--muted)] mt-0.5">
                AI embeds your profile to rank the closest senior trajectories below, then plain
                rules compute your exact Gap Map.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <label htmlFor="profile-semester" className="font-mono-id text-xs font-bold text-[var(--muted)]">
                Sem:
              </label>
              <select
                id="profile-semester"
                value={profile.semester}
                onChange={(e) =>
                  onUpdateProfile({ ...profile, semester: Number(e.target.value) })
                }
                className="px-input min-h-[36px] px-2 py-1 text-xs font-mono-id font-bold"
              >
                {[3, 4, 5, 6, 7, 8].map((s) => (
                  <option key={s} value={s}>
                    Semester {s}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => setShowProfileEditor(false)}
                className="px-btn-quiet px-btn-sm"
              >
                Collapse
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Column 1: Courses (Presets + Custom Input) */}
            <div className="space-y-2.5">
              <div className="font-px-label text-[10px] text-[var(--muted)]">
                1. Courses completed ({profile.coursesCompleted.length})
              </div>
              <div className="flex flex-wrap gap-1.5">
                {Array.from(new Set([...CCIT_AI_COURSES, ...profile.coursesCompleted])).map((course) => {
                  const active = profile.coursesCompleted.includes(course);
                  const isCustom = !CCIT_AI_COURSES.includes(course);
                  return (
                    <button
                      key={course}
                      type="button"
                      onClick={() => toggleCourse(course)}
                      className={`px-2.5 py-1.5 text-xs border-2 transition ${
                        active
                          ? 'bg-[var(--canary)] border-[var(--px-edge)] text-[var(--ink)] font-bold'
                          : 'bg-[var(--surface)] border-[var(--px-card-edge)] text-[var(--muted)] hover:border-[var(--px-edge)]'
                      }`}
                    >
                      {course}
                      {isCustom ? ' ×' : ''}
                    </button>
                  );
                })}
              </div>
              <div className="flex gap-1.5 pt-1">
                <input
                  type="text"
                  aria-label="Add custom course"
                  value={customCourse}
                  onChange={(e) => setCustomCourse(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addCustomCourse();
                    }
                  }}
                  placeholder="Add other course (e.g. Big Data)..."
                  className="px-input flex-1 min-w-0 px-2.5 py-1.5 text-xs"
                />
                <button type="button" onClick={addCustomCourse} className="px-btn-quiet px-btn-sm !min-h-[32px]">
                  + Add
                </button>
              </div>
            </div>

            {/* Column 2: Technical Skills (Presets + Custom Input) */}
            <div className="space-y-2.5">
              <div className="font-px-label text-[10px] text-[var(--muted)]">
                2. Technical skills ({profile.skills.length})
              </div>
              <div className="flex flex-wrap gap-1.5">
                {Array.from(new Set([...CCIT_AI_SKILLS, ...profile.skills])).map((skill) => {
                  const active = profile.skills.includes(skill);
                  const isCustom = !CCIT_AI_SKILLS.includes(skill);
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => toggleSkill(skill)}
                      className={`px-2.5 py-1.5 text-xs border-2 transition ${
                        active
                          ? 'bg-[var(--mint-bg)] border-[var(--px-edge)] text-[var(--mint-ink)] font-bold'
                          : 'bg-[var(--surface)] border-[var(--px-card-edge)] text-[var(--muted)] hover:border-[var(--px-edge)]'
                      }`}
                    >
                      {skill}
                      {isCustom ? ' ×' : ''}
                    </button>
                  );
                })}
              </div>
              <div className="flex gap-1.5 pt-1">
                <input
                  type="text"
                  aria-label="Add custom skill"
                  value={customSkill}
                  onChange={(e) => setCustomSkill(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addCustomSkill();
                    }
                  }}
                  placeholder="Add other skill (e.g. LangChain, PySpark)..."
                  className="px-input flex-1 min-w-0 px-2.5 py-1.5 text-xs"
                />
                <button type="button" onClick={addCustomSkill} className="px-btn-quiet px-btn-sm !min-h-[32px]">
                  + Add
                </button>
              </div>
            </div>

            {/* Column 3: Portfolio & Projects (Presets + Custom Input) */}
            <div className="space-y-2.5">
              <div className="font-px-label text-[10px] text-[var(--muted)]">
                3. Portfolio / projects built ({profile.artifactsBuilt.length})
              </div>
              <div className="space-y-1.5">
                {Array.from(new Set([...CCIT_AI_ARTIFACTS, ...profile.artifactsBuilt])).map((art) => {
                  const active = profile.artifactsBuilt.includes(art);
                  return (
                    <label
                      key={art}
                      className="flex items-center gap-2.5 text-xs p-2 border-2 border-[var(--px-card-edge)] bg-[var(--surface)] hover:border-[var(--px-edge)] transition"
                    >
                      <input
                        type="checkbox"
                        checked={active}
                        onChange={() => toggleArtifact(art)}
                        className="accent-[var(--ink)] w-4 h-4 shrink-0"
                      />
                      <span className={active ? 'font-bold text-[var(--ink)]' : 'text-[var(--muted)]'}>
                        {art}
                      </span>
                    </label>
                  );
                })}
              </div>
              <div className="flex gap-1.5 pt-1">
                <input
                  type="text"
                  aria-label="Add custom project or portfolio"
                  value={customArtifact}
                  onChange={(e) => setCustomArtifact(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addCustomArtifact();
                    }
                  }}
                  placeholder="Add other project (e.g. OCR invoice app)..."
                  className="px-input flex-1 min-w-0 px-2.5 py-1.5 text-xs"
                />
                <button type="button" onClick={addCustomArtifact} className="px-btn-quiet px-btn-sm !min-h-[32px]">
                  + Add
                </button>
              </div>
            </div>
          </div>

          {/* Action Bar: Run AI Match */}
          <div className="pt-4 border-t-2 border-[var(--px-card-edge)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs text-[var(--muted)]">
              Your profile:{' '}
              <span className="font-mono-id font-bold text-[var(--ink)]">
                {profile.coursesCompleted.length} courses · {profile.skills.length} skills ·{' '}
                {profile.artifactsBuilt.length} projects
              </span>{' '}
              (anonymous, no name shared)
            </p>
            <button
              type="button"
              onClick={handleRunAiMatch}
              className="px-btn-primary px-btn-sm shrink-0"
            >
              {matchStep === 'embedding'
                ? 'Reading your profile...'
                : matchStep === 'ranking'
                  ? 'Finding closest seniors...'
                  : 'Match My Profile'}
            </button>
          </div>
        </section>
      )}

      {/* How Matching Works: Visual, Plain-Language 3-Step Strip */}
      <section
        aria-label="How Jejak matches your profile"
        className="px-card p-5 space-y-3.5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="px-kicker">How Jejak Matches You</div>
          <span className="font-mono-id text-[11px] text-[var(--muted)]">
            {aiOfflineMode
              ? 'AI paused · Using direct filters instead'
              : matchStep === 'done'
                ? `Compared with ${rankedSeniors.length} senior stories in ${profile.targetTrack}`
                : 'Finding closest seniors...'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-xs">
          {/* Step 1: Read Profile */}
          <div
            className={`p-3.5 border-2 transition flex items-start gap-3 ${
              aiOfflineMode
                ? 'bg-[var(--amber-bg)] border-[var(--amber-border)]'
                : matchStep === 'embedding'
                  ? 'bg-[var(--canary-soft)] border-[var(--px-edge)]'
                  : 'bg-[var(--page)] border-[var(--px-card-edge)]'
            }`}
          >
            <span className="w-9 h-9 bg-[var(--surface)] border-2 border-[var(--px-edge)] flex items-center justify-center shrink-0">
              <PixelProfileIcon className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-[var(--ink)]">1. Read your profile</span>
                <span className="font-mono-id text-[10px] font-bold text-[var(--mint-ink)]">
                  {aiOfflineMode ? 'PAUSED' : 'PRIVATE'}
                </span>
              </div>
              <p className="text-[var(--muted)] mt-1 leading-relaxed">
                Uses your {profile.coursesCompleted.length} courses, {profile.skills.length}{' '}
                skills, and {profile.artifactsBuilt.length} projects. Your name is never shared.
              </p>
            </div>
          </div>

          {/* Step 2: Find Closest Seniors */}
          <div
            className={`p-3.5 border-2 transition flex items-start gap-3 ${
              aiOfflineMode
                ? 'bg-[var(--amber-bg)] border-[var(--amber-border)]'
                : matchStep === 'ranking'
                  ? 'bg-[var(--canary-soft)] border-[var(--px-edge)]'
                  : 'bg-[var(--page)] border-[var(--px-card-edge)]'
            }`}
          >
            <span className="w-9 h-9 bg-[var(--surface)] border-2 border-[var(--px-edge)] flex items-center justify-center shrink-0">
              <PixelMatchIcon className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-[var(--ink)]">2. Find closest seniors</span>
                <span className="font-mono-id text-[10px] font-bold text-[var(--mint-ink)]">
                  {aiOfflineMode ? 'FILTER' : 'AI MATCH'}
                </span>
              </div>
              <p className="text-[var(--muted)] mt-1 leading-relaxed">
                {rankedSeniors[0] ? (
                  <>
                    Closest match:{' '}
                    <strong className="text-[var(--ink)]">
                      {rankedSeniors[0].card.id} ({rankedSeniors[0].similarityScore}%)
                    </strong>{' '}
                    sharing {rankedSeniors[0].sharedCourses.length} courses &amp;{' '}
                    {rankedSeniors[0].sharedSkills.length} skills.
                  </>
                ) : (
                  'No matching senior stories for this company yet.'
                )}
              </p>
            </div>
          </div>

          {/* Step 3: Show Your Gaps */}
          <div className="p-3.5 border-2 bg-[var(--mint-bg)]/55 border-[var(--mint-border)] flex items-start gap-3">
            <span className="w-9 h-9 bg-[var(--surface)] border-2 border-[var(--px-edge)] flex items-center justify-center shrink-0">
              <PixelMapIcon className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-[var(--ink)]">3. Show what is missing</span>
                <span className="font-mono-id text-[10px] font-bold text-[var(--mint-ink)]">
                  ALWAYS ON
                </span>
              </div>
              <p className="text-[var(--muted)] mt-1 leading-relaxed">
                Lists what those seniors had that you have not built yet, plus one 10-minute step
                for this week.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Centerpiece: Sky-Canvas 16-bit Node & Trail Gap Map */}
      <section
        aria-label="Visual Gap Map"
        className="border-2 border-[var(--px-edge)] bg-[var(--sky)] shadow-[4px_4px_0_rgba(91,70,52,0.22)] p-5 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="px-kicker">Interactive Path Map</span>
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-[var(--mint-bg)] border border-[var(--mint-border)] text-[var(--mint-ink)] font-mono-id font-semibold">
              SHOWN ({shownCount})
            </span>
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-[var(--amber-bg)] border border-[var(--amber-border)] text-[var(--amber-ink)] font-mono-id font-semibold">
              GAP ({gapCount})
            </span>
          </div>
          <span className="font-mono-id text-xs text-[var(--muted)]">
            Plain-rule diff · Click any node for cited cards
          </span>
        </div>

        {/* 4-Column Connected Pixel Roadmap */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {columns.map((col, colIndex) => {
            const colNodes = gapNodes.filter((n) => n.column === col.key);
            return (
              <div key={col.key} className="space-y-2.5">
                <div className="flex items-center justify-between pb-1.5 border-b-2 border-[var(--px-edge)]">
                  <span className="font-pixel text-lg font-bold text-[var(--ink)]">
                    <span className="font-mono-id text-xs text-[var(--canary-ink)] mr-1.5">
                      {col.step}
                    </span>
                    {col.title}
                  </span>
                  {colIndex < columns.length - 1 && (
                    <span className="hidden xl:inline font-mono-id text-xs font-bold text-[var(--px-edge)]" aria-hidden="true">
                      ==›
                    </span>
                  )}
                </div>

                <div className="space-y-2.5">
                  {colNodes.map((node) => {
                    const isSelected = activeNode?.id === node.id;
                    const isGap = node.status === 'gap';
                    const isTarget = node.status === 'target';

                    const baseStyle = isTarget
                      ? 'bg-[var(--dark-panel)] text-[var(--dark-ink)] border-[var(--px-edge)]'
                      : isGap
                        ? 'bg-[var(--amber-bg)] text-[var(--ink)] border-[var(--px-edge)]'
                        : 'bg-[var(--surface)] text-[var(--ink)] border-[var(--px-edge)]';

                    const shadowStyle = isSelected
                      ? 'shadow-[4px_4px_0_var(--canary)] -translate-y-0.5'
                      : 'shadow-[3px_3px_0_rgba(91,70,52,0.2)] hover:-translate-y-0.5';

                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setSelectedNodeId(node.id)}
                        className={`w-full text-left p-3 border-2 transition ${baseStyle} ${shadowStyle}`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`font-mono-id text-[11px] font-bold inline-flex items-center gap-1 ${
                              isTarget
                                ? 'text-[var(--canary)]'
                                : isGap
                                  ? 'text-[var(--amber-ink)]'
                                  : 'text-[var(--mint-ink)]'
                            }`}
                          >
                            {isTarget ? (
                              'TARGET'
                            ) : isGap ? (
                              <>
                                <AlertIcon className="w-3 h-3" /> GAP
                              </>
                            ) : (
                              <>
                                <CheckIcon className="w-3 h-3" /> SHOWN
                              </>
                            )}
                          </span>
                          <span
                            className={`font-mono-id text-[11px] ${
                              isTarget ? 'text-[#C9A93A]' : 'text-[var(--muted)]'
                            }`}
                          >
                            {node.seniorCount}/{node.totalSeniors}
                          </span>
                        </div>

                        <div className="text-xs font-bold mt-1.5 leading-snug">{node.label}</div>
                        <div
                          className={`text-[11px] mt-1 leading-snug ${
                            isTarget ? 'text-[#EDE6D2]/80' : 'text-[var(--muted)]'
                          }`}
                        >
                          {node.detail}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Node Citation Strip */}
        {activeNode && (
          <div className="px-card p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div>
              <span className="font-px-label text-[10px] text-[var(--canary-ink)] mr-2">
                Selected Node
              </span>
              <span className="font-bold text-[var(--ink)]">{activeNode.label}</span>
              <span className="text-[var(--muted)]"> ({activeNode.detail})</span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 shrink-0">
              <span className="text-[var(--muted)]">Sources:</span>
              {activeNode.citedCardIds.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => onInspectCardById(id)}
                  className="px-btn-quiet px-btn-sm !min-h-[30px] !py-0.5 font-mono-id"
                >
                  {id}
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Bottom Split: Weekly 10-Min Action (Left) + Closest Seniors (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Weekly Action & Grounded Explanation */}
        <section className="lg:col-span-7 px-card p-5 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 pb-3 border-b-2 border-[var(--px-card-edge)]">
              <div>
                <div className="px-kicker">Weekly Micro-Action</div>
                <h2 className="font-pixel text-2xl font-bold mt-1">
                  One 10-minute step for this week
                </h2>
              </div>
              <span className="font-mono-id text-xs px-2.5 py-1 bg-[var(--canary-soft)] border-2 border-[var(--px-edge)] text-[var(--ink)] font-bold">
                ~{weeklyAction.durationMinutes} MIN
              </span>
            </div>

            <div className="p-4 bg-[var(--cream)] border-2 border-[var(--px-edge)] flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <p className={`text-sm font-bold leading-snug ${actionCompleted ? 'line-through opacity-60' : ''}`}>
                  {weeklyAction.title}
                </p>
                <p className="text-xs text-[var(--muted)] leading-relaxed">
                  {weeklyAction.whyItMatters}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActionCompleted((v) => !v)}
                className={actionCompleted ? 'px-btn-quiet px-btn-sm shrink-0' : 'px-btn-primary px-btn-sm shrink-0'}
              >
                {actionCompleted ? 'Done' : 'Mark done'}
              </button>
            </div>

            {/* Grounded AI Explanation */}
            <div className="space-y-2">
              <div className="font-px-label text-[10px] text-[var(--muted)]">
                Cited Explanation (from source cards only)
              </div>
              {aiOfflineMode ? (
                <div className="p-3 bg-[var(--amber-bg)] border-2 border-[var(--amber-border)] text-xs text-[var(--amber-ink)] font-medium">
                  AI Gateway is simulated offline. The Gap Map and 10-minute action above still run
                  on plain rules; only natural-language synthesis is paused.
                </div>
              ) : (
                <p className="text-sm text-[var(--muted)] leading-relaxed">
                  {weeklyAction.groundedExplanation}
                </p>
              )}
            </div>
          </div>

          <div className="pt-3 border-t-2 border-[var(--px-card-edge)] flex flex-wrap items-center gap-2 text-xs">
            <span className="text-[var(--muted)]">Cited sources:</span>
            {weeklyAction.citedCardIds.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => onInspectCardById(id)}
                className="px-btn-quiet px-btn-sm !min-h-[32px] font-mono-id"
              >
                Open {id}
              </button>
            ))}
          </div>
        </section>

        {/* Closest Seniors List */}
        <section className="lg:col-span-5 px-card p-5 space-y-4">
          <div className="pb-3 border-b-2 border-[var(--px-card-edge)]">
            <div className="px-kicker">Closest Match</div>
            <h2 className="font-pixel text-2xl font-bold mt-1">Closest seniors</h2>
            <p className="text-xs text-[var(--muted)] mt-0.5">
              Seniors whose courses, skills, and projects are most similar to yours.
            </p>
          </div>

          <div className="divide-y-2 divide-[var(--px-card-edge)]">
            {rankedSeniors.slice(0, 4).map(({ card, similarityScore, sharedCourses, sharedSkills, missingArtifacts }) => {
              const isAccepted = card.outcome === 'Accepted';
              return (
                <div key={card.id} className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-mono-id text-xs font-bold text-[var(--ink)]">
                        {card.id}
                      </span>
                      <span
                        className={`px-1.5 py-0.5 font-mono-id text-[10px] font-bold border ${
                          isAccepted
                            ? 'bg-[var(--mint-bg)] border-[var(--mint-border)] text-[var(--mint-ink)]'
                            : 'bg-[var(--coral-bg)] border-[var(--coral-border)] text-[var(--coral-ink)]'
                        }`}
                      >
                        {isAccepted ? 'ACCEPTED' : `STOP: ${card.stoppedAtStage?.toUpperCase()}`}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onInspectCardById(card.id)}
                      className="text-left text-sm font-bold hover:underline block truncate"
                    >
                      {card.company} · {card.position}
                    </button>
                    <p className="text-xs text-[var(--muted)]">
                      {sharedCourses.length} courses · {sharedSkills.length} skills ·{' '}
                      {missingArtifacts.length === 0
                        ? 'all repos matched'
                        : `${missingArtifacts.length} repo gap${missingArtifacts.length > 1 ? 's' : ''}`}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="font-mono-id text-sm font-bold px-2 py-0.5 bg-[var(--canary-soft)] border border-[var(--px-edge)] text-[var(--ink)]">
                      {similarityScore}%
                    </div>
                    <button
                      type="button"
                      onClick={() => onInspectCardById(card.id)}
                      className="text-xs font-bold text-[var(--muted)] hover:text-[var(--ink)] mt-1 underline"
                    >
                      Inspect
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Cohort Loop Bridge: Preparer -> Contributor */}
      <section className="px-card-cream p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3">
          <span className="w-10 h-10 bg-[var(--surface)] border-2 border-[var(--px-edge)] flex items-center justify-center shrink-0">
            <PixelCardIcon className="w-5 h-5" />
          </span>
          <div>
            <div className="font-bold text-sm text-[var(--ink)]">
              Finished your internship? Close the cohort loop.
            </div>
            <p className="text-xs text-[var(--muted)] mt-0.5">
              Every Explorer becomes a Preparer, then a Contributor so the next batch does not start
              from zero.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onGoToContributor}
          className="px-btn-primary px-btn-sm shrink-0"
        >
          Write a 5-min card
        </button>
      </section>
    </div>
  );
};
