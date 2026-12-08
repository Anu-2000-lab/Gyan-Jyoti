export interface TickerBenchmark {
  id: string;
  track: string;
  metric: string;
  detail: string;
}

export interface ReadinessGoal {
  id: string;
  shortLabel: string;
  title: string;
  programValue: string;
  targetSpeed: string;
  targetAccuracy: string;
  dictationOrLayout: string;
  practiceStructure: string;
  batchOptions: string;
  visualMode: 'steno' | 'english-typing' | 'hindi-steno' | 'foundation';
  keyHighlight: string[];
}

export type ProgramCategory =
  | 'all'
  | 'typing'
  | 'shorthand'
  | 'exam-prep'
  | 'speed-drills';

export interface AcademyProgram {
  id: string;
  title: string;
  selectValue: string;
  categories: Exclude<ProgramCategory, 'all'>[];
  duration: string;
  mode: string;
  benchmark: string;
  summary: string;
  focusAreas: string[];
}

export interface MethodPillar {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  metricNote: string;
  spanClass: string;
  visualType: 'ergonomics' | 'dictation' | 'simulation' | 'schedule';
}

export interface ExamTarget {
  code: string;
  examName: string;
  requirement: string;
  notes: string;
}

export interface StudentStory {
  id: string;
  studentName: string;
  track: string;
  locality: string;
  beforeMetric: string;
  outcomeMetric: string;
  quote: string;
}

export const TICKER_BENCHMARKS: TickerBenchmark[] = [
  {
    id: 'eng-typing',
    track: 'English Typing',
    metric: '35–50+ WPM @ 98% Accuracy',
    detail: 'Home-row touch mastery for SSC, DSSSB & clerical tests',
  },
  {
    id: 'hindi-shorthand',
    track: 'Hindi Shorthand (Pitman)',
    metric: '80–100 WPM Dictation',
    detail: 'Graded audio passages with accurate Hindi transcription',
  },
  {
    id: 'skill-readiness',
    track: 'Skill Test Readiness',
    metric: 'SSC Stenographer · DSSSB · Court Steno',
    detail: 'Timed exam simulations in our Jyoti Nagar computer lab',
  },
];

export const READINESS_GOALS: ReadinessGoal[] = [
  {
    id: 'ssc-steno',
    shortLabel: 'SSC / DSSSB Stenographer',
    title: 'SSC & DSSSB Stenographer Track',
    programValue: 'English & Hindi Shorthand / Stenography',
    targetSpeed: '80–100 WPM',
    targetAccuracy: '95–98% ACC',
    dictationOrLayout: '10-Min Dictation + 40–55 Min Transcription',
    practiceStructure: '45 min Pitman outline drill + 45 min live dictation & typed transcription audit',
    batchOptions: 'Morning (7:30 AM, 9:30 AM) · Evening (4:30 PM, 6:30 PM)',
    visualMode: 'steno',
    keyHighlight: ['S', 'T', 'N', 'O'],
  },
  {
    id: 'ldc-typing',
    shortLabel: 'LDC / Clerical Typing Test',
    title: 'LDC, CHSL & Clerical Typing Track',
    programValue: 'English Touch Typing & Speed Program',
    targetSpeed: '35–50+ WPM',
    targetAccuracy: '98.5% ACC',
    dictationOrLayout: 'QWERTY Touch Typing · Keystroke Error Control',
    practiceStructure: '30 min home-row cadence + 30 min 10-min timed exam passage tests',
    batchOptions: 'Flexible 1-Hr Slots · Mon–Sat (7 AM – 12 PM & 4 PM – 8 PM)',
    visualMode: 'english-typing',
    keyHighlight: ['A', 'S', 'D', 'F', 'J', 'K', 'L'],
  },
  {
    id: 'hindi-steno',
    shortLabel: 'Hindi Shorthand & Typing',
    title: 'Hindi Shorthand & Kruti Dev / Mangal Track',
    programValue: 'Hindi Typing Program (Kruti Dev & Mangal)',
    targetSpeed: '30–40 WPM / 80 WPM Steno',
    targetAccuracy: '97%+ ACC',
    dictationOrLayout: 'Kruti Dev 010 · Mangal Inscript · Hindi Pitman',
    practiceStructure: '35 min matra & conjunct precision + 40 min bilingual passage & dictation practice',
    batchOptions: 'Dedicated Hindi Lab Batches · Morning & Evening',
    visualMode: 'hindi-steno',
    keyHighlight: ['क', 'ख', 'म', 'न'],
  },
  {
    id: 'first-time',
    shortLabel: 'First-Time Keyboard Mastery',
    title: 'Zero-to-Fluency Touch Typing Track',
    programValue: 'English Touch Typing & Speed Program',
    targetSpeed: '30–40 WPM',
    targetAccuracy: '98% ACC',
    dictationOrLayout: 'Blind Touch Typing · Posture & Finger Mapping',
    practiceStructure: 'Guided finger placement without looking down + daily accuracy checklists',
    batchOptions: 'Beginner Friendly Batches · Daily 60-Min Guided Practice',
    visualMode: 'foundation',
    keyHighlight: ['F', 'J', 'Space'],
  },
];

