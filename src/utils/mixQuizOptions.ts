import type { QuizQuestion } from '../types/revision';

function hashQuestionId(id: string): number {
  let hash = 2166136261;
  for (let i = 0; i < id.length; i += 1) {
    hash ^= id.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function seededRandom(seed: number): () => number {
  let state = seed || 1;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

export function mixQuizOptions(question: QuizQuestion): QuizQuestion {
  const random = seededRandom(hashQuestionId(question.id));
  const entries = question.options.map((text, originalIndex) => ({ text, originalIndex }));

  for (let i = entries.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [entries[i], entries[j]] = [entries[j], entries[i]];
  }

  const correctIndex = entries.findIndex(
    (entry) => entry.originalIndex === question.correctIndex,
  );

  return {
    ...question,
    options: [
      entries[0].text,
      entries[1].text,
      entries[2].text,
      entries[3].text,
    ],
    correctIndex: correctIndex as QuizQuestion['correctIndex'],
  };
}
