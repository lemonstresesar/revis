import test from 'node:test';
import assert from 'node:assert/strict';
import type { QuizQuestion } from '../types/revision';
import { mixQuizOptions } from './mixQuizOptions.ts';

test('mixes options and keeps the correct answer linked to the moved option', () => {
  const question: QuizQuestion = {
    id: 'qcm-mix-test',
    subjectCode: 'TEST',
    ueId: 'ue31',
    session: 'SN',
    prompt: 'Test',
    options: ['A', 'B', 'C', 'D'],
    correctIndex: 1,
    explanation: 'Test',
  };

  const mixed = mixQuizOptions(question);
  assert.equal(mixed.options[mixed.correctIndex], 'B');
  assert.deepEqual([...mixed.options].sort(), ['A', 'B', 'C', 'D']);
  assert.notEqual(mixed.correctIndex, question.correctIndex);
});