export const PROGRAM_TABS: { id: ProgramCategory; label: string }[] = [
  { id: 'all', label: 'All Programs' },
  { id: 'typing', label: 'Typing Mastery' },
  { id: 'shorthand', label: 'Shorthand (Steno)' },
  { id: 'exam-prep', label: 'Exam Skill Prep' },
  { id: 'speed-drills', label: 'Accuracy & Speed Drills' },
];

export const ACADEMY_PROGRAMS: AcademyProgram[] = [
  {
    id: 'english-typing',
    title: 'English Touch Typing & Speed Program',
    selectValue: 'English Touch Typing & Speed Program',
    categories: ['typing', 'speed-drills'],
    duration: '6–10 Weeks',
    mode: 'Offline Lab at Jyoti Nagar',
    benchmark: '35–50+ WPM · 98% ACC',
    summary:
      'Build effortless blind touch typing from the home row up, eliminating hunt-and-peck habits while pushing net speed cleanly past government qualifying marks.',
    focusAreas: [
      'Home-row finger discipline & ergonomic wrist posture',
      'Progressive cadence drills from 15 WPM to 50+ WPM',
      'Backspace restraint & live error-rate tracking',
    ],
  },
  {
    id: 'hindi-typing',
    title: 'Hindi Typing Program (Kruti Dev & Mangal)',
    selectValue: 'Hindi Typing Program (Kruti Dev & Mangal)',
    categories: ['typing'],
    duration: '8–12 Weeks',
    mode: 'Offline Lab at Jyoti Nagar',
    benchmark: '30–40+ WPM · 97% ACC',
    summary:
      'Master both Kruti Dev 010 and Mangal Inscript layouts required across Delhi, UP, and Central ministerial tests with zero confusion on half-letters and matras.',
    focusAreas: [
      'Structured Kruti Dev & Mangal Inscript key mapping',
      'Alt-code special characters, matra & conjunct precision',
      '10-minute high-density Hindi passage speed builds',
    ],
  },
  {
    id: 'shorthand-steno',
    title: 'English & Hindi Shorthand / Stenography',
    selectValue: 'English & Hindi Shorthand / Stenography',
    categories: ['shorthand', 'exam-prep'],
    duration: '4–6 Months',
    mode: 'Offline Lab at Jyoti Nagar',
    benchmark: '80–100 WPM Dictation',
    summary:
      'Complete Pitman shorthand curriculum from basic consonant strokes and vowels to advanced phraseography, unseen dictations, and crisp computer transcription.',
    focusAreas: [
      'Foundational Pitman stroke geometry, hooks & halving',
      'Grammalogues, contractions & high-frequency phrases',
      'Graded 60 -> 80 -> 100 WPM dictation & clean transcription',
    ],
  },
  {
    id: 'govt-skill-prep',
    title: 'Government Skill Test Intensive',
    selectValue: 'Government Skill Test Intensive',
    categories: ['exam-prep', 'shorthand'],
    duration: '4–8 Weeks',
    mode: 'Offline Lab at Jyoti Nagar',
    benchmark: 'Exam-Day Simulation',
    summary:
      'High-discipline mock skill test batches modeled on SSC Stenographer Grade C & D, DSSSB, and District Court evaluation norms.',
    focusAreas: [
      'Full-length timed mock tests under exam-hall noise',
      'Mistake classification (full vs. half errors) & audit sheets',
      'Matter reading, punctuation & transcription pacing',
    ],
  },
  {
    id: 'speed-booster-lab',
    title: 'Speed & Accuracy Booster Lab',
    selectValue: 'Speed & Accuracy Booster Lab',
    categories: ['speed-drills', 'exam-prep'],
    duration: '4 Weeks',
    mode: 'Offline Lab at Jyoti Nagar',
    benchmark: '+12–18 WPM Net Gain',
    summary:
      'Targeted diagnostic lab for learners plateaued below exam cutoffs or losing net speed to repeated typos, punctuation slips, and erratic rhythm.',
    focusAreas: [
      'Per-finger weak-key diagnostics & targeted drills',
      'Hard-copy to screen & screen-to-screen transition training',
      'Daily net WPM vs. gross WPM consistency scorecards',
    ],
  },
];

