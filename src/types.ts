export type RoleTab = 'explorer' | 'preparer' | 'contributor';

export type Outcome = 'Accepted' | 'Unsuccessful';

export type SelectionStage =
  | 'CV Screening'
  | 'Online Test'
  | 'Take-Home Case'
  | 'Technical Interview'
  | 'User Interview'
  | 'HR Interview';

export type TrackCategory =
  | 'Machine Learning & AI'
  | 'Data Science & Analytics'
  | 'NLP & LLM Engineering'
  | 'Computer Vision'
  | 'AI Backend & MLOps';

export interface SeniorCard {
  id: string; // e.g. "Card #01"
  company: string;
  sector: string;
  position: string;
  track: TrackCategory;
  period: string; // e.g. "Odd 2025"
  outcome: Outcome;
  stoppedAtStage?: SelectionStage; // present when outcome === 'Unsuccessful'
  creditConversion: string; // e.g. "6 SKS" | "12 SKS" | "20 SKS" | "Not converted"
  coursesUsed: string[];
  artifacts: string[];
  stages: SelectionStage[];
  keyTakeaway: string;
  prepTip: string;
  weeklyActionSuggestion: string;
  verifiedPeer?: boolean;
  isUserSubmitted?: boolean;
}

export interface StudentProfile {
  email: string;
  semester: number;
  coursesCompleted: string[];
  skills: string[];
  artifactsBuilt: string[];
  targetTrack: TrackCategory;
  targetCompany: string; // 'Any' or specific company
}

export interface RankedSenior {
  card: SeniorCard;
  similarityScore: number; // 0-100
  sharedCourses: string[];
  sharedSkills: string[];
  sharedArtifacts: string[];
  missingArtifacts: string[];
  missingCourses: string[];
}

export interface GapNode {
  id: string;
  column: 'courses' | 'artifacts' | 'stages' | 'target';
  label: string;
  detail: string;
  status: 'shown' | 'gap' | 'target';
  seniorCount: number;
  totalSeniors: number;
  citedCardIds: string[];
}

export interface WeeklyActionPlan {
  title: string;
  durationMinutes: number;
  whyItMatters: string;
  citedCardIds: string[];
  groundedExplanation: string;
}

export interface RedactionHit {
  category: 'Personal Name / ID' | 'GPA / Grade' | 'Allowance / Stipend' | 'Test Question Leak';
  matchedText: string;
  action: string;
}

export interface ExtractionDraft {
  sanitizedPromptPreview: string;
  redactions: RedactionHit[];
  extractedCard: Omit<SeniorCard, 'id'>;
}
