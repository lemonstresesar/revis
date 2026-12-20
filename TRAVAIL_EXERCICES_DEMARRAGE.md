# Suivi — refonte des exercices de démarrage

Objectif demandé : les exercices de démarrage doivent être **complets (plusieurs questions)**, **plusieurs par matière (plus de 2)**, et **faits + corrigés sur le site** (calculs et développement détaillés).

## Nouveau modèle (src/types/revision.ts)
- `StarterExercise` : énoncé commun (`statement`), bloc `context` optionnel, `questions: StarterQuestion[]`, `takeaway`.
- `StarterQuestion` : `answerType` number | text | choice, correction développée `explanation`.
- `StarterAttemptRecord` : `answers`, `results`, `work` (développement de l’étudiant), `score`, `total`, `isCorrect`.
- Exercice réussi si score ≥ 70 % (`STARTER_PASS_RATIO`).

## État d’avancement
- [x] Types (`src/types/revision.ts`)
- [x] Données UE1 `src/data/starters_ue1.ts` (GI 321, GI 322A, GI 323, GI 343)
- [x] Données UE2 `src/data/starters_ue2.ts` (GI 201, GI 202, GI 322B)
- [x] Données UE3 `src/data/starters_ue3.ts` (GI 312, GI-GRT 312, GI 315, GI 333)
- [x] Test de structure `src/data/starters.test.ts` (44 exercices, 264 questions : 4 exercices × 6 questions par matière)
- [ ] Recalcul INDÉPENDANT des réponses (numériques et choix) par UE :
  - [x] GI 333 (24 questions) : toutes justes (relecture 2026-12-20), 1 formulation d’IC corrigée
  - [ ] UE1 : GI 321, GI 322A, GI 323, GI 343 (96 questions → 4×24)
  - [ ] UE2 : GI 201, GI 202, GI 322B (72 questions)
  - [ ] UE3 : GI 312, GI-GRT 312, GI 315 (72 questions)
  Méthode : résoudre chaque question soi-même (script bun) AVANT de lire expectedNumeric/explanation, puis comparer ; corriger dans src/data/starters_ue*.ts
- [x] `src/utils/starterCheck.ts` : notation par question + expressions de calcul
- [x] `src/utils/calc.ts` (+ calc.test.ts) : calculatrice sécurisée (zone de calcul sur le site)
- [x] `src/components/StarterExerciseView.tsx` + `ScratchCalculator.tsx` : exercice multi-questions, zone « Mon développement », calculatrice, correction étape par étape
- [x] `src/data/syllabus.test.ts` : quotas mis à jour (≥ 3 exercices/matière, ≥ 3 questions)
- [x] `lessonProgress` inchangé (compatible), test adapté
- [x] Build OK ; tests OK sauf `storage.test.ts` (périmé, import `shouldShowWelcome` inexistant, déjà cassé avant) ; `tsc` : seules erreurs pré-existantes (storage.test, txtImporter)
- [ ] Push GitHub

## Pour reprendre avec un autre assistant
1. Lire ce fichier puis `git diff` / `git log`.
2. Lancer `bun install`, puis `bun test` et `bunx tsc --noEmit` pour voir ce qui reste à corriger.
3. Cocher ci-dessus au fur et à mesure.