export const METHOD_PILLARS: MethodPillar[] = [
  {
    number: '01.',
    title: 'Finger & Stroke Mechanics First',
    subtitle: 'Foundation Before Velocity',
    description:
      'We correct posture, home-row anchoring, and Pitman outline proportions in week one so speed compounds cleanly instead of collapsing into sloppy errors under exam pressure.',
    metricNote: 'Target: < 2% raw error rate before speed escalation',
    spanClass: 'lg:col-span-7',
    visualType: 'ergonomics',
  },
  {
    number: '02.',
    title: 'Graded Dictation & Transcription Drills',
    subtitle: 'Listening to Clean Output',
    description:
      'Dictation starts at clear 60 WPM pacing and steps systematically through 80 and 100 WPM unseen legal, parliamentary, and editorial passages with immediate notebook review.',
    metricNote: '60 -> 80 -> 100 WPM graded audio progression',
    spanClass: 'lg:col-span-5',
    visualType: 'dictation',
  },
  {
    number: '03.',
    title: 'Timed Exam Simulation & Error Audits',
    subtitle: 'Zero-Surprise Test Readiness',
    description:
      'Every week features strict 10-minute typing and 40–55 minute transcription evaluations tracking net WPM, backspace dependency, and full/half mistake penalties.',
    metricNote: 'Measured against SSC & DSSSB mistake formulas',
    spanClass: 'lg:col-span-5',
    visualType: 'simulation',
  },
  {
    number: '04.',
    title: 'Flexible Morning & Evening Batches',
    subtitle: 'Built Around Your Schedule',
    description:
      'Morning and evening computer lab sessions in Jyoti Nagar let college students, working professionals, and full-time aspirants maintain uninterrupted daily guided practice.',
    metricNote: 'Mon–Sat · 7:00 AM – 12:30 PM & 3:30 PM – 8:00 PM',
    spanClass: 'lg:col-span-7',
    visualType: 'schedule',
  },
];

export const EXAM_TARGETS: ExamTarget[] = [
  {
    code: 'SSC STENO',
    examName: 'SSC Stenographer Grade C & D',
    requirement: '80 WPM (Grade D) / 100 WPM (Grade C)',
    notes: '10-minute dictation with strict English/Hindi transcription window & error threshold.',
  },
  {
    code: 'DSSSB',
    examName: 'DSSSB Stenographer & Junior Assistant',
    requirement: '35 WPM Eng / 30 WPM Hindi · 80 WPM Steno',
    notes: 'Delhi government clerical & stenography skill tests with zero-backspacing discipline.',
  },
  {
    code: 'COURT',
    examName: 'District & High Court PA / SPA',
    requirement: '100 WPM Dictation + 40 WPM Typing',
    notes: 'Legal terminology dictations, high-accuracy judgment formatting & rapid transcription.',
  },
  {
    code: 'MINISTERIAL',
    examName: 'SSC CHSL / CRPF / State LDC',
    requirement: '35 WPM Eng / 30 WPM Hindi Net Speed',
    notes: '1750+ key depressions in 10 minutes with strict accuracy audit & steady cadence.',
  },
];

export const STUDENT_STORIES: StudentStory[] = [
  {
    id: 'rohit-sharma',
    studentName: 'Rohit Sharma',
    track: 'SSC Stenographer Grade D Aspirant',
    locality: 'Jyoti Nagar, East Delhi',
    beforeMetric: '22 WPM typing · struggling to read own shorthand notes at 70 WPM',
    outcomeMetric: 'Cleared mock skill tests at 85 WPM dictation & 44 WPM transcription',
    quote:
      'Sir never rushed me into higher speeds before my outlines were legible. Two months of daily outline checking and timed transcriptions in the Jyoti Nagar lab fixed mistakes I had carried for a year.',
  },
  {
    id: 'priya-verma',
    studentName: 'Priya Verma',
    track: 'DSSSB Junior Assistant Candidate',
    locality: 'Shahdara, Delhi',
    beforeMetric: '26 WPM hunt-and-peck with 8% errors',
    outcomeMetric: '46 WPM net English typing at 98.4% accuracy in 9 weeks',
    quote:
      'My speed was stuck because I kept looking at the keyboard and hitting backspace. The home-row drills and daily 10-minute error audits helped me cross 45 WPM calmly without panicking.',
  },
  {
    id: 'ankit-kashyap',
    studentName: 'Ankit Kashyap',
    track: 'Hindi Typing (Mangal Inscript) Learner',
    locality: 'Babarpur, East Delhi',
    beforeMetric: 'Zero prior Hindi keyboard familiarity',
    outcomeMetric: '37 WPM clean Hindi typing on Mangal Inscript',
    quote:
      'Matras and conjunct words used to slow me down completely. Having a quiet practice seat near Babarpur-Jyoti Nagar with personal correction on tricky combinations made all the difference.',
  },
];
