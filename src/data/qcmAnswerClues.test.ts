import test from 'node:test';
import assert from 'node:assert/strict';
import { QUIZ_QUESTIONS } from './quizzesAndCards';

const STOP_WORDS = new Set(
  `alors au aucun aussi autre avant avec avoir bon car ce cela ces ceux chaque chez comme comment dans de des du dedans dehors depuis deux elle elles en encore entre est et etre eu fait faites fois font hors ici il ils je juste la le les leur lui ma maintenant mais mes mine moins mon mot meme ni notre nous ou où par parce pas peut peu plupart pour pourquoi quand que quel quelle quelles quels qui quoi sa sans ses seulement si son sont sous sur ta te tes ton tous tout tres trois tu un une vos votre vous y`.split(
    /\s+/,
  ),
);

function normalizeWords(text: string): Set<string> {
  const normalized = text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  return new Set(
    normalized
      .match(/[a-z0-9]+/g)
      ?.filter((word) => word.length >= 3 && !STOP_WORDS.has(word)) ?? [],
  );
}

test('QCM avoid answer-length and prompt-keyword clues', () => {
  for (const question of QUIZ_QUESTIONS) {
    const optionLengths = question.options.map((option) => option.length).sort((a, b) => a - b);
    const medianLength = (optionLengths[1] + optionLengths[2]) / 2;
    const correctLength = question.options[question.correctIndex].length;

    assert.ok(
      correctLength <= medianLength * 1.5,
      `${question.id}: correct option is disproportionately longer than the median`,
    );

    const promptWords = normalizeWords(question.prompt);
    for (const word of promptWords) {
      const optionsContainingWord = question.options.filter((option) =>
        normalizeWords(option).has(word),
      ).length;

      assert.ok(
        optionsContainingWord === 0 || optionsContainingWord === question.options.length,
        `${question.id}: prompt keyword "${word}" appears in only ${optionsContainingWord} options`,
      );
    }
  }
});
