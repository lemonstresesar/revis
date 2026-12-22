import type {
  LessonMasteryStatus,
  QroQuestion,
  QuizQuestion,
  RevisionProgress,
  StarterExercise,
  Subject,
} from '../types/revision';
import { isValidStarterAttempt } from './starterCheck';

export const MIN_QCM_REQUIRED = 10;
export const QRO_REQUIRED = 10;
export const STARTER_REQUIRED = 4;

export function computeLessonMastery(
  subject: Subject,
  quizQuestions: QuizQuestion[],
  qroQuestions: QroQuestion[],
  starterExercises: StarterExercise[],
  progress: RevisionProgress
): LessonMasteryStatus {
  const courseSections = subject.sections.filter((s) => s.kind === 'cours');
  const totalSections = courseSections.length;
  const sectionsRead = courseSections.filter((s) =>
    progress.completedSections.includes(s.id)
  ).length;

  const subjectQuiz = quizQuestions.filter((q) => q.subjectCode === subject.code);
  const totalQcm = subjectQuiz.length;
  const qcmMinRequired = Math.min(MIN_QCM_REQUIRED, totalQcm);
  let qcmAnswered = 0;
  let qcmCorrect = 0;
  for (const q of subjectQuiz) {
    const ans = progress.quizAnswers[q.id];
    if (ans !== undefined) {
      qcmAnswered += 1;
      if (ans === q.correctIndex) qcmCorrect += 1;
    }
  }

  const subjectQro = qroQuestions.filter((q) => q.subjectCode === subject.code);
  const qroTotal = subjectQro.length;
  let qroCompleted = 0;
  let qroPassed = 0;
  let qroScoreSum = 0;
  for (const q of subjectQro) {
    const attempt = progress.qroAttempts[q.id];
    if (attempt) {
      qroCompleted += 1;
      qroScoreSum += attempt.score;
      if (attempt.passed) qroPassed += 1;
    }
  }
  const qroAverageScore = qroCompleted > 0 ? Math.round(qroScoreSum / qroCompleted) : 0;

  const subjectStarters = starterExercises.filter((e) => e.subjectCode === subject.code);
  const startersTotal = subjectStarters.length;
  let startersCompleted = 0;
  let startersPassed = 0;
  for (const ex of subjectStarters) {
    const attempt = progress.starterAttempts[ex.id];
    if (isValidStarterAttempt(attempt)) {
      startersCompleted += 1;
      if (attempt.isCorrect) startersPassed += 1;
    }
  }

  const isCourseDone = totalSections > 0 && sectionsRead >= totalSections;
  const isQcmDone = totalQcm > 0 && qcmAnswered >= qcmMinRequired;
  const isQroDone = qroTotal > 0 && qroCompleted >= qroTotal;
  const isStarterDone = startersTotal > 0 && startersCompleted >= startersTotal;
  const isComplete = isCourseDone && isQcmDone && isQroDone && isStarterDone;

  const qcmAccuracy = qcmAnswered > 0 ? qcmCorrect / qcmAnswered : 0;
  const isMastered =
    isComplete &&
    qcmAccuracy >= 0.6 &&
    qroAverageScore >= 60 &&
    startersPassed >= startersTotal;

  let nextStep: LessonMasteryStatus['nextStep'] = 'done';
  if (!isCourseDone) nextStep = 'courses';
  else if (!isQcmDone) nextStep = 'qcm';
  else if (!isQroDone) nextStep = 'qro';
  else if (!isStarterDone) nextStep = 'starter';

  return {
    subjectCode: subject.code,
    sectionsRead,
    totalSections,
    qcmAnswered,
    totalQcm,
    qcmMinRequired,
    qcmCorrect,
    qroCompleted,
    qroTotal,
    qroPassed,
    qroAverageScore,
    startersCompleted,
    startersTotal,
    startersPassed,
    isCourseDone,
    isQcmDone,
    isQroDone,
    isStarterDone,
    isComplete,
    isMastered,
    nextStep,
  };
}
