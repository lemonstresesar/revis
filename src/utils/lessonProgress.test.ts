import assert from 'node:assert/strict';
import test from 'node:test';
import type { QroQuestion, QuizQuestion, StarterExercise, Subject } from '../types/revision';
import { computeLessonMastery } from './lessonProgress.ts';
import { getDefaultProgress } from './storage.ts';

const subject: Subject = {
  id: 's1',
  code: 'GI 321',
  title: 'POO Java',
  shortTitle: 'POO Java',
  ueId: 'ue31',
  ueCode: 'UE 1',
  credits: 6,
  tagline: 'Test',
  objectives: [],
  sections: [
    { id: 'sec-1', title: 'C1', kind: 'cours', summary: '', blocks: [] },
    { id: 'sec-2', title: 'C2', kind: 'cours', summary: '', blocks: [] },
  ],
};

const quizzes: QuizQuestion[] = Array.from({ length: 12 }, (_, i) => ({
  id: `q-${i}`,
  subjectCode: 'GI 321',
  ueId: 'ue31',
  session: 'SN',
  prompt: `Q${i}`,
  options: ['A', 'B', 'C', 'D'],
  correctIndex: 0,
  explanation: 'Exp',
}));

const qros: QroQuestion[] = Array.from({ length: 10 }, (_, i) => ({
  id: `qro-${i}`,
  subjectCode: 'GI 321',
  ueId: 'ue31',
  prompt: `QRO${i}`,
  modelAnswer: 'Ans',
  keyConcepts: [{ label: 'Concept', keywords: ['ok'] }],
}));

const starters: StarterExercise[] = [0, 1].map((i) => ({
  id: `st-${i}`,
  subjectCode: 'GI 321',
  ueId: 'ue31',
  title: `S${i}`,
  statement: `Énoncé ${i}`,
  questions: [
    {
      id: `st-${i}-q1`,
      label: 'a)',
      prompt: 'Question',
      answerType: 'number',
      expectedNumeric: i,
      explanation: 'Exp',
    },
  ],
}));

test('lesson is not complete until all 4 gates are finished', () => {
  const p = getDefaultProgress();
  let status = computeLessonMastery(subject, quizzes, qros, starters, p);
  assert.equal(status.isComplete, false);
  assert.equal(status.nextStep, 'courses');

  p.completedSections = ['sec-1', 'sec-2'];
  status = computeLessonMastery(subject, quizzes, qros, starters, p);
  assert.equal(status.isCourseDone, true);
  assert.equal(status.isComplete, false);
  assert.equal(status.nextStep, 'qcm');

  for (let i = 0; i < 10; i++) p.quizAnswers[`q-${i}`] = 0;
  status = computeLessonMastery(subject, quizzes, qros, starters, p);
  assert.equal(status.isQcmDone, true);
  assert.equal(status.isComplete, false);
  assert.equal(status.nextStep, 'qro');

  for (let i = 0; i < 10; i++) {
    p.qroAttempts[`qro-${i}`] = {
      answer: 'ok',
      score: 80,
      matchedLabels: ['Concept'],
      missingLabels: [],
      passed: true,
      submittedAt: '2026-12-19',
    };
  }
  status = computeLessonMastery(subject, quizzes, qros, starters, p);
  assert.equal(status.isQroDone, true);
  assert.equal(status.isComplete, false);
  assert.equal(status.nextStep, 'starter');

  for (const s of starters) {
    p.starterAttempts[s.id] = {
      answers: { [`${s.id}-q1`]: '0' },
      results: { [`${s.id}-q1`]: true },
      score: 1,
      total: 1,
      isCorrect: true,
      submittedAt: '2026-12-19',
    };
  }
  status = computeLessonMastery(subject, quizzes, qros, starters, p);
  assert.equal(status.isComplete, true);
  assert.equal(status.isMastered, true);
  assert.equal(status.nextStep, 'done');
});

test('legacy starter attempt format is ignored when computing mastery', () => {
  const p = getDefaultProgress();
  p.starterAttempts = {
    'st-0': { isCorrect: true, submittedAt: '2026-12-18' } as unknown as typeof p.starterAttempts[string],
  };
  const status = computeLessonMastery(subject, quizzes, qros, starters, p);
  assert.equal(status.startersCompleted, 0);
  assert.equal(status.startersPassed, 0);
  assert.equal(status.isStarterDone, false);
});
