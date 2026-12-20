import test from 'node:test';
import assert from 'node:assert/strict';
import {
  checkQuestionAnswer,
  gradeStarterExercise,
  isStarterPassed,
  parseNumericAnswer,
} from './starterCheck.ts';
import type { StarterExercise, StarterQuestion } from '../types/revision.ts';

const numQ = (over: Partial<StarterQuestion> = {}): StarterQuestion => ({
  id: 'q-num',
  label: 'a)',
  prompt: 'Variance ?',
  answerType: 'number',
  expectedNumeric: 62.25,
  numericTolerance: 0.01,
  explanation: '62,25',
  ...over,
});

test('parseNumericAnswer : espaces, virgule, moins typographique, unités', () => {
  assert.equal(parseNumericAnswer('8 445 000'), 8445000);
  assert.equal(parseNumericAnswer('62,25'), 62.25);
  assert.equal(parseNumericAnswer('−0,2195'), -0.2195);
  assert.equal(parseNumericAnswer('12 000 FCFA'), 12000);
  assert.equal(parseNumericAnswer('7 étudiants', 'étudiants'), 7);
  assert.equal(parseNumericAnswer(''), null);
  assert.equal(parseNumericAnswer('abc'), null);
});

test('parseNumericAnswer : fractions et expressions de calcul', () => {
  assert.equal(parseNumericAnswer('3/4'), 0.75);
  assert.equal(parseNumericAnswer('24+18-9'), 33);
  assert.equal(parseNumericAnswer('sqrt(16)'), 4);
  assert.equal(parseNumericAnswer('1/0'), null);
});

test('checkQuestionAnswer : tolérance numérique', () => {
  const q = numQ();
  assert.equal(checkQuestionAnswer(q, '62,25'), true);
  assert.equal(checkQuestionAnswer(q, '62.26'), true);
  assert.equal(checkQuestionAnswer(q, '62.3'), false);
  assert.equal(checkQuestionAnswer(q, '249/4'), true);
  assert.equal(checkQuestionAnswer(q, '114.28'), false);
  assert.equal(checkQuestionAnswer(q, ''), false);
});

test('checkQuestionAnswer : texte insensible à la casse, aux accents et aux espaces', () => {
  const q: StarterQuestion = {
    id: 'q-txt',
    label: 'b)',
    prompt: 'Diagramme dynamique chronologique ?',
    answerType: 'text',
    acceptedTexts: ['diagramme de séquence', 'séquence'],
    explanation: 'Séquence',
  };
  assert.equal(checkQuestionAnswer(q, 'Diagramme de Sequence'), true);
  assert.equal(checkQuestionAnswer(q, '  SÉQUENCE. '), true);
  assert.equal(checkQuestionAnswer(q, 'classes'), false);
});

test('checkQuestionAnswer : choix exact', () => {
  const q: StarterQuestion = {
    id: 'q-ch',
    label: 'c)',
    prompt: 'Q ?',
    answerType: 'choice',
    choices: ['A', 'B', 'C', 'D'],
    expectedChoice: 'B',
    explanation: 'B',
  };
  assert.equal(checkQuestionAnswer(q, 'B'), true);
  assert.equal(checkQuestionAnswer(q, 'A'), false);
});

test('gradeStarterExercise : score par question et seuil de réussite de 70 %', () => {
  const questions: StarterQuestion[] = [1, 2, 3, 4, 5].map((n) =>
    numQ({ id: `q${n}`, label: `${n})`, expectedNumeric: n, numericTolerance: 0 })
  );
  const ex: StarterExercise = {
    id: 'ex',
    subjectCode: 'GI 333',
    ueId: 'ue33',
    title: 'T',
    statement: 'S',
    questions,
  };
  const ok = gradeStarterExercise(ex, { q1: '1', q2: '2', q3: '3', q4: '4', q5: 'x' });
  assert.equal(ok.score, 4);
  assert.equal(ok.total, 5);
  assert.equal(ok.isCorrect, true);
  assert.deepEqual(ok.results, { q1: true, q2: true, q3: true, q4: true, q5: false });

  const ko = gradeStarterExercise(ex, { q1: '1', q2: '2', q3: '0' });
  assert.equal(ko.score, 2);
  assert.equal(ko.isCorrect, false);

  assert.equal(isStarterPassed(7, 10), true);
  assert.equal(isStarterPassed(2, 4), false);
  assert.equal(isStarterPassed(0, 0), false);
});
