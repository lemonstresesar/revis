export type UEId = 'ue31' | 'ue32' | 'ue33';
export type SessionTag = 'SN' | 'RAT' | 'LES DEUX';
export type NavView = 'home' | 'starter' | 'courses' | 'quiz' | 'flashcards' | 'archives';
export type EvalTab = 'qcm' | 'qro' | 'starter';
export type CardStatus = 'new' | 'review' | 'known';

export interface TableBlock {
  headers: string[];
  rows: string[][];
}

export interface StudyBlock {
  kind: 'text' | 'list' | 'formula' | 'code' | 'table' | 'callout' | 'diagram';
  title?: string;
  body?: string;
  items?: string[];
  formula?: string;
  code?: string;
  table?: TableBlock;
  callout?: { tone: 'info' | 'warning' | 'tip'; text: string };
  diagramId?:
    | 'merise-inscription'
    | 'network-topology'
    | 'venn-languages'
    | 'simplex-farmer'
    | 'multigraph-gi321';
}

export interface StudySection {
  id: string;
  title: string;
  kind: 'cours' | 'exercice';
  summary: string;
  blocks: StudyBlock[];
  sessionTag?: SessionTag;
}

export interface Subject {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  ueId: UEId;
  ueCode: string;
  credits: number;
  hasLab?:
    | 'dichotomy-ieee'
    | 'venn-graph'
    | 'stats-grouped'
    | 'subnet-ipv4'
    | 'ohada-balance'
    | 'simplex-2d';
  tagline: string;
  objectives: string[];
  sections: StudySection[];
}

export interface UE {
  id: UEId;
  code: string;
  title: string;
  shortTitle: string;
  color: string;
  accentBg: string;
  borderClass: string;
  textClass: string;
  subjectCodes: string[];
}

export interface QuizQuestion {
  id: string;
  subjectCode: string;
  ueId: UEId;
  session: SessionTag;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface QroConcept {
  label: string;
  keywords: string[];
}

export interface QroQuestion {
  id: string;
  subjectCode: string;
  ueId: UEId;
  prompt: string;
  modelAnswer: string;
  keyConcepts: QroConcept[];
}

export interface QroAttemptRecord {
  answer: string;
  score: number;
  matchedLabels: string[];
  missingLabels: string[];
  passed: boolean;
  submittedAt: string;
}

/** Une question d’un exercice de démarrage (réponse numérique, texte court ou choix). */
export interface StarterQuestion {
  id: string;
  /** Repère affiché devant la question : « a) », « b) », « 1) »… */
  label: string;
  prompt: string;
  placeholder?: string;
  answerType: 'number' | 'text' | 'choice';
  unit?: string;
  /** Exactement 4 choix pour answerType === 'choice'. */
  choices?: string[];
  expectedNumeric?: number;
  numericTolerance?: number;
  acceptedTexts?: string[];
  expectedChoice?: string;
  /** Correction développée : formule, substitution, calcul pas à pas, résultat, piège. */
  explanation: string;
}

/** Exercice de démarrage complet : un énoncé commun puis plusieurs questions. */
export interface StarterExercise {
  id: string;
  subjectCode: string;
  ueId: UEId;
  title: string;
  /** Chapitre / notion travaillée (affiché sous le titre). */
  topic?: string;
  /** Énoncé commun à toutes les questions (situation, données). */
  statement: string;
  /** Bloc de données ou de code en police mono (trace Java, table, schéma…). */
  context?: string;
  questions: StarterQuestion[];
  /** Méthode / réflexe à retenir, affiché après la correction. */
  takeaway?: string;
}

export interface StarterAttemptRecord {
  /** Réponse saisie pour chaque question (clé = id de la question). */
  answers: Record<string, string>;
  /** Résultat de chaque question (clé = id de la question). */
  results: Record<string, boolean>;
  /** Brouillon / développement rédigé par l’étudiant. */
  work?: string;
  score: number;
  total: number;
  /** true si l’exercice est réussi (score ≥ seuil de réussite). */
  isCorrect: boolean;
  submittedAt: string;
}

export interface Flashcard {
  id: string;
  subjectCode: string;
  ueId: UEId;
  front: string;
  back: string;
  isCustom?: boolean;
}

export interface ArchiveDocument {
  id: string;
  title: string;
  ueCode: string;
  subjectCode?: string;
  category?: string;
  session: 'COURS' | 'TP' | 'SN' | 'RAT';
  pages: number;
  pdfUrl?: string;
  driveUrl?: string;
  contents: string[];
}

export interface ImportedNote {
  id: string;
  subjectCode: string;
  title: string;
  content: string;
  createdAt: string;
}

export interface RevisionProgress {
  completedSections: string[];
  quizAnswers: Record<string, number>;
  qroAttempts: Record<string, QroAttemptRecord>;
  starterAttempts: Record<string, StarterAttemptRecord>;
  starterScores: Record<string, { score: number; total: number; lastDate: string }>;
  cardStatuses: Record<string, CardStatus>;
  customCards: Flashcard[];
  importedNotes: ImportedNote[];
  lastSubjectCode: string;
  streakDays: number;
  lastStudyDate: string;
  onboardingDone?: boolean;
}

export interface LessonMasteryStatus {
  subjectCode: string;
  sectionsRead: number;
  totalSections: number;
  qcmAnswered: number;
  totalQcm: number;
  qcmMinRequired: number;
  qcmCorrect: number;
  qroCompleted: number;
  qroTotal: number;
  qroPassed: number;
  qroAverageScore: number;
  startersCompleted: number;
  startersTotal: number;
  startersPassed: number;
  isCourseDone: boolean;
  isQcmDone: boolean;
  isQroDone: boolean;
  isStarterDone: boolean;
  isComplete: boolean;
  isMastered: boolean;
  nextStep: 'courses' | 'qcm' | 'qro' | 'starter' | 'done';
}
