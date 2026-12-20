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
- [x] Recalcul INDÉPENDANT des 264 réponses (2026-12-20), aucune réponse attendue fausse :
  - UE1 (96 q) : tolérance de st-gi343-2-q5 élargie (268 312,5 FCFA, arrondi au franc accepté)
  - UE2 (72 q) : rien à corriger
  - UE3 (96 q) : GI 333 (formulation d’IC), GI-GRT 312 (énoncé st-gi-grt-312-3 précisé)
  Méthode : résolution indépendante (scripts bun, Java compilé et exécuté) puis comparaison
- [x] `src/utils/starterCheck.ts` : notation par question + expressions de calcul
- [x] `src/utils/calc.ts` (+ calc.test.ts) : calculatrice sécurisée (zone de calcul sur le site)
- [x] `src/components/StarterExerciseView.tsx` + `ScratchCalculator.tsx` : exercice multi-questions, zone « Mon développement », calculatrice, correction étape par étape
- [x] `src/data/syllabus.test.ts` : quotas mis à jour (≥ 3 exercices/matière, ≥ 3 questions)
- [x] `lessonProgress` inchangé (compatible), test adapté
- [x] Build OK ; tests OK sauf `storage.test.ts` (périmé, import `shouldShowWelcome` inexistant, déjà cassé avant) ; `tsc` : seules erreurs pré-existantes (storage.test, txtImporter)
- [x] Push GitHub (branche wip puis fusion dans main)

## Pour reprendre avec un autre assistant
1. Lire ce fichier puis `git diff` / `git log`.
2. Lancer `bun install`, puis `bun test` et `bunx tsc --noEmit` pour voir ce qui reste à corriger.
3. Cocher ci-dessus au fur et à mesure.

## Points à trancher (non modifiés)
- Loi e-commerce — DÉCISION DE L’UTILISATEUR (2026-12-20) : on garde le support du cours (« loi 2010/012, art. 30, 7 jours ouvrables ») partout. Pour info, le texte officiel est la loi 2010/021 (art. 20, 15 jours à partir du lendemain de la réception) ; la 2010/012 porte sur la cybersécurité. Ne pas « corriger » sans nouvel accord.
- `src/utils/storage.test.ts` est périmé (importe `shouldShowWelcome`, formats de progression obsolètes) : cassé avant ce travail, hors périmètre.
