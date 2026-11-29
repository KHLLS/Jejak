import { SeniorCard, SelectionStage, StudentProfile, TrackCategory } from '../types';

export const CCIT_AI_COURSES: string[] = [
  'Python Programming',
  'Statistics & Probability',
  'Database Systems',
  'Machine Learning',
  'Deep Learning',
  'Natural Language Processing',
  'Computer Vision',
  'Data Engineering',
  'Web & API Backend',
  'Cloud Computing',
  'AI Capstone Project',
];

export const CCIT_AI_ARTIFACTS: string[] = [
  'Public GitHub ML repo with evaluation README',
  'End-to-end NLP or RAG prototype deployed',
  'Computer Vision object detection demo',
  'SQL & data pipeline notebook (Airflow/dbt/DuckDB)',
  'FastAPI model serving endpoint with Docker',
  'Kaggle or campus datathon write-up',
];

export const ALL_TRACKS: TrackCategory[] = [
  'Machine Learning & AI',
  'NLP & LLM Engineering',
  'Computer Vision',
  'Data Science & Analytics',
  'AI Backend & MLOps',
];

export const ALL_STAGES: SelectionStage[] = [
  'CV Screening',
  'Online Test',
  'Take-Home Case',
  'Technical Interview',
  'User Interview',
  'HR Interview',
];

export const CCIT_AI_SKILLS: string[] = [
  'Python',
  'SQL & Data Cleaning',
  'PyTorch / TensorFlow',
  'Scikit-Learn & Tabular ML',
  'NLP / RAG / LLM Eval',
  'OpenCV / YOLO',
  'FastAPI & Docker',
  'Git & Evaluation README',
];

export const DEFAULT_DEMO_PROFILE: StudentProfile = {
  email: 'demo.student@ccit.ft.ui.ac.id',
  semester: 5,
  coursesCompleted: [
    'Python Programming',
    'Statistics & Probability',
    'Database Systems',
    'Machine Learning',
    'Deep Learning',
  ],
  skills: [
    'Python',
    'Scikit-Learn & Tabular ML',
    'Git & Evaluation README',
  ],
  artifactsBuilt: [
    'Public GitHub ML repo with evaluation README',
  ],
  targetTrack: 'Machine Learning & AI',
  targetCompany: 'Any',
};

