import { StarterExercise } from '../types/revision';

export const STARTERS_UE2: StarterExercise[] = [
  // ── GI 201 : Mathématiques Discrètes ───────────────────────────────────────
  {
    id: 'start-gi201-1',
    subjectCode: 'GI 201',
    ueId: 'ue32',
    title: 'Principe d’inclusion-exclusion sur deux ensembles',
    context: 'Cardinalité des ensembles finis (Chap. IV.2.1).',
    prompt:
      'Dans une promotion de 40 étudiants, 24 participent au club Java (A), 18 participent au club Réseaux (B) et 9 participent aux deux clubs à la fois (A ∩ B). Calculer à la main le nombre d’étudiants qui ne participent à aucun de ces deux clubs.',
    placeholder: 'Nombre d’étudiants',
    answerType: 'number',
    unit: 'étudiants',
    expectedNumeric: 7,
    numericTolerance: 0,
    explanation:
      '1. Formule d’inclusion-exclusion : Card(A ∪ B) = Card(A) + Card(B) − Card(A ∩ B).\n2. Card(A ∪ B) = 24 + 18 − 9 = 33 étudiants participent à au moins un club.\n3. Passage au complémentaire dans l’univers Ω de cardinal 40 : Card(Ω \\ (A ∪ B)) = 40 − 33 = 7.\nDonc 7 étudiants ne participent à aucun des deux clubs.',
  },
  {
    id: 'start-gi201-2',
    subjectCode: 'GI 201',
    ueId: 'ue32',
    title: 'Lemme de la poignée de main dans un graphe non orienté',
    context: 'Théorie des graphes : relation entre degrés et taille |A| (Chap. VII.2.3).',
    prompt:
      'Un graphe non orienté simple possède 6 sommets dont les degrés sont : 3, 3, 2, 2, 2 et 2. Calculer à la main la taille |A| (nombre d’arêtes) de ce graphe.',
    placeholder: 'Nombre d’arêtes',
    answerType: 'number',
    unit: 'arêtes',
    expectedNumeric: 7,
    numericTolerance: 0,
    explanation:
      '1. Somme des degrés : 3 + 3 + 2 + 2 + 2 + 2 = 14.\n2. D’après le lemme de la poignée de main dans un graphe non orienté : ∑ d(s) = 2 × |A|.\n3. Donc |A| = 14 / 2 = 7 arêtes.\nRemarque : le nombre de sommets de degré impair est 2 (les deux sommets de degré 3), ce qui est bien pair conformément au corollaire.',
  },

  // ── GI 202 : Méthodes Numériques ───────────────────────────────────────────
  {
    id: 'start-gi202-1',
    subjectCode: 'GI 202',
    ueId: 'ue32',
    title: 'Nombre minimal d’itérations par dichotomie',
    context: 'Résolution approchée de f(x) = 0 sur [a, b] (Chap. 4, méthode de dichotomie).',
    prompt:
      'On cherche une racine de f(x) = 0 sur l’intervalle [0, 4] (avec f(0)f(4) < 0) à la précision ε = 0,125 (soit 1/8) par la méthode de dichotomie. À l’aide de l’estimation n ≥ log₂((b − a) / ε), calculer à la main le nombre minimal entier d’itérations n.',
    placeholder: 'Entier n',
    answerType: 'number',
    unit: 'itérations',
    expectedNumeric: 5,
    numericTolerance: 0,
    explanation:
      '1. Longueur initiale de l’intervalle : b − a = 4 − 0 = 4.\n2. Rapport : (b − a) / ε = 4 / 0,125 = 4 × 8 = 32.\n3. Comme 32 = 2⁵, on a log₂(32) = 5.\n4. Vérification : après 5 divisions par 2, l’amplitude vaut 4 / 2⁵ = 4 / 32 = 0,125 ≤ ε. Il faut donc au minimum n = 5 itérations.',
  },
  {
    id: 'start-gi202-2',
    subjectCode: 'GI 202',
    ueId: 'ue32',
    title: 'Intégration numérique par la méthode des trapèzes composite',
    context: 'Formules de Newton-Cotes (Chap. 2, formule composite des trapèzes).',
    prompt:
      'Approcher à la main l’intégrale I = ∫₀² x² dx par la méthode des trapèzes composite avec n = 2 sous-intervalles équidistants (x₀ = 0, x₁ = 1, x₂ = 2). Quelle valeur numérique obtient-on ?',
    placeholder: 'Valeur approchée de I',
    answerType: 'number',
    expectedNumeric: 3,
    numericTolerance: 0.01,
    explanation:
      '1. Pas de subdivision : h = (b − a) / n = (2 − 0) / 2 = 1.\n2. Évaluations de f(x) = x² aux nœuds : f(0) = 0, f(1) = 1, f(2) = 4.\n3. Formule composite des trapèzes : I ≈ (h / 2) × [f(x₀) + f(x₂) + 2 f(x₁)].\n4. Application numérique : I ≈ (1 / 2) × [0 + 4 + 2 × 1] = 6 / 2 = 3.\n(À titre de comparaison, la valeur exacte vaut 8/3 ≈ 2,667.)',
  },

  // ── GI 322B : Recherche Opérationnelle ─────────────────────────────────────
  {
    id: 'start-gi322b-1',
    subjectCode: 'GI 322B',
    ueId: 'ue32',
    title: 'Résolution manuelle d’un programme linéaire à deux variables',
    context: 'Méthode graphique / évaluation des sommets du polyèdre réalisable.',
    prompt:
      'On veut maximiser Z = 3x + 2y sous les contraintes :\n• 2x + y ≤ 8\n• x + y ≤ 5\n• x ≥ 0, y ≥ 0\nCalculer à la main la valeur optimale maximale Z* sur le domaine réalisable.',
    placeholder: 'Valeur optimale Z*',
    answerType: 'number',
    expectedNumeric: 13,
    numericTolerance: 0,
    explanation:
      '1. Détermination des sommets du domaine réalisable :\n   – O(0, 0) : Z = 0.\n   – A(4, 0) (intersection de 2x + y = 8 avec y = 0, vérifie 4 + 0 ≤ 5) : Z = 3(4) + 2(0) = 12.\n   – B(0, 5) (intersection de x + y = 5 avec x = 0, vérifie 0 + 5 ≤ 8) : Z = 3(0) + 2(5) = 10.\n   – C : intersection de 2x + y = 8 et x + y = 5. Par soustraction, x = 3 puis y = 2.\n2. Évaluation en C(3, 2) : Z = 3(3) + 2(2) = 9 + 4 = 13.\n3. La valeur maximale est donc Z* = 13, atteinte en (x*, y*) = (3, 2).',
  },
  {
    id: 'start-gi322b-2',
    subjectCode: 'GI 322B',
    ueId: 'ue32',
    title: 'Durée minimale d’un projet (chemin critique)',
    context: 'Ordonnancement de tâches (graphe des dépendances et dates au plus tôt).',
    prompt:
      'Un projet informatique comporte 4 tâches :\n• A : durée 3 jours (aucun prédécesseur)\n• B : durée 4 jours (prédécesseur : A)\n• C : durée 6 jours (prédécesseur : A)\n• D : durée 2 jours (prédécesseurs : B et C)\nCalculer à la main la durée minimale totale du projet en jours.',
    placeholder: 'Durée en jours',
    answerType: 'number',
    unit: 'jours',
    expectedNumeric: 11,
    numericTolerance: 0,
    explanation:
      '1. Tâche A : début au plus tôt = 0, fin au plus tôt = 0 + 3 = 3.\n2. Tâche B : début = 3, fin = 3 + 4 = 7.\n3. Tâche C : début = 3, fin = 3 + 6 = 9.\n4. Tâche D (attend B et C) : début = max(7, 9) = 9, fin = 9 + 2 = 11.\nLe chemin critique est A → C → D et la durée minimale du projet est de 11 jours.',
  },
];
