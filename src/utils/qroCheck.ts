import type { QroConcept, QroQuestion } from '../types/revision';

export interface QroGradeResult {
  score: number;
  matchedLabels: string[];
  missingLabels: string[];
  passed: boolean;
}

export const QRO_PASS_THRESHOLD = 60;

export function normalizeFrenchText(raw: string): string {
  return raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[’'`"«»“”]/g, ' ')
    .replace(/[^a-z0-9+/=<>._-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function matchConcept(normalizedAnswer: string, concept: QroConcept): boolean {
  if (!normalizedAnswer) return false;
  const padded = ` ${normalizedAnswer} `;
  return concept.keywords.some((kw) => {
    const normKw = normalizeFrenchText(kw);
    if (!normKw) return false;
    // Allow exact token sequence match or substring for longer technical expressions
    if (normKw.length <= 3 && !/[0-9+/=<>._-]/.test(normKw)) {
      return padded.includes(` ${normKw} `);
    }
    return normalizedAnswer.includes(normKw);
  });
}

export function gradeQroAnswer(question: QroQuestion, rawAnswer: string): QroGradeResult {
  const normalized = normalizeFrenchText(rawAnswer);
  if (!normalized || question.keyConcepts.length === 0) {
    return {
      score: 0,
      matchedLabels: [],
      missingLabels: question.keyConcepts.map((c) => c.label),
      passed: false,
    };
  }

  const matchedLabels: string[] = [];
  const missingLabels: string[] = [];

  for (const concept of question.keyConcepts) {
    if (matchConcept(normalized, concept)) {
      matchedLabels.push(concept.label);
    } else {
      missingLabels.push(concept.label);
    }
  }

  const score = Math.round((matchedLabels.length / question.keyConcepts.length) * 100);
  return {
    score,
    matchedLabels,
    missingLabels,
    passed: score >= QRO_PASS_THRESHOLD,
  };
}
