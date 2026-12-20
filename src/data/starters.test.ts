import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_SUBJECTS } from './quizzesAndCards';
import { STARTER_EXERCISES } from './starterExercises';

const MIN_EXERCISES_PER_SUBJECT = 3;
const MIN_QUESTIONS = 3;
const MAX_QUESTIONS = 8;

test('chaque matière a au moins 3 exercices de démarrage complets', () => {
  for (const subject of ALL_SUBJECTS) {
    const list = STARTER_EXERCISES.filter((e) => e.subjectCode === subject.code);
    assert.ok(
      list.length >= MIN_EXERCISES_PER_SUBJECT,
      `${subject.code} : ${list.length} exercice(s), ${MIN_EXERCISES_PER_SUBJECT} minimum`
    );
    for (const ex of list) {
      assert.equal(ex.ueId, subject.ueId, `${ex.id} : ueId incohérent avec la matière`);
    }
  }
});

test('tout exercice appartient à une matière existante et a un id unique', () => {
  const codes = new Set(ALL_SUBJECTS.map((s) => s.code));
  const ids = new Set<string>();
  const qIds = new Set<string>();
  for (const ex of STARTER_EXERCISES) {
    assert.ok(codes.has(ex.subjectCode), `${ex.id} : matière inconnue ${ex.subjectCode}`);
    assert.ok(!ids.has(ex.id), `id d’exercice en doublon : ${ex.id}`);
    ids.add(ex.id);
    for (const q of ex.questions) {
      assert.ok(!qIds.has(q.id), `id de question en doublon : ${q.id}`);
      qIds.add(q.id);
    }
  }
});

test('exercices complets : énoncé, 3 à 8 questions, correction développée, sans indice', () => {
  for (const ex of STARTER_EXERCISES) {
    assert.ok(ex.title.trim().length > 5, `${ex.id} : titre manquant`);
    assert.ok(ex.statement.trim().length >= 40, `${ex.id} : énoncé trop court`);
    assert.ok(
      ex.questions.length >= MIN_QUESTIONS && ex.questions.length <= MAX_QUESTIONS,
      `${ex.id} : ${ex.questions.length} questions (attendu ${MIN_QUESTIONS}–${MAX_QUESTIONS})`
    );
    assert.equal('hint' in ex, false, `${ex.id} : aucun indice autorisé`);

    for (const q of ex.questions) {
      assert.ok(q.id.startsWith(ex.id), `${q.id} : l’id doit commencer par ${ex.id}`);
      assert.ok(q.label.trim().length > 0, `${q.id} : label manquant`);
      assert.ok(q.prompt.trim().length >= 10, `${q.id} : énoncé de question trop court`);
      assert.ok(
        q.explanation.trim().length >= 120,
        `${q.id} : correction trop courte (${q.explanation.trim().length} caractères)`
      );
      assert.equal('hint' in q, false, `${q.id} : aucun indice autorisé`);

      if (q.answerType === 'choice') {
        assert.ok(q.choices && q.choices.length === 4, `${q.id} : exactement 4 choix`);
        const uniq = new Set(q.choices.map((c) => c.trim().toLowerCase()));
        assert.equal(uniq.size, 4, `${q.id} : choix en doublon`);
        assert.ok(
          q.expectedChoice && q.choices.includes(q.expectedChoice),
          `${q.id} : expectedChoice absent des choix`
        );
      } else if (q.answerType === 'number') {
        assert.equal(typeof q.expectedNumeric, 'number', `${q.id} : expectedNumeric requis`);
        assert.ok(Number.isFinite(q.expectedNumeric), `${q.id} : expectedNumeric non fini`);
      } else {
        assert.ok(q.acceptedTexts && q.acceptedTexts.length > 0, `${q.id} : acceptedTexts requis`);
      }
    }
  }
});

test('la bonne réponse des choix n’est pas toujours à la même place ni toujours la plus longue', () => {
  let total = 0;
  let longest = 0;
  const positions = [0, 0, 0, 0];
  for (const ex of STARTER_EXERCISES) {
    for (const q of ex.questions) {
      if (q.answerType !== 'choice' || !q.choices || !q.expectedChoice) continue;
      total += 1;
      positions[q.choices.indexOf(q.expectedChoice)] += 1;
      const maxLen = Math.max(...q.choices.map((c) => c.length));
      if (q.expectedChoice.length === maxLen) longest += 1;
    }
  }
  if (total < 8) return;
  for (const count of positions) {
    assert.ok(count / total < 0.6, `position de bonne réponse trop dominante : ${positions}`);
  }
  assert.ok(longest / total < 0.7, `bonne réponse la plus longue dans ${longest}/${total} choix`);
});