export const INITIAL_SENIOR_CARDS: SeniorCard[] = [
  {
    id: 'Card #01',
    company: 'GoTo Financial',
    sector: 'Fintech',
    position: 'Machine Learning Intern',
    track: 'Machine Learning & AI',
    period: 'Odd 2025',
    outcome: 'Accepted',
    creditConversion: '12 SKS',
    coursesUsed: ['Python Programming', 'Machine Learning', 'Deep Learning', 'Data Engineering'],
    artifacts: [
      'Public GitHub ML repo with evaluation README',
      'SQL & data pipeline notebook (Airflow/dbt/DuckDB)',
      'FastAPI model serving endpoint with Docker',
    ],
    stages: ['CV Screening', 'Online Test', 'Technical Interview', 'User Interview', 'HR Interview'],
    keyTakeaway:
      'Reviewers spent half the interview on error analysis from my Deep Learning course repo rather than asking for complex architectures.',
    prepTip:
      'Document confusion matrices, false-positive trade-offs, and baseline comparisons directly in your top GitHub README.',
    weeklyActionSuggestion:
      'Add a 5-bullet error analysis and baseline table to your existing Machine Learning repository README.',
  },
  {
    id: 'Card #02',
    company: 'Kata.ai',
    sector: 'Conversational AI',
    position: 'NLP Engineering Intern',
    track: 'NLP & LLM Engineering',
    period: 'Odd 2025',
    outcome: 'Accepted',
    creditConversion: '12 SKS',
    coursesUsed: ['Python Programming', 'Natural Language Processing', 'Deep Learning', 'Web & API Backend'],
    artifacts: [
      'Public GitHub ML repo with evaluation README',
      'End-to-end NLP or RAG prototype deployed',
      'FastAPI model serving endpoint with Docker',
    ],
    stages: ['CV Screening', 'Take-Home Case', 'Technical Interview', 'HR Interview'],
    keyTakeaway:
      'Handling Indonesian slang normalization and latency budgets in the take-home case mattered more than fine-tuning a huge model.',
    prepTip:
      'Build one small Indonesian text classification or RAG demo that logs latency and retrieval precision.',
    weeklyActionSuggestion:
      'Write a 15-example Indonesian test set for your NLP or RAG project and record precision before and after prompt or chunk tuning.',
  },
  {
    id: 'Card #03',
    company: 'Nodeflux',
    sector: 'Computer Vision AI',
    position: 'Computer Vision Intern',
    track: 'Computer Vision',
    period: 'Even 2025',
    outcome: 'Accepted',
    creditConversion: '6 SKS',
    coursesUsed: ['Python Programming', 'Computer Vision', 'Deep Learning', 'AI Capstone Project'],
    artifacts: [
      'Public GitHub ML repo with evaluation README',
      'Computer Vision object detection demo',
      'FastAPI model serving endpoint with Docker',
    ],
    stages: ['CV Screening', 'Take-Home Case', 'Technical Interview', 'User Interview'],
    keyTakeaway:
      'They checked whether I could optimize FPS on low-light CCTV footage and explain mAP vs IoU clearly.',
    prepTip:
      'Include inference speed (ms/frame) and edge-case failure screenshots in your Computer Vision repository.',
    weeklyActionSuggestion:
      'Benchmark inference latency (ms/frame) on 20 sample images in your Computer Vision project and log the numbers in the README.',
  },
  {
    id: 'Card #04',
    company: 'GoTo Logistics',
    sector: 'Logistics & Mobility',
    position: 'Data & AI Intern',
    track: 'Machine Learning & AI',
    period: 'Even 2025',
    outcome: 'Unsuccessful',
    stoppedAtStage: 'Online Test',
    creditConversion: 'Not converted',
    coursesUsed: ['Python Programming', 'Machine Learning', 'Database Systems'],
    artifacts: ['Public GitHub ML repo with evaluation README'],
    stages: ['CV Screening', 'Online Test'],
    keyTakeaway:
      'Passed CV screening with my Deep Learning coursework, but ran out of time on SQL window functions and data-cleaning edge cases in the timed test.',
    prepTip:
      'Do not rely only on pandas. Practice SQL joins, CTEs, and window functions under a 30-minute timer.',
    weeklyActionSuggestion:
      'Solve two SQL window-function queries (RANK and rolling 7-day average) on a sample internship dataset in 10 minutes.',
  },
  {
    id: 'Card #05',
    company: 'GDP Labs',
    sector: 'Software & AI R&D',
    position: 'AI Software Engineer Intern',
    track: 'AI Backend & MLOps',
    period: 'Odd 2025',
    outcome: 'Accepted',
    creditConversion: '20 SKS',
    coursesUsed: ['Python Programming', 'Machine Learning', 'Web & API Backend', 'Cloud Computing', 'Database Systems'],
    artifacts: [
      'Public GitHub ML repo with evaluation README',
      'FastAPI model serving endpoint with Docker',
    ],
    stages: ['CV Screening', 'Online Test', 'Technical Interview', 'User Interview', 'HR Interview'],
    keyTakeaway:
      'Clean API structure, unit tests, and containerizing a small model service mattered more than deep ML theory alone.',
    prepTip:
      'Wrap one trained model inside a FastAPI service with a Dockerfile and clear request validation.',
    weeklyActionSuggestion:
      'Add a Dockerfile and one health-check endpoint test to a Python model script so anyone can run it in one command.',
  },
  {
    id: 'Card #06',
    company: 'Traveloka',
    sector: 'Travel Tech',
    position: 'Data Science Intern',
    track: 'Data Science & Analytics',
    period: 'Odd 2025',
    outcome: 'Accepted',
    creditConversion: '12 SKS',
    coursesUsed: ['Statistics & Probability', 'Database Systems', 'Machine Learning', 'Python Programming'],
    artifacts: [
      'Public GitHub ML repo with evaluation README',
      'SQL & data pipeline notebook (Airflow/dbt/DuckDB)',
      'Kaggle or campus datathon write-up',
    ],
    stages: ['CV Screening', 'Online Test', 'Take-Home Case', 'User Interview', 'HR Interview'],
    keyTakeaway:
      'Framing an A/B test metric and explaining statistical power in plain language carried the user interview.',
    prepTip:
      'Practice translating model accuracy into a business metric such as booking conversion or cancellation drop.',
    weeklyActionSuggestion:
      'Write a 4-sentence business impact summary at the top of your best data notebook explaining what decision the model changes.',
  },
  {
    id: 'Card #07',
    company: 'Telkom Indonesia (DBT)',
    sector: 'Telecom & Digital',
    position: 'NLP & Knowledge Graph Intern',
    track: 'NLP & LLM Engineering',
    period: 'Even 2025',
    outcome: 'Accepted',
    creditConversion: '12 SKS',
    coursesUsed: ['Natural Language Processing', 'Python Programming', 'Database Systems', 'AI Capstone Project'],
    artifacts: [
      'End-to-end NLP or RAG prototype deployed',
      'Public GitHub ML repo with evaluation README',
    ],
    stages: ['CV Screening', 'Technical Interview', 'User Interview', 'HR Interview'],
    keyTakeaway:
      'Showing a working Streamlit or web demo of a document search pipeline immediately differentiated me from notebook-only CVs.',
    prepTip:
      'Deploy a lightweight live preview of your NLP capstone and put the link right under your GitHub URL.',
    weeklyActionSuggestion:
      'Record a 60-second screen walkthrough of your NLP or RAG demo and link it at the top of the repository.',
  },
  {
    id: 'Card #08',
    company: 'Bank Mandiri',
    sector: 'Banking',
    position: 'Risk Analytics & ML Intern',
    track: 'Data Science & Analytics',
    period: 'Odd 2025',
    outcome: 'Accepted',
    creditConversion: '6 SKS',
    coursesUsed: ['Statistics & Probability', 'Machine Learning', 'Database Systems', 'Data Engineering'],
    artifacts: [
      'SQL & data pipeline notebook (Airflow/dbt/DuckDB)',
      'Kaggle or campus datathon write-up',
    ],
    stages: ['CV Screening', 'Online Test', 'User Interview', 'HR Interview'],
    keyTakeaway:
      'Explainability (SHAP feature importance) for credit scoring was valued far higher than black-box deep neural nets.',
    prepTip:
      'Prepare one tabular dataset project using tree models with clear feature-importance plots.',
    weeklyActionSuggestion:
      'Generate one SHAP summary chart on a tabular classification notebook and explain the top 3 features in plain text.',
  },
  {
    id: 'Card #09',
    company: 'Samsung R&D Indonesia',
    sector: 'Consumer Tech R&D',
    position: 'AI Research Intern (Vision)',
    track: 'Computer Vision',
    period: 'Odd 2025',
    outcome: 'Unsuccessful',
    stoppedAtStage: 'Technical Interview',
    creditConversion: 'Not converted',
    coursesUsed: ['Python Programming', 'Computer Vision', 'Deep Learning'],
    artifacts: ['Computer Vision object detection demo'],
    stages: ['CV Screening', 'Online Test', 'Technical Interview'],
    keyTakeaway:
      'My YOLO project got me to the technical round, but I struggled when asked to explain model quantization and memory footprint on mobile devices.',
    prepTip:
      'Study ONNX export, FP16/INT8 quantization basics, and why a model fits or fails on edge hardware.',
    weeklyActionSuggestion:
      'Export one PyTorch model to ONNX format and compare file size before and after dynamic quantization.',
  },
  {
    id: 'Card #10',
    company: 'Tokopedia',
    sector: 'E-Commerce',
    position: 'Applied ML Intern',
    track: 'Machine Learning & AI',
    period: 'Even 2025',
    outcome: 'Accepted',
    creditConversion: '12 SKS',
    coursesUsed: ['Python Programming', 'Machine Learning', 'Deep Learning', 'Data Engineering', 'AI Capstone Project'],
    artifacts: [
      'Public GitHub ML repo with evaluation README',
      'SQL & data pipeline notebook (Airflow/dbt/DuckDB)',
      'Kaggle or campus datathon write-up',
    ],
    stages: ['CV Screening', 'Online Test', 'Technical Interview', 'User Interview', 'HR Interview'],
    keyTakeaway:
      'Handling class imbalance and cold-start items in recommendation systems came up repeatedly in the technical round.',
    prepTip:
      'Be ready to discuss train/validation leakage on time-series user interaction data.',
    weeklyActionSuggestion:
      'Audit one of your ML notebooks to verify there is no data leakage between train and validation splits, then note it in the README.',
  },
  {
    id: 'Card #11',
    company: 'Blibli',
    sector: 'E-Commerce',
    position: 'MLOps & AI Platform Intern',
    track: 'AI Backend & MLOps',
    period: 'Odd 2025',
    outcome: 'Accepted',
    creditConversion: '12 SKS',
    coursesUsed: ['Web & API Backend', 'Cloud Computing', 'Data Engineering', 'Python Programming'],
    artifacts: [
      'FastAPI model serving endpoint with Docker',
      'SQL & data pipeline notebook (Airflow/dbt/DuckDB)',
    ],
    stages: ['CV Screening', 'Take-Home Case', 'Technical Interview', 'HR Interview'],
    keyTakeaway:
      'They cared most about reproducible environments, structured logging, and how I monitor model drift after deployment.',
    prepTip:
      'Include a reproducible requirements lockfile, structured JSON logs, and a basic latency check in your API repo.',
    weeklyActionSuggestion:
      'Add request latency logging and a `/health` endpoint to your FastAPI prototype and verify it locally.',
  },
  {
    id: 'Card #12',
    company: 'Vidio',
    sector: 'Media Streaming',
    position: 'Recommendation & Data Intern',
    track: 'Data Science & Analytics',
    period: 'Even 2025',
    outcome: 'Unsuccessful',
    stoppedAtStage: 'Take-Home Case',
    creditConversion: 'Not converted',
    coursesUsed: ['Python Programming', 'Statistics & Probability', 'Machine Learning'],
    artifacts: ['Public GitHub ML repo with evaluation README'],
    stages: ['CV Screening', 'Take-Home Case'],
    keyTakeaway:
      'Feedback noted my notebook had solid modeling but lacked a clean data-validation step and executive summary.',
    prepTip:
      'Structure take-home notebooks with a 1-paragraph summary at the top, explicit null-handling checks, and clear visual charts.',
    weeklyActionSuggestion:
      'Add a data-quality check cell (null counts, duplicate IDs, date range) to the top of your primary analytics notebook.',
  },
  {
    id: 'Card #13',
    company: 'BRI (Digital Banking)',
    sector: 'Banking',
    position: 'AI & LLM Application Intern',
    track: 'NLP & LLM Engineering',
    period: 'Odd 2025',
    outcome: 'Accepted',
    creditConversion: '12 SKS',
    coursesUsed: ['Natural Language Processing', 'Web & API Backend', 'Database Systems', 'Python Programming'],
    artifacts: [
      'End-to-end NLP or RAG prototype deployed',
      'FastAPI model serving endpoint with Docker',
    ],
    stages: ['CV Screening', 'Technical Interview', 'User Interview', 'HR Interview'],
    keyTakeaway:
      'Explaining how to prevent prompt injection and cite internal policy documents directly won over the engineering manager.',
    prepTip:
      'Show grounded citations and a simple guardrail check in any LLM/RAG portfolio project.',
    weeklyActionSuggestion:
      'Add source-document citation IDs to your RAG demo responses so every answer links back to the chunk it used.',
  },
  {
    id: 'Card #14',
    company: 'Halodoc',
    sector: 'Healthtech',
    position: 'Applied AI Intern',
    track: 'Machine Learning & AI',
    period: 'Even 2025',
    outcome: 'Unsuccessful',
    stoppedAtStage: 'CV Screening',
    creditConversion: 'Not converted',
    coursesUsed: ['Python Programming', 'Machine Learning'],
    artifacts: [],
    stages: ['CV Screening'],
    keyTakeaway:
      'Applied in semester 4 with only coursework listed and no public GitHub repositories or deployed demos yet.',
    prepTip:
      'Publish at least one clean, documented capstone or course repository before applying to product tech teams.',
    weeklyActionSuggestion:
      'Clean up one CCIT FTUI course assignment into a public GitHub repo with setup steps and sample outputs.',
  },
  {
    id: 'Card #15',
    company: 'DANA Indonesia',
    sector: 'Fintech',
    position: 'Fraud ML & Data Engineering Intern',
    track: 'AI Backend & MLOps',
    period: 'Odd 2025',
    outcome: 'Accepted',
    creditConversion: '12 SKS',
    coursesUsed: ['Data Engineering', 'Database Systems', 'Machine Learning', 'Web & API Backend', 'Cloud Computing'],
    artifacts: [
      'SQL & data pipeline notebook (Airflow/dbt/DuckDB)',
      'FastAPI model serving endpoint with Docker',
    ],
    stages: ['CV Screening', 'Online Test', 'Technical Interview', 'User Interview', 'HR Interview'],
    keyTakeaway:
      'Understanding batch vs real-time feature pipelines and SQL query optimization was the deciding factor.',
    prepTip:
      'Show one project that moves raw CSV/JSON data through cleaning, SQL transformation, and model inference.',
    weeklyActionSuggestion:
      'Draw a 4-box data flow diagram in your pipeline README showing raw source, transform, feature table, and inference.',
  },
  {
    id: 'Card #16',
    company: 'Amartha',
    sector: 'Microfinance Tech',
    position: 'Data Science Intern',
    track: 'Data Science & Analytics',
    period: 'Even 2025',
    outcome: 'Accepted',
    creditConversion: '6 SKS',
    coursesUsed: ['Statistics & Probability', 'Python Programming', 'Database Systems', 'Machine Learning'],
    artifacts: [
      'SQL & data pipeline notebook (Airflow/dbt/DuckDB)',
      'Kaggle or campus datathon write-up',
    ],
    stages: ['CV Screening', 'Take-Home Case', 'User Interview', 'HR Interview'],
    keyTakeaway:
      'Clear storytelling on imbalanced default prediction data and practical threshold selection stood out.',
    prepTip:
      'Show precision-recall curves instead of relying only on accuracy when classes are imbalanced.',
    weeklyActionSuggestion:
      'Plot a precision-recall curve on your classification project and write one sentence choosing an operating threshold.',
  },
  {
    id: 'Card #17',
    company: 'Shopee Indonesia',
    sector: 'E-Commerce',
    position: 'Computer Vision & Search Intern',
    track: 'Computer Vision',
    period: 'Odd 2025',
    outcome: 'Accepted',
    creditConversion: '20 SKS',
    coursesUsed: ['Computer Vision', 'Deep Learning', 'Python Programming', 'Data Engineering', 'AI Capstone Project'],
    artifacts: [
      'Computer Vision object detection demo',
      'Public GitHub ML repo with evaluation README',
      'Kaggle or campus datathon write-up',
    ],
    stages: ['CV Screening', 'Online Test', 'Technical Interview', 'User Interview', 'HR Interview'],
    keyTakeaway:
      'Combining image embeddings with vector similarity search in my AI Capstone Project directly matched their visual search team.',
    prepTip:
      'Prepare both data-structures coding practice (arrays, graphs, DP) and a deep walkthrough of your vision capstone.',
    weeklyActionSuggestion:
      'Add a 5-image retrieval test gallery to your Computer Vision README showing top-3 matches and one failure case.',
  },
  {
    id: 'Card #18',
    company: 'Bukalapak',
    sector: 'E-Commerce',
    position: 'NLP Evaluation Intern',
    track: 'NLP & LLM Engineering',
    period: 'Even 2025',
    outcome: 'Unsuccessful',
    stoppedAtStage: 'Technical Interview',
    creditConversion: 'Not converted',
    coursesUsed: ['Python Programming', 'Natural Language Processing', 'Machine Learning'],
    artifacts: ['End-to-end NLP or RAG prototype deployed'],
    stages: ['CV Screening', 'Technical Interview'],
    keyTakeaway:
      'I built a working chatbot demo, but had no systematic offline evaluation script to measure hallucination or retrieval recall.',
    prepTip:
      'Always pair an LLM demo with a tiny JSON evaluation set and repeatable pass/fail scoring.',
    weeklyActionSuggestion:
      'Create a 10-question JSON eval file for your NLP demo and compute exact retrieval hit-rate.',
  },
];

export const SAMPLE_CONTRIBUTOR_REFLECTION = `Hi, I'm Raka Pratama (NIM 2306198421, raka.pratama@ui.ac.id) from CCIT FTUI AI!
I just finished my Machine Learning Intern period at GoTo Financial (Odd 2025) and converted it to 12 SKS.
My GPA was 3.87 and the monthly allowance was Rp 4.500.000 which helped a lot.
The selection had CV Screening, Online Test, Technical Interview, User Interview, and HR Interview.
For the online test, the exact test question #2 asked us to implement a sliding window fraud detector in 25 minutes.
What actually helped me pass was my Deep Learning and Data Engineering coursework, plus having a public GitHub ML repo with an evaluation README and a FastAPI Docker demo.
Reviewers cared way more about how I analyzed false positives and baseline trade-offs than using a giant transformer model.
Tip for juniors: add a clear error-analysis table to your capstone README and practice SQL window functions before the online test.`;
