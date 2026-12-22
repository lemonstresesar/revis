import type { StarterAttemptRecord, StarterExercise, StarterQuestion } from '../types/revision';
import { evaluateExpression } from './calc';

/** Part de questions justes pour considérer un exercice de démarrage comme réussi. */
export const STARTER_PASS_RATIO = 0.7;

/** Un enregistrement valide suit le format multi-questions (les anciens formats sont ignorés). */
export function isValidStarterAttempt(
  attempt: StarterAttemptRecord | undefined
): attempt is StarterAttemptRecord {
  return Boolean(
    attempt &&
      typeof attempt === 'object' &&
      attempt.answers &&
      typeof attempt.answers === 'object' &&
      attempt.results &&
      typeof attempt.results === 'object' &&
      typeof attempt.score === 'number' &&
      typeof attempt.total === 'number'
  );
}

export function normalizeTextAnswer(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’']/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/[,;:!?.]+$/g, '');
}

const TRAILING_UNIT =
  /\s*(fcfa|f cfa|xaf|cfa|%|ms|s|h|bits\/s|mb\/s|octets?|jours?|etudiants?|iterations?|aretes?|sommets?)\s*$/i;

/**
 * Convertit une saisie en nombre. Accepte : virgule ou point décimal, espaces de milliers,
 * signe moins typographique, fractions (3/4), unité finale, et expressions (24+18-9, sqrt(16)).
 */
export function parseNumericAnswer(raw: string, unit?: string): number | null {
  let s = raw.trim().replace(/[−–—]/g, '-');
  if (!s) return null;
  if (unit) {
    const escaped = unit.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    s = s.replace(new RegExp(`\\s*${escaped}\\s*$`, 'i'), '');
  }
  s = s.replace(TRAILING_UNIT, '').trim();
  if (!s) return null;

  // Nombre simple avec espaces de milliers : « 8 445 000 », « 62,25 »
  if (/^-?[\d\s\u00a0\u202f]+([.,]\d+)?$/.test(s)) {
    const n = Number(s.replace(/[\s\u00a0\u202f]/g, '').replace(',', '.'));
    return Number.isFinite(n) ? n : null;
  }

  try {
    return evaluateExpression(s);
  } catch {
    return null;
  }
}

export function checkQuestionAnswer(question: StarterQuestion, rawAnswer: string): boolean {
  if (!rawAnswer || !rawAnswer.trim()) return false;

  if (question.answerType === 'choice') {
    return rawAnswer.trim() === (question.expectedChoice ?? '').trim();
  }

  if (question.answerType === 'number') {
    const parsed = parseNumericAnswer(rawAnswer, question.unit);
    if (parsed === null || question.expectedNumeric === undefined) return false;
    const tol = question.numericTolerance ?? 0.01;
    return Math.abs(parsed - question.expectedNumeric) <= tol + 1e-9;
  }

  const normalized = normalizeTextAnswer(rawAnswer);
  const compact = normalized.replace(/\s+/g, '');
  return (question.acceptedTexts ?? []).some((candidate) => {
    const normCand = normalizeTextAnswer(candidate);
    return normalized === normCand || compact === normCand.replace(/\s+/g, '');
  });
}

export function formatExpectedAnswer(question: StarterQuestion): string {
  if (question.answerType === 'choice') return question.expectedChoice ?? '';
  if (question.answerType === 'number') {
    const num = String(question.expectedNumeric ?? '').replace('.', ',');
    return question.unit ? `${num} ${question.unit}` : num;
  }
  return question.acceptedTexts?.[0] ?? '';
}

export interface StarterGradeResult {
  results: Record<string, boolean>;
  score: number;
  total: number;
  isCorrect: boolean;
}

export function isStarterPassed(score: number, total: number): boolean {
  return total > 0 && score / total >= STARTER_PASS_RATIO - 1e-9;
}

export function gradeStarterExercise(
  exercise: StarterExercise,
  answers: Record<string, string>
): StarterGradeResult {
  const results: Record<string, boolean> = {};
  let score = 0;
  for (const question of exercise.questions) {
    const ok = checkQuestionAnswer(question, answers[question.id] ?? '');
    results[question.id] = ok;
    if (ok) score += 1;
  }
  const total = exercise.questions.length;
  return { results, score, total, isCorrect: isStarterPassed(score, total) };
}
