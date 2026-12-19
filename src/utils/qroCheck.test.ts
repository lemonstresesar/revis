import assert from 'node:assert/strict';
import test from 'node:test';
import type { QroQuestion } from '../types/revision';
import { gradeQroAnswer, normalizeFrenchText } from './qroCheck.ts';

const sampleQro: QroQuestion = {
  id: 'qro-sample',
  subjectCode: 'GI 321',
  ueId: 'ue31',
  prompt: 'Quelle différence entre == et equals() en Java ?',
  modelAnswer: '== compare les références mémoire pour les objets, tandis que equals() compare leur contenu logique.',
  keyConcepts: [
    { label: 'Comparaison de références (==)', keywords: ['reference', 'references', 'adresse'] },
    { label: 'Comparaison de contenu (equals)', keywords: ['contenu', 'valeur', 'etat', 'logique'] },
    { label: 'Redéfinition de equals()', keywords: ['redefin', 'override'] },
  ],
};

test('normalizeFrenchText strips accents, apostrophes and punctuation', () => {
  assert.equal(normalizeFrenchText("L'égalité des références !"), 'l egalite des references');
});

test('gradeQroAnswer returns 0 for empty response', () => {
  const res = gradeQroAnswer(sampleQro, '   ');
  assert.equal(res.score, 0);
  assert.equal(res.passed, false);
  assert.equal(res.missingLabels.length, 3);
});

test('gradeQroAnswer awards partial credit and detects passing score >= 60', () => {
  const res = gradeQroAnswer(
    sampleQro,
    "L'opérateur == compare les références mémoire alors que equals() vérifie le contenu."
  );
  assert.equal(res.matchedLabels.length, 2);
  assert.equal(res.missingLabels.length, 1);
  assert.equal(res.score, 67);
  assert.equal(res.passed, true);
});

test('gradeQroAnswer awards 100 when all concepts are present', () => {
  const res = gradeQroAnswer(
    sampleQro,
    '== compare les adresses/références, equals compare la valeur logique et doit être redéfini.'
  );
  assert.equal(res.score, 100);
  assert.equal(res.passed, true);
  assert.deepEqual(res.missingLabels, []);
});
