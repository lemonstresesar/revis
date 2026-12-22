import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  ALL_SUBJECTS,
  ARCHIVE_DOCUMENTS,
  INITIAL_FLASHCARDS,
  QRO_QUESTIONS,
  QUIZ_QUESTIONS,
  STARTER_EXERCISES,
  UES,
} from './quizzesAndCards';

const EXPECTED_SUBJECT_CODES = [
  'GI 321',
  'GI 322A',
  'GI 323',
  'GI 343',
  'GI 201',
  'GI 202',
  'GI 322B',
  'GI 312',
  'GI-GRT 312',
  'GI 315',
  'GI 333',
  'GI 332',
];

test('structure des UEs et des 12 matières DUT 2 GI', () => {
  assert.equal(UES.length, 3);
  assert.deepEqual(
    UES.map((u) => u.subjectCodes.length),
    [4, 3, 5]
  );
  assert.equal(ALL_SUBJECTS.length, 12);
  assert.deepEqual(
    ALL_SUBJECTS.map((s) => s.code),
    EXPECTED_SUBJECT_CODES
  );
});

test('cours uniquement : aucune section de type exercice/TD/TP dans les matières', () => {
  for (const subject of ALL_SUBJECTS) {
    assert.ok(subject.sections.length > 0, `${subject.code} doit avoir au moins une section de cours`);
    for (const sec of subject.sections) {
      assert.equal(
        sec.kind,
        'cours',
        `${subject.code} / ${sec.id} doit être strictement de type 'cours'`
      );
    }
  }
});

test('quotas par matière : 10–20 QCM, exactement 10 QRO, au moins 3 exercices de démarrage complets', () => {
  for (const code of EXPECTED_SUBJECT_CODES) {
    const qcms = QUIZ_QUESTIONS.filter((q) => q.subjectCode === code);
    assert.ok(
      qcms.length >= 10 && qcms.length <= 20,
      `${code} a ${qcms.length} QCM (attendu entre 10 et 20)`
    );

    const qros = QRO_QUESTIONS.filter((q) => q.subjectCode === code);
    assert.equal(qros.length, 10, `${code} doit avoir exactement 10 QRO`);

    // Le détail (nombre de questions, choix, corrections) est contrôlé dans starters.test.ts
    const starters = STARTER_EXERCISES.filter((s) => s.subjectCode === code);
    assert.ok(starters.length >= 3, `${code} doit avoir au moins 3 exercices de démarrage`);
    for (const starter of starters) {
      assert.ok(
        starter.questions.length >= 3,
        `${starter.id} doit être un exercice complet (au moins 3 questions)`
      );
    }
  }
});

test('unicité des identifiants et des 4 options de chaque QCM', () => {
  const qcmIds = new Set<string>();
  for (const q of QUIZ_QUESTIONS) {
    assert.ok(!qcmIds.has(q.id), `ID QCM en doublon: ${q.id}`);
    qcmIds.add(q.id);
    assert.equal(q.options.length, 4, `QCM ${q.id} doit avoir 4 options`);
    const uniqueOpts = new Set(q.options.map((o) => o.trim().toLowerCase()));
    assert.equal(uniqueOpts.size, 4, `QCM ${q.id} contient des options en doublon`);
    assert.ok(q.correctIndex >= 0 && q.correctIndex <= 3, `QCM ${q.id} correctIndex invalide`);
    assert.ok(q.explanation.trim().length >= 20, `QCM ${q.id} explication trop courte`);
  }

  const qroIds = new Set<string>();
  for (const q of QRO_QUESTIONS) {
    assert.ok(!qroIds.has(q.id), `ID QRO en doublon: ${q.id}`);
    qroIds.add(q.id);
    assert.ok(q.keyConcepts.length >= 2, `QRO ${q.id} doit avoir au moins 2 concepts clés`);
    assert.ok(q.modelAnswer.trim().length >= 20, `QRO ${q.id} modèle de réponse trop court`);
  }

  const starterIds = new Set<string>();
  for (const s of STARTER_EXERCISES) {
    assert.ok(!starterIds.has(s.id), `ID starter en doublon: ${s.id}`);
    starterIds.add(s.id);
  }

  assert.ok(INITIAL_FLASHCARDS.length >= 20, 'Au moins 20 flashcards attendues');
});

test('aucune mention de Python dans tout le dossier src/data/', () => {
  const dataDir = path.resolve(process.cwd(), 'src/data');
  const files = fs.readdirSync(dataDir).filter((f) => f.endsWith('.ts') && !f.endsWith('.test.ts'));
  for (const file of files) {
    const content = fs.readFileSync(path.join(dataDir, file), 'utf-8');
    assert.ok(
      !/python/i.test(content),
      `Le fichier src/data/${file} ne doit contenir aucune référence à Python`
    );
  }
});

test('tous les PDF liés dans les archives existent sous public/assets/aistudio/', () => {
  assert.equal(ARCHIVE_DOCUMENTS.length, 29, 'Les 29 entrées de supports doivent être référencées');
  const linkedDocs = ARCHIVE_DOCUMENTS.filter((doc) => Boolean(doc.pdfUrl));
  assert.equal(linkedDocs.length, 28, 'Les 28 PDF présents doivent tous avoir un lien valide');
  for (const doc of linkedDocs) {
    const url = doc.pdfUrl as string;
    assert.ok(url.startsWith('/assets/aistudio/'), `URL invalide pour ${doc.id}: ${url}`);
    const relativePath = path.join('public', url.replace(/^\//, ''));
    assert.ok(
      fs.existsSync(path.resolve(process.cwd(), relativePath)),
      `Fichier PDF introuvable: ${relativePath}`
    );
  }
});
