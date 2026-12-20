import type { RevisionProgress } from '../types/revision';

export const STORAGE_KEY = 'revision_gi_dut2_progress_v2';

export function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export function getDefaultProgress(): RevisionProgress {
  return {
    completedSections: [],
    quizAnswers: {},
    qroAttempts: {},
    starterAttempts: {},
    starterScores: {},
    cardStatuses: {},
    customCards: [],
    importedNotes: [],
    lastSubjectCode: 'GI 321',
    streakDays: 1,
    lastStudyDate: todayISO(),
    onboardingDone: false,
  };
}

export function hasRecordedActivity(p: RevisionProgress): boolean {
  return (
    p.completedSections.length > 0 ||
    Object.keys(p.quizAnswers).length > 0 ||
    Object.keys(p.qroAttempts).length > 0 ||
    Object.keys(p.starterAttempts).length > 0 ||
    Object.keys(p.starterScores).length > 0 ||
    Object.keys(p.cardStatuses).length > 0 ||
    p.customCards.length > 0 ||
    p.importedNotes.length > 0
  );
}

/**
 * Faut-il afficher l'écran d'accueil ? Non si l'étudiant l'a déjà passé ou a déjà de
 * l'activité, ni si l'URL demande directement une vue (?view=quiz) ou ?autostart=1.
 * ?view=welcome force l'accueil pour un nouvel utilisateur.
 */
export function shouldShowWelcome(progress: RevisionProgress, search = ''): boolean {
  if (progress.onboardingDone || hasRecordedActivity(progress)) return false;
  const params = new URLSearchParams(search);
  if (params.has('autostart')) return false;
  const view = params.get('view');
  return !view || view === 'welcome';
}

export function updateStreak(progress: RevisionProgress): RevisionProgress {
  const today = todayISO();
  if (progress.lastStudyDate === today) return progress;
  const last = new Date(progress.lastStudyDate + 'T00:00:00Z');
  const now = new Date(today + 'T00:00:00Z');
  const diffDays = Math.round((now.getTime() - last.getTime()) / (1000 * 60 * 60 * 24));
  const nextStreak = diffDays === 1 ? progress.streakDays + 1 : 1;
  return {
    ...progress,
    streakDays: nextStreak,
    lastStudyDate: today,
  };
}

export function loadProgress(): RevisionProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultProgress();
    const parsed = JSON.parse(raw) as Partial<RevisionProgress>;
    const defaults = getDefaultProgress();
    const merged: RevisionProgress = {
      completedSections: Array.isArray(parsed.completedSections) ? parsed.completedSections : [],
      quizAnswers: parsed.quizAnswers && typeof parsed.quizAnswers === 'object' ? parsed.quizAnswers : {},
      qroAttempts: parsed.qroAttempts && typeof parsed.qroAttempts === 'object' ? parsed.qroAttempts : {},
      starterAttempts:
        parsed.starterAttempts && typeof parsed.starterAttempts === 'object'
          ? parsed.starterAttempts
          : {},
      starterScores:
        parsed.starterScores && typeof parsed.starterScores === 'object' ? parsed.starterScores : {},
      cardStatuses:
        parsed.cardStatuses && typeof parsed.cardStatuses === 'object' ? parsed.cardStatuses : {},
      customCards: Array.isArray(parsed.customCards) ? parsed.customCards : [],
      importedNotes: Array.isArray(parsed.importedNotes) ? parsed.importedNotes : [],
      lastSubjectCode:
        typeof parsed.lastSubjectCode === 'string' && parsed.lastSubjectCode
          ? parsed.lastSubjectCode
          : defaults.lastSubjectCode,
      streakDays:
        typeof parsed.streakDays === 'number' && parsed.streakDays > 0 ? parsed.streakDays : 1,
      lastStudyDate:
        typeof parsed.lastStudyDate === 'string' ? parsed.lastStudyDate : defaults.lastStudyDate,
      onboardingDone:
        typeof parsed.onboardingDone === 'boolean' ? parsed.onboardingDone : false,
    };
    if (!merged.onboardingDone && hasRecordedActivity(merged)) {
      merged.onboardingDone = true;
    }
    return updateStreak(merged);
  } catch {
    return getDefaultProgress();
  }
}

export function saveProgress(progress: RevisionProgress): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors in restricted iframe environments.
  }
}

export function exportProgressJSON(progress: RevisionProgress): string {
  return JSON.stringify(progress, null, 2);
}

export function parseImportedProgress(raw: string): RevisionProgress | null {
  try {
    const parsed = JSON.parse(raw) as Partial<RevisionProgress>;
    if (!parsed || typeof parsed !== 'object') return null;
    if (!Array.isArray(parsed.completedSections)) return null;
    const defaults = getDefaultProgress();
    return {
      ...defaults,
      ...parsed,
      completedSections: parsed.completedSections,
      quizAnswers: parsed.quizAnswers ?? {},
      qroAttempts: parsed.qroAttempts ?? {},
      starterAttempts: parsed.starterAttempts ?? {},
      starterScores: parsed.starterScores ?? {},
      cardStatuses: parsed.cardStatuses ?? {},
      customCards: Array.isArray(parsed.customCards) ? parsed.customCards : [],
      importedNotes: Array.isArray(parsed.importedNotes) ? parsed.importedNotes : [],
      onboardingDone: true,
    };
  } catch {
    return null;
  }
}
