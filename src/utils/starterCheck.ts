import type { StarterExercise } from '../types/revision';

export function normalizeTextAnswer(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’']/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/[,;:!?]+$/g, '');
}

export function parseNumericAnswer(raw: string): number | null {
  const cleaned = raw
    .trim()
    .replace(/\s+/g, '')
    .replace(/,/g, '.')
    .replace(/fcfa|xaf|%|ms|s|bits\/s|mb\/s|octets?|h/gi, '');
  if (!cleaned) return null;
  if (/^-?\d+(\.\d+)?\/-?\d+(\.\d+)?$/.test(cleaned)) {
    const [numStr, denStr] = cleaned.split('/');
    const den = Number(denStr);
    if (!Number.isFinite(den) || den === 0) return null;
    return Number(numStr) / den;
  }
  const value = Number(cleaned);
  return Number.isFinite(value) ? value : null;
}

export function checkStarterAnswer(exercise: StarterExercise, rawAnswer: string): boolean {
  if (!rawAnswer.trim()) return false;

  if (exercise.answerType === 'choice') {
    return rawAnswer.trim() === (exercise.expectedChoice ?? '').trim();
  }

  if (exercise.answerType === 'number') {
    const parsed = parseNumericAnswer(rawAnswer);
    if (parsed === null || exercise.expectedNumeric === undefined) return false;
    const tol = exercise.numericTolerance ?? 0.01;
    return Math.abs(parsed - exercise.expectedNumeric) <= tol;
  }

  const normalized = normalizeTextAnswer(rawAnswer);
  const compact = normalized.replace(/\s+/g, '');
  return (exercise.acceptedTexts ?? []).some((candidate) => {
    const normCand = normalizeTextAnswer(candidate);
    return normalized === normCand || compact === normCand.replace(/\s+/g, '');
  });
}

export interface StarterGradeResult {
  isCorrect: boolean;
  expectedDisplay: string;
}

export function formatExpectedStarterAnswer(exercise: StarterExercise): string {
  if (exercise.answerType === 'choice') {
    return exercise.expectedChoice ?? '';
  }
  if (exercise.answerType === 'number') {
    const num = exercise.expectedNumeric ?? '';
    return exercise.unit ? `${num} ${exercise.unit}` : String(num);
  }
  return exercise.acceptedTexts?.[0] ?? '';
}

export function gradeStarterExercise(
  exercise: StarterExercise,
  rawAnswer: string
): StarterGradeResult {
  return {
    isCorrect: checkStarterAnswer(exercise, rawAnswer),
    expectedDisplay: formatExpectedStarterAnswer(exercise),
  };
}
