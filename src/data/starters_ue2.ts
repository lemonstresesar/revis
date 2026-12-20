import { StarterExercise } from '../types/revision';

export const STARTERS_UE2: StarterExercise[] = [
  // ══════════════════════════════════════════════════════════════════════════
  // GI 201 : Mathématiques Discrètes
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'st-gi201-1',
    subjectCode: 'GI 201',
    ueId: 'ue32',
    title: 'Inscriptions aux ateliers : inclusion-exclusion à trois ensembles',
    topic: 'Chap. IV — Cardinalité, principe d’inclusion-exclusion, arrangements et combinaisons',
    statement:
      'Dans une promotion de 60 étudiants de DUT 2 GI, on relève les inscriptions à trois ateliers : Java (J), Réseaux (R) et SQL (S). Un étudiant peut suivre 0, 1, 2 ou 3 ateliers. Les effectifs relevés sont donnés ci-dessous.',
    context:
      'Card(Ω) = 60\nCard(J) = 35   Card(R) = 28   Card(S) = 22\nCard(J ∩ R) = 12   Card(J ∩ S) = 10   Card(R ∩ S) = 9\nCard(J ∩ R ∩ S) = 5',
    questions: [
      {
        id: 'st-gi201-1-q1',
        label: 'a)',
        prompt:
          'Calculer Card(J ∪ R ∪ S), c’est-à-dire le nombre d’étudiants inscrits à au moins un atelier.',
        placeholder: 'Nombre d’étudiants',
        answerType: 'number',
        unit: 'étudiants',
        expectedNumeric: 59,
        numericTolerance: 0,
        explanation:
          '1. Formule d’inclusion-exclusion à trois ensembles :\nCard(J ∪ R ∪ S) = Card(J) + Card(R) + Card(S) − Card(J ∩ R) − Card(J ∩ S) − Card(R ∩ S) + Card(J ∩ R ∩ S).\n2. Somme des trois effectifs : 35 + 28 + 22 = 85.\n3. Somme des trois intersections deux à deux : 12 + 10 + 9 = 31, donc 85 − 31 = 54.\n4. On rajoute l’intersection triple (comptée trois fois puis retirée trois fois) : 54 + 5 = 59.\nRésultat : 59 étudiants suivent au moins un atelier.\nPiège classique : oublier le « + Card(J ∩ R ∩ S) » final, qui donnerait 54.',
      },
      {
        id: 'st-gi201-1-q2',
        label: 'b)',
        prompt: 'En déduire le nombre d’étudiants qui ne suivent aucun des trois ateliers.',
        placeholder: 'Nombre d’étudiants',
        answerType: 'number',
        unit: 'étudiants',
        expectedNumeric: 1,
        numericTolerance: 0,
        explanation:
          '1. Les étudiants sans atelier forment le complémentaire de J ∪ R ∪ S dans Ω.\n2. Card(Ω \\ (J ∪ R ∪ S)) = Card(Ω) − Card(J ∪ R ∪ S).\n3. Application numérique avec la valeur de la question a) : 60 − 59 = 1.\nRésultat : 1 seul étudiant ne suit aucun atelier.',
      },
      {
        id: 'st-gi201-1-q3',
        label: 'c)',
        prompt:
          'Combien d’étudiants suivent exactement un seul atelier (J seul, R seul ou S seul) ?',
        placeholder: 'Nombre d’étudiants',
        answerType: 'number',
        unit: 'étudiants',
        expectedNumeric: 38,
        numericTolerance: 0,
        explanation:
          '1. J seul = Card(J) − Card(J ∩ R) − Card(J ∩ S) + Card(J ∩ R ∩ S) (on retire ceux de R et S, mais ceux de J ∩ R ∩ S ont été retirés deux fois, d’où le « + »).\n   J seul = 35 − 12 − 10 + 5 = 18.\n2. R seul = 28 − 12 − 9 + 5 = 12.\n3. S seul = 22 − 10 − 9 + 5 = 8.\n4. Total : 18 + 12 + 8 = 38.\nRésultat : 38 étudiants suivent exactement un atelier.',
      },
      {
        id: 'st-gi201-1-q4',
        label: 'd)',
        prompt: 'Combien d’étudiants suivent exactement deux ateliers (ni plus, ni moins) ?',
        placeholder: 'Nombre d’étudiants',
        answerType: 'number',
        unit: 'étudiants',
        expectedNumeric: 16,
        numericTolerance: 0,
        explanation:
          '1. « Exactement J et R » = Card(J ∩ R) − Card(J ∩ R ∩ S) = 12 − 5 = 7.\n2. « Exactement J et S » = 10 − 5 = 5.\n3. « Exactement R et S » = 9 − 5 = 4.\n4. Total : 7 + 5 + 4 = 16.\nContrôle de cohérence sur toute la promotion : 1 (aucun) + 38 (un seul) + 16 (deux) + 5 (trois) = 60 = Card(Ω). ✓',
      },
      {
        id: 'st-gi201-1-q5',
        label: 'e)',
        prompt:
          'Parmi les 12 étudiants inscrits à la fois à Java et à Réseaux, on désigne un bureau ordonné : un président, un secrétaire et un trésorier, trois personnes distinctes. Combien de bureaux différents peut-on former ?',
        placeholder: 'Nombre de bureaux',
        answerType: 'number',
        expectedNumeric: 1320,
        numericTolerance: 0,
        explanation:
          '1. L’ordre compte (les rôles sont distincts) et les trois personnes sont distinctes : c’est un arrangement sans répétition A₁₂³.\n2. Formule : A_n^p = n! / (n − p)! = n(n − 1)…(n − p + 1).\n3. A₁₂³ = 12 × 11 × 10 = 1 320.\nRésultat : 1 320 bureaux possibles.',
      },
      {
        id: 'st-gi201-1-q6',
        label: 'f)',
        prompt:
          'Même groupe de 12 étudiants, mais on forme maintenant simplement une délégation de 3 personnes, sans rôles distincts. Combien de délégations peut-on former ?',
        placeholder: 'Nombre de délégations',
        answerType: 'number',
        expectedNumeric: 220,
        numericTolerance: 0,
        explanation:
          '1. L’ordre ne compte plus et il n’y a pas de répétition : combinaison C₁₂³.\n2. Formule : C_n^p = n! / (p! (n − p)!) = A_n^p / p!.\n3. C₁₂³ = A₁₂³ / 3! = 1 320 / 6 = 220.\nRésultat : 220 délégations. On retrouve le lien « chaque délégation correspond à 3! = 6 bureaux ordonnés ».',
      },
    ],
    takeaway:
      'Trois ensembles : somme des singletons − somme des paires + triple. Pour « exactement k », on retire les intersections d’ordre supérieur. Ordre important → arrangement ; ordre sans importance → combinaison.',
  },
  {
    id: 'st-gi201-2',
    subjectCode: 'GI 201',
    ueId: 'ue32',
    title: 'Mots de passe, applications et principe des tiroirs',
    topic: 'Chap. III et IV — Applications, dénombrement, tiroirs généralisés',
    statement:
      'Un laboratoire génère des codes à partir de l’alphabet A = {a, b, c, d, e} (5 lettres). On note E un ensemble de 3 utilisateurs et F = A l’ensemble des 5 lettres : un « profil » associe une lettre à chaque utilisateur.',
    questions: [
      {
        id: 'st-gi201-2-q1',
        label: 'a)',
        prompt:
          'Combien de mots de longueur 4 peut-on écrire avec les lettres de A, répétitions autorisées ?',
        placeholder: 'Nombre de mots',
        answerType: 'number',
        expectedNumeric: 625,
        numericTolerance: 0,
        explanation:
          '1. Chaque position (4 au total) peut recevoir n’importe laquelle des 5 lettres, indépendamment des autres : arrangement avec répétition.\n2. Formule : n^p = 5⁴.\n3. 5⁴ = 5 × 5 × 5 × 5 = 625.\nRésultat : 625 mots.',
      },
      {
        id: 'st-gi201-2-q2',
        label: 'b)',
        prompt:
          'Combien de mots de longueur 4 ont leurs 4 lettres deux à deux distinctes ?',
        placeholder: 'Nombre de mots',
        answerType: 'number',
        expectedNumeric: 120,
        numericTolerance: 0,
        explanation:
          '1. Sans répétition et avec ordre : arrangement A₅⁴ = 5! / (5 − 4)!.\n2. Choix lettre par lettre : 5 possibilités pour la 1re position, 4 pour la 2e, 3 pour la 3e, 2 pour la 4e.\n3. 5 × 4 × 3 × 2 = 120 (et 5!/1! = 120).\nRésultat : 120 mots.',
      },
      {
        id: 'st-gi201-2-q3',
        label: 'c)',
        prompt:
          'Combien de profils f : E → F injectifs existe-t-il (deux utilisateurs distincts n’ont jamais la même lettre) ?',
        placeholder: 'Nombre d’injections',
        answerType: 'number',
        expectedNumeric: 60,
        numericTolerance: 0,
        explanation:
          '1. Une injection de E (3 éléments) vers F (5 éléments) est un arrangement sans répétition A₅³.\n2. A₅³ = 5 × 4 × 3 = 60 (le 1er utilisateur a 5 choix, le 2e 4, le 3e 3).\n3. Pour comparaison, le nombre total d’applications E → F vaut Card(F^E) = 5³ = 125 : les injections en sont donc une partie.\nRésultat : 60 injections.',
      },
      {
        id: 'st-gi201-2-q4',
        label: 'd)',
        prompt:
          'Combien de sous-ensembles à exactement 2 lettres l’alphabet A possède-t-il ?',
        placeholder: 'Nombre de parties',
        answerType: 'number',
        expectedNumeric: 10,
        numericTolerance: 0,
        explanation:
          '1. Choisir 2 lettres parmi 5 sans ordre ni répétition : combinaison C₅².\n2. C₅² = 5! / (2! × 3!) = (5 × 4) / 2 = 10.\n3. Vérification par Pascal : C₅² = C₄¹ + C₄² = 4 + 6 = 10.\nRésultat : 10 parties à 2 éléments (sur un total de |P(A)| = 2⁵ = 32 parties).',
      },
      {
        id: 'st-gi201-2-q5',
        label: 'e)',
        prompt:
          'Dans un amphi de 50 étudiants, chacun est né dans un des 12 mois de l’année. Quel est le plus grand entier k + 1 tel qu’on soit certain qu’au moins k + 1 étudiants sont nés le même mois ?',
        placeholder: 'Entier',
        answerType: 'number',
        expectedNumeric: 5,
        numericTolerance: 0,
        explanation:
          '1. Principe des tiroirs généralisé : si Card(E) > k · Card(F), alors une valeur de f : E → F est prise au moins k + 1 fois.\n2. Ici Card(E) = 50 (étudiants), Card(F) = 12 (mois).\n3. On cherche le plus grand k tel que 50 > 12k : 12 × 4 = 48 < 50 mais 12 × 5 = 60 > 50, donc k = 4.\n4. Conclusion : au moins k + 1 = 5 étudiants sont nés le même mois (équivalent à ⌈50 / 12⌉ = ⌈4,17⌉ = 5).\nRésultat : 5.',
      },
      {
        id: 'st-gi201-2-q6',
        label: 'f)',
        prompt:
          'Une boutique propose 3 parfums de glace. On compose un cornet de 4 boules : l’ordre ne compte pas et on peut prendre plusieurs fois le même parfum. Combien de cornets différents ?',
        placeholder: 'Nombre de cornets',
        answerType: 'number',
        expectedNumeric: 15,
        numericTolerance: 0,
        explanation:
          '1. Ordre sans importance et répétitions autorisées : combinaison avec répétition K_n^p = C_{n+p−1}^p, avec n = 3 parfums et p = 4 boules.\n2. K₃⁴ = C₆⁴ = 6! / (4! × 2!) = (6 × 5) / 2 = 15.\nRésultat : 15 cornets.\nPiège classique : utiliser 3⁴ = 81, qui compte des suites ordonnées.',
      },
    ],
    takeaway:
      'Se poser deux questions : l’ordre compte-t-il ? les répétitions sont-elles permises ? Cela fixe la formule (n^p, A_n^p, C_n^p ou C_{n+p−1}^p). Tiroirs : si Card(E) > k·Card(F), une valeur est prise au moins k + 1 fois.',
  },
  {
    id: 'st-gi201-3',
    subjectCode: 'GI 201',
    ueId: 'ue32',
    title: 'Congruence modulo 4 et ordre de divisibilité',
    topic: 'Chap. V et VI — Relations d’équivalence, relations d’ordre, diagramme de Hasse',
    statement:
      'Partie 1. Sur ℤ, on définit x R y ⇔ (x − y) est divisible par 4 (congruence modulo 4).\nPartie 2. Sur D = {1, 2, 3, 4, 6, 12}, on considère la relation de divisibilité : x | y signifie « x divise y ».',
    questions: [
      {
        id: 'st-gi201-3-q1',
        label: 'a)',
        prompt: 'Combien de classes d’équivalence distinctes la relation R possède-t-elle sur ℤ ?',
        placeholder: 'Nombre de classes',
        answerType: 'number',
        expectedNumeric: 4,
        numericTolerance: 0,
        explanation:
          '1. R est réflexive (x − x = 0 est divisible par 4), symétrique (si 4 | x − y alors 4 | y − x) et transitive (4 | x − y et 4 | y − z ⇒ 4 | x − z) : c’est une relation d’équivalence.\n2. Deux entiers sont en relation si et seulement si ils ont le même reste dans la division euclidienne par 4.\n3. Les restes possibles sont 0, 1, 2 et 3 : il y a donc 4 classes, et ℤ/4ℤ = {[0], [1], [2], [3]}.\nRésultat : 4 classes.',
      },
      {
        id: 'st-gi201-3-q2',
        label: 'b)',
        prompt:
          'Quel est le seul entier r ∈ {0, 1, 2, 3} appartenant à la classe d’équivalence de 10 ?',
        placeholder: 'Entier r',
        answerType: 'number',
        expectedNumeric: 2,
        numericTolerance: 0,
        explanation:
          '1. La classe de 10 est l’ensemble {y ∈ ℤ | 10 − y divisible par 4}.\n2. Division euclidienne : 10 = 4 × 2 + 2, donc le reste vaut 2.\n3. Vérification : 10 − 2 = 8 = 4 × 2 est divisible par 4, donc 10 R 2.\n4. La classe est [10] = [2] = {…, −6, −2, 2, 6, 10, 14, …}.\nRésultat : r = 2.',
      },
      {
        id: 'st-gi201-3-q3',
        label: 'c)',
        prompt:
          'Dans (D, |), combien de couples (x, y) ∈ D × D vérifient x | y (les couples (x, x) sont comptés) ?',
        placeholder: 'Nombre de couples',
        answerType: 'number',
        expectedNumeric: 18,
        numericTolerance: 0,
        explanation:
          '1. On compte, pour chaque x, les éléments y de D multiples de x :\n   – x = 1 : 1, 2, 3, 4, 6, 12 → 6 couples.\n   – x = 2 : 2, 4, 6, 12 → 4 couples.\n   – x = 3 : 3, 6, 12 → 3 couples.\n   – x = 4 : 4, 12 → 2 couples.\n   – x = 6 : 6, 12 → 2 couples.\n   – x = 12 : 12 → 1 couple.\n2. Total : 6 + 4 + 3 + 2 + 2 + 1 = 18.\nRésultat : la relation contient 18 couples (matrice booléenne comportant 18 valeurs 1).',
      },
      {
        id: 'st-gi201-3-q4',
        label: 'd)',
        prompt:
          'Combien d’arêtes comporte le diagramme de Hasse de (D, |) (couples x | y avec x ≠ y sans élément intermédiaire) ?',
        placeholder: 'Nombre d’arêtes',
        answerType: 'number',
        expectedNumeric: 7,
        numericTolerance: 0,
        explanation:
          '1. Le diagramme de Hasse supprime les boucles (réflexivité) et les arcs déduits par transitivité : il ne garde que les relations de couverture (x | y, x ≠ y, sans z intermédiaire).\n2. Couples stricts : 18 − 6 boucles = 12 couples.\n3. On retire ceux obtenus par transitivité : (1,4) via 2, (1,6) via 2 ou 3, (1,12) via 2, (2,12) via 4 ou 6, (3,12) via 6.\n   → on retire (1,4), (1,6), (1,12), (2,12), (3,12), soit 5 couples ; 12 − 5 = 7.\n4. Arêtes restantes : 1–2, 1–3, 2–4, 2–6, 3–6, 4–12, 6–12.\nRésultat : 7 arêtes.',
      },
      {
        id: 'st-gi201-3-q5',
        label: 'e)',
        prompt:
          'Pour la divisibilité sur D, quelle est la borne inférieure inf{4, 6} (le plus grand minorant) ?',
        placeholder: 'Élément de D',
        answerType: 'number',
        expectedNumeric: 2,
        numericTolerance: 0,
        explanation:
          '1. Un minorant de {4, 6} est un élément de D qui divise à la fois 4 et 6.\n2. Diviseurs communs dans D : 1 et 2.\n3. Le plus grand minorant, au sens de l’ordre de divisibilité, est l’élément que tous les autres minorants divisent : 1 | 2, donc inf{4, 6} = 2 (c’est le pgcd).\nRésultat : 2.',
      },
      {
        id: 'st-gi201-3-q6',
        label: 'f)',
        prompt: 'Quelle affirmation décrit correctement l’ordre (D, |) ?',
        answerType: 'choice',
        choices: [
          'C’est un ordre total, car tous les éléments de D sont comparables entre eux.',
          'Ce n’est pas un ordre, car la divisibilité n’est pas antisymétrique sur D.',
          'C’est un ordre partiel : par exemple 2 et 3 ne sont pas comparables.',
          'Ce n’est pas un ordre, car la divisibilité n’est pas réflexive sur D.',
        ],
        expectedChoice: 'C’est un ordre partiel : par exemple 2 et 3 ne sont pas comparables.',
        explanation:
          '1. Réflexive : tout x divise x. Antisymétrique : x | y et y | x avec x, y > 0 entraîne x = y. Transitive : x | y et y | z ⇒ x | z. C’est donc bien une relation d’ordre.\n2. Total ? Il faudrait que deux éléments quelconques soient toujours comparables. Or 2 ∤ 3 et 3 ∤ 2 : 2 et 3 sont incomparables.\n3. Conclusion : l’ordre est partiel, ce qui se voit sur le diagramme de Hasse (deux branches 2–4 et 3 qui ne se rejoignent qu’en 6 et 12).',
      },
    ],
    takeaway:
      'Équivalence = réflexive + symétrique + transitive (classes = partition, ℤ/nℤ a n classes). Ordre = réflexive + antisymétrique + transitive ; Hasse = on enlève boucles et arcs transitifs ; l’ordre est partiel dès que deux éléments sont incomparables.',
  },
  {
    id: 'st-gi201-4',
    subjectCode: 'GI 201',
    ueId: 'ue32',
    title: 'Étude complète d’un graphe non orienté à 7 sommets',
    topic: 'Chap. VII — Degrés, poignée de main, Euler, coloriage, arbre couvrant',
    statement:
      'Un réseau local est modélisé par un graphe simple non orienté G de sommets A, B, C, D, E, F, G. On donne la liste des voisins de chaque sommet.',
    context:
      'A : B, C, D\nB : A, C\nC : A, B, D\nD : A, C, E\nE : D, F, G\nF : E, G\nG : E, F',
    questions: [
      {
        id: 'st-gi201-4-q1',
        label: 'a)',
        prompt:
          'À l’aide du lemme de la poignée de main, déterminer la taille |A| de G (nombre d’arêtes).',
        placeholder: 'Nombre d’arêtes',
        answerType: 'number',
        unit: 'arêtes',
        expectedNumeric: 9,
        numericTolerance: 0,
        explanation:
          '1. Degrés lus dans les listes de voisins : d(A) = 3, d(B) = 2, d(C) = 3, d(D) = 3, d(E) = 3, d(F) = 2, d(G) = 2.\n2. Somme des degrés : 3 + 2 + 3 + 3 + 3 + 2 + 2 = 18.\n3. Lemme de la poignée de main : ∑ d(s) = 2|A|, donc |A| = 18 / 2 = 9.\nRésultat : |A| = 9 arêtes (AB, AC, AD, BC, CD, DE, EF, EG, FG).',
      },
      {
        id: 'st-gi201-4-q2',
        label: 'b)',
        prompt: 'Combien de sommets de G ont un degré impair ?',
        placeholder: 'Nombre de sommets',
        answerType: 'number',
        expectedNumeric: 4,
        numericTolerance: 0,
        explanation:
          '1. Degrés : A = 3, B = 2, C = 3, D = 3, E = 3, F = 2, G = 2.\n2. Les degrés impairs sont ceux de A, C, D et E : 4 sommets.\n3. Contrôle : le nombre de sommets de degré impair est toujours pair (corollaire de la poignée de main) ; 4 est bien pair. ✓\nRésultat : 4 sommets de degré impair.',
      },
      {
        id: 'st-gi201-4-q3',
        label: 'c)',
        prompt:
          'G est connexe. Que peut-on dire de l’existence d’un cycle ou d’une chaîne eulérienne ?',
        answerType: 'choice',
        choices: [
          'G admet un cycle eulérien, car il est connexe.',
          'G n’admet ni cycle eulérien ni chaîne eulérienne.',
          'G admet une chaîne eulérienne qui n’est pas un cycle.',
          'G admet à la fois un cycle eulérien et une chaîne eulérienne ouverte.',
        ],
        expectedChoice: 'G n’admet ni cycle eulérien ni chaîne eulérienne.',
        explanation:
          '1. Caractérisation d’Euler pour un graphe non orienté connexe : cycle eulérien ⇔ tous les degrés sont pairs ; chaîne eulérienne (non fermée) ⇔ exactement 2 sommets de degré impair.\n2. Ici G a 4 sommets de degré impair (A, C, D, E) : ni 0, ni 2.\n3. Conclusion : il n’existe ni cycle ni chaîne eulérienne ; on ne peut pas parcourir chaque arête une et une seule fois.',
      },
      {
        id: 'st-gi201-4-q4',
        label: 'd)',
        prompt: 'Quel est le nombre chromatique χ(G) ?',
        placeholder: 'Entier',
        answerType: 'number',
        expectedNumeric: 3,
        numericTolerance: 0,
        explanation:
          '1. Minorant : A, B, C sont deux à deux adjacents (AB, AC, BC) : ils forment un triangle K₃, donc χ(G) ≥ 3.\n2. Majorant par Welsh-Powell : Δ(G) = 3, donc χ(G) ≤ Δ + 1 = 4.\n3. Recherche d’un 3-coloriage : A = 1, B = 2, C = 3, D (voisin de A et C) = 2, E (voisin de D) = 1, F (voisin de E) = 2, G (voisin de E et F) = 3. Aucune arête ne relie deux sommets de même couleur : le coloriage est valide.\n4. Donc 3 ≤ χ(G) ≤ 3.\nRésultat : χ(G) = 3.',
      },
      {
        id: 'st-gi201-4-q5',
        label: 'e)',
        prompt:
          'Soit M la matrice d’adjacence de G. Quelle est la valeur du coefficient M²[A][C], c’est-à-dire le nombre de chemins de longueur 2 entre A et C ?',
        placeholder: 'Nombre de chemins',
        answerType: 'number',
        expectedNumeric: 2,
        numericTolerance: 0,
        explanation:
          '1. M²[i][j] = ∑ₖ M[i][k] × M[k][j] compte les sommets intermédiaires k adjacents à la fois à i et à j.\n2. Voisins de A : B, C, D. Voisins de C : A, B, D. Sommets communs : B et D.\n3. Les deux chemins de longueur 2 sont A–B–C et A–D–C, donc M²[A][C] = 2.\nRésultat : 2.',
      },
      {
        id: 'st-gi201-4-q6',
        label: 'f)',
        prompt:
          'Combien d’arêtes faut-il supprimer au minimum de G pour obtenir un arbre couvrant ?',
        placeholder: 'Nombre d’arêtes à supprimer',
        answerType: 'number',
        expectedNumeric: 3,
        numericTolerance: 0,
        explanation:
          '1. Un arbre couvrant d’un graphe connexe d’ordre |S| est connexe, sans cycle, et possède exactement |S| − 1 arêtes.\n2. Ici |S| = 7, donc l’arbre couvrant possède 7 − 1 = 6 arêtes.\n3. G possède 9 arêtes (question a) : il faut en supprimer 9 − 6 = 3, une par cycle indépendant (par exemple BC, CD et FG).\nRésultat : 3 arêtes à supprimer.',
      },
    ],
    takeaway:
      '∑ d(s) = 2|A| ; Euler : 0 degré impair → cycle, 2 → chaîne, sinon rien. χ(G) se coince entre un minorant (clique) et Δ + 1. Un arbre couvrant d’un graphe connexe a |S| − 1 arêtes.',
  },

  // ══════════════════════════════════════════════════════════════════════════
  // GI 202 : Méthodes Numériques
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'st-gi202-1',
    subjectCode: 'GI 202',
    ueId: 'ue32',
    title: 'Erreurs d’arrondi, de troncature et représentation binaire',
    topic: 'Chap. 1 — Erreurs numériques, représentation en machine, développement de Taylor',
    statement:
      'On approche √2 = 1,41421356… par la valeur x̃ = 1,414. Dans la suite, on utilise la valeur exacte √2 ≈ 1,41421356 et on travaille à la calculatrice.',
    questions: [
      {
        id: 'st-gi202-1-q1',
        label: 'a)',
        prompt:
          'Calculer l’erreur absolue |√2 − x̃|, arrondie à 10⁻⁶ près (6 décimales).',
        placeholder: 'Ex. 0,000xyz',
        answerType: 'number',
        expectedNumeric: 0.000214,
        numericTolerance: 0.000001,
        explanation:
          '1. Définition : erreur absolue = |valeur exacte − valeur approchée|.\n2. |1,41421356 − 1,414| = 0,00021356.\n3. Arrondi à 6 décimales : 0,000214.\nRésultat : 2,14 × 10⁻⁴.',
      },
      {
        id: 'st-gi202-1-q2',
        label: 'b)',
        prompt:
          'Calculer l’erreur relative en pourcentage, arrondie à 10⁻³ près (3 décimales).',
        placeholder: 'Ex. 0,0xx',
        answerType: 'number',
        unit: '%',
        expectedNumeric: 0.015,
        numericTolerance: 0.001,
        explanation:
          '1. Définition : erreur relative = erreur absolue / |valeur exacte|.\n2. 0,00021356 / 1,41421356 = 0,00015101.\n3. En pourcentage : 0,00015101 × 100 = 0,015101 %.\n4. Arrondi à 3 décimales : 0,015 %.\nRésultat : environ 0,015 %, soit une approximation correcte à 4 chiffres significatifs.',
      },
      {
        id: 'st-gi202-1-q3',
        label: 'c)',
        prompt:
          'Écrire 13,625 en base 2 (format « partie entière.partie fractionnaire », sans espaces).',
        placeholder: 'Ex. 1101.101',
        answerType: 'text',
        acceptedTexts: ['1101.101', '1101,101', '1101.101b', '(1101.101)2'],
        explanation:
          '1. Partie entière 13 : divisions successives par 2 → 13 = 6×2 + 1 ; 6 = 3×2 + 0 ; 3 = 1×2 + 1 ; 1 = 0×2 + 1. On lit les restes de bas en haut : 1101.\n2. Partie fractionnaire 0,625 : multiplications successives par 2 → 0,625 × 2 = 1,25 (bit 1) ; 0,25 × 2 = 0,5 (bit 0) ; 0,5 × 2 = 1,0 (bit 1). On lit de haut en bas : 101.\n3. Assemblage : 13,625 = 1101,101₂.\nContrôle : 8 + 4 + 1 + 0,5 + 0,125 = 13,625. ✓',
      },
      {
        id: 'st-gi202-1-q4',
        label: 'd)',
        prompt: 'Convertir le nombre binaire 10110,01₂ en décimal.',
        placeholder: 'Valeur décimale',
        answerType: 'number',
        expectedNumeric: 22.25,
        numericTolerance: 0,
        explanation:
          '1. Poids des bits de la partie entière (de droite à gauche) : 1, 2, 4, 8, 16. Le mot 10110 vaut 1×16 + 0×8 + 1×4 + 1×2 + 0×1 = 22.\n2. Poids des bits de la partie fractionnaire : 2⁻¹ = 0,5 et 2⁻² = 0,25. Le mot 01 vaut 0×0,5 + 1×0,25 = 0,25.\n3. Somme : 22 + 0,25 = 22,25.\nRésultat : 22,25.',
      },
      {
        id: 'st-gi202-1-q5',
        label: 'e)',
        prompt:
          'On approche eˣ par son polynôme de Taylor de degré 3 en 0 : 1 + x + x²/2 + x³/6. Calculer l’erreur de troncature en x = 0,5 (valeur exacte e⁰·⁵ = 1,6487213), arrondie à 10⁻⁴ près.',
        placeholder: 'Ex. 0,00xx',
        answerType: 'number',
        expectedNumeric: 0.0029,
        numericTolerance: 0.00005,
        explanation:
          '1. Polynôme en x = 0,5 : 1 + 0,5 + 0,5²/2 + 0,5³/6 = 1 + 0,5 + 0,125 + 0,0208333 = 1,6458333.\n2. Valeur exacte : e⁰·⁵ = 1,6487213.\n3. Erreur de troncature = |1,6487213 − 1,6458333| = 0,0028880.\n4. Arrondi à 4 décimales : 0,0029.\n5. Vérification théorique : le premier terme omis est x⁴/24 = 0,0625/24 = 0,0026 ; l’erreur est bien en O(h⁴) et du même ordre de grandeur. ✓\nRésultat : ≈ 0,0029.',
      },
      {
        id: 'st-gi202-1-q6',
        label: 'f)',
        prompt:
          'Le missile Patriot de 1991 a accumulé une dérive de 0,34 s sur son horloge interne. Quelle est la cause numérique de cette dérive ?',
        answerType: 'choice',
        choices: [
          'Une erreur de troncature d’un développement de Taylor.',
          'Un dépassement de capacité d’un registre de conversion.',
          'Une erreur de modélisation de la trajectoire du missile.',
          'Une erreur d’arrondi : 0,1 s n’a pas de représentation binaire finie.',
        ],
        expectedChoice: 'Une erreur d’arrondi : 0,1 s n’a pas de représentation binaire finie.',
        explanation:
          '1. L’horloge comptait le temps en dixièmes de seconde ; or 0,1 en binaire est périodique : 0,1 = 0,000110011…₂ (le motif 0011 se répète indéfiniment).\n2. Le registre étant de taille finie, on tronque ce développement : chaque dixième de seconde est légèrement faux.\n3. Après 100 heures de fonctionnement, ces petites erreurs d’arrondi cumulées atteignent environ 0,34 s, ce qui décale la fenêtre de tir de plusieurs centaines de mètres.\n4. Ne pas confondre avec Ariane 5 (1996) : dépassement de capacité lors d’une conversion de registre.',
      },
    ],
    takeaway:
      'Erreur absolue = |exacte − approchée| ; relative = absolue / |exacte|. Partie entière : divisions par 2 (restes lus de bas en haut) ; partie fractionnaire : multiplications par 2 (bits lus de haut en bas). Troncature = termes omis du Taylor ; arrondi = représentation finie.',
  },
  {
    id: 'st-gi202-2',
    subjectCode: 'GI 202',
    ueId: 'ue32',
    title: 'Racine de x³ − x − 2 = 0 : dichotomie, Newton et point fixe',
    topic: 'Chap. 5 — Équations non linéaires f(x) = 0',
    statement:
      'On cherche la racine de f(x) = x³ − x − 2 dans l’intervalle [1, 2]. On a f(1) = −2 et f(2) = 4, donc f(1) × f(2) < 0 : une racine existe dans [1, 2]. Tous les calculs se font à la main avec une calculatrice.',
    questions: [
      {
        id: 'st-gi202-2-q1',
        label: 'a)',
        prompt:
          'Combien d’itérations de dichotomie (entier minimal n) garantissent une précision ε = 0,01 sur [1, 2] avec n ≥ log₂((b − a)/ε) ?',
        placeholder: 'Entier n',
        answerType: 'number',
        unit: 'itérations',
        expectedNumeric: 7,
        numericTolerance: 0,
        explanation:
          '1. Longueur de l’intervalle initial : b − a = 2 − 1 = 1.\n2. Rapport : (b − a)/ε = 1 / 0,01 = 100.\n3. log₂(100) = ln(100)/ln(2) = 4,6052 / 0,6931 = 6,64.\n4. n doit être entier avec n ≥ 6,64, donc n = 7.\n5. Vérification : après 7 itérations, la longueur vaut 1/2⁷ = 1/128 = 0,0078 ≤ 0,01 ; après 6 elle vaut 1/64 = 0,0156 > 0,01. ✓\nRésultat : 7 itérations.',
      },
      {
        id: 'st-gi202-2-q2',
        label: 'b)',
        prompt:
          'On mène la dichotomie : x₁ est le milieu de [1, 2], puis on conserve la moitié contenant la racine, x₂ est le milieu de cette moitié, etc. Donner la valeur de x₃.',
        placeholder: 'Valeur de x₃',
        answerType: 'number',
        expectedNumeric: 1.625,
        numericTolerance: 0.0001,
        explanation:
          '1. x₁ = (1 + 2)/2 = 1,5 ; f(1,5) = 3,375 − 1,5 − 2 = −0,125 < 0. Comme f(1) < 0, la racine est dans [1,5 ; 2].\n2. x₂ = (1,5 + 2)/2 = 1,75 ; f(1,75) = 5,359375 − 1,75 − 2 = 1,609375 > 0. La racine est dans [1,5 ; 1,75].\n3. x₃ = (1,5 + 1,75)/2 = 1,625 ; f(1,625) = 4,291016 − 1,625 − 2 = 0,666016 > 0 : la racine est dans [1,5 ; 1,625].\nRésultat : x₃ = 1,625 (et l’intervalle courant a pour longueur 0,125 = 1/2³).',
      },
      {
        id: 'st-gi202-2-q3',
        label: 'c)',
        prompt:
          'Méthode de Newton : x_{n+1} = x_n − f(x_n)/f′(x_n), avec x₀ = 1,5. Calculer x₁, arrondi à 10⁻⁵ près (5 décimales).',
        placeholder: 'Ex. 1,5xxxx',
        answerType: 'number',
        expectedNumeric: 1.52174,
        numericTolerance: 0.00001,
        explanation:
          '1. Dérivée : f′(x) = 3x² − 1.\n2. En x₀ = 1,5 : f(1,5) = 3,375 − 1,5 − 2 = −0,125 et f′(1,5) = 3 × 2,25 − 1 = 5,75.\n3. x₁ = 1,5 − (−0,125)/5,75 = 1,5 + 0,0217391 = 1,5217391.\n4. Arrondi à 5 décimales : 1,52174.\nRésultat : x₁ ≈ 1,52174.',
      },
      {
        id: 'st-gi202-2-q4',
        label: 'd)',
        prompt:
          'On part de x₁ = 1,5217391. Calculer x₂ par la même formule de Newton, arrondi à 10⁻⁵ près.',
        placeholder: 'Ex. 1,52xxx',
        answerType: 'number',
        expectedNumeric: 1.52138,
        numericTolerance: 0.00001,
        explanation:
          '1. f(x₁) = 1,5217391³ − 1,5217391 − 2 = 3,523876 − 1,5217391 − 2 = 0,002137.\n2. f′(x₁) = 3 × 1,5217391² − 1 = 3 × 2,315689 − 1 = 5,947067.\n3. Correction : f(x₁)/f′(x₁) = 0,002137 / 5,947067 = 0,000359.\n4. x₂ = 1,5217391 − 0,000359 = 1,5213798.\n5. Arrondi à 5 décimales : 1,52138.\n6. Contrôle : f(x₂) ≈ 6 × 10⁻⁷, quasi nul. En deux itérations, Newton atteint la précision que la dichotomie obtient en 20 itérations environ.\nRésultat : x₂ ≈ 1,52138.',
      },
      {
        id: 'st-gi202-2-q5',
        label: 'e)',
        prompt:
          'On réécrit f(x) = 0 sous la forme du point fixe x = g(x) avec g(x) = (x + 2)^(1/3). Calculer |g′(1,5)| arrondi à 10⁻³ près, avec g′(x) = (1/3)(x + 2)^(−2/3).',
        placeholder: 'Ex. 0,xxx',
        answerType: 'number',
        expectedNumeric: 0.145,
        numericTolerance: 0.001,
        explanation:
          '1. g′(x) = (1/3)(x + 2)^(−2/3).\n2. En x = 1,5 : (3,5)^(−2/3) = 1 / 3,5^(2/3). Or 3,5^(2/3) = exp((2/3) × ln 3,5) = exp(0,83518) = 2,3052.\n3. Donc (3,5)^(−2/3) = 0,43380 et g′(1,5) = 0,43380 / 3 = 0,14460.\n4. Arrondi à 3 décimales : 0,145.\n5. Comme |g′| ≈ 0,145 < 1 autour de la racine, l’itération xₙ₊₁ = g(xₙ) converge (convergence linéaire, de rapport environ 0,145).\nRésultat : 0,145.',
      },
      {
        id: 'st-gi202-2-q6',
        label: 'f)',
        prompt: 'Quelle est la vitesse de convergence de la méthode de Newton près d’une racine simple ?',
        answerType: 'choice',
        choices: [
          'Linéaire, comme la dichotomie.',
          'Sous-linéaire, plus lente que la dichotomie.',
          'Quadratique (locale) : le nombre de décimales exactes double à peu près à chaque itération.',
          'Cubique, grâce à la dérivée seconde.',
        ],
        expectedChoice:
          'Quadratique (locale) : le nombre de décimales exactes double à peu près à chaque itération.',
        explanation:
          '1. Cours : la méthode de Newton-Raphson converge de façon quadratique, localement, au voisinage d’une racine simple (f′ ≠ 0).\n2. Observation sur l’exercice : |f(x₀)| = 0,125, |f(x₁)| = 2,1 × 10⁻³, |f(x₂)| = 6 × 10⁻⁷ : l’erreur est à peu près élevée au carré à chaque étape.\n3. La dichotomie et le point fixe sont, eux, linéaires (l’erreur est multipliée par une constante < 1 : 1/2 pour la dichotomie, |g′| ≈ 0,145 pour le point fixe).',
      },
    ],
    takeaway:
      'Dichotomie : n ≥ log₂((b − a)/ε), robuste mais lente. Newton : xₙ₊₁ = xₙ − f/f′, quadratique mais locale. Point fixe : converge si |g′| < 1 près de la racine.',
  },
  {
    id: 'st-gi202-3',
    subjectCode: 'GI 202',
    ueId: 'ue32',
    title: 'Interpolation de Newton et intégration numérique',
    topic: 'Chap. 2 et 3 — Différences divisées, trapèzes composite, Simpson composite',
    statement:
      'Partie 1. On connaît les trois points (x₀, y₀) = (0, 1), (x₁, y₁) = (1, 3) et (x₂, y₂) = (3, 13) d’une fonction. On construit son polynôme d’interpolation de Newton de degré 2 : P(x) = y₀ + f[x₀,x₁](x − x₀) + f[x₀,x₁,x₂](x − x₀)(x − x₁).\nPartie 2. On veut approcher I = ∫₀² 1/(1 + x) dx avec n = 4 sous-intervalles (pas h = 0,5), à partir des valeurs f(0) = 1, f(0,5) = 0,666667, f(1) = 0,5, f(1,5) = 0,4 et f(2) = 0,333333.',
    questions: [
      {
        id: 'st-gi202-3-q1',
        label: 'a)',
        prompt: 'Calculer la première différence divisée f[x₀, x₁].',
        placeholder: 'Valeur',
        answerType: 'number',
        expectedNumeric: 2,
        numericTolerance: 0,
        explanation:
          '1. Définition de la différence divisée d’ordre 1 : f[xᵢ, xⱼ] = (yⱼ − yᵢ) / (xⱼ − xᵢ), c’est-à-dire la pente de la droite passant par les deux points.\n2. Données : (x₀, y₀) = (0, 1) et (x₁, y₁) = (1, 3).\n3. Substitution : f[x₀, x₁] = (3 − 1) / (1 − 0) = 2 / 1 = 2.\nRésultat : f[x₀, x₁] = 2. Ce nombre est le coefficient de (x − x₀) dans le polynôme de Newton.',
      },
      {
        id: 'st-gi202-3-q2',
        label: 'b)',
        prompt: 'Calculer la première différence divisée f[x₁, x₂].',
        placeholder: 'Valeur',
        answerType: 'number',
        expectedNumeric: 5,
        numericTolerance: 0,
        explanation:
          '1. Même définition que pour f[x₀, x₁] : f[x₁, x₂] = (y₂ − y₁) / (x₂ − x₁).\n2. Données : (x₁, y₁) = (1, 3) et (x₂, y₂) = (3, 13). Attention : les abscisses ne sont pas équidistantes, l’écart vaut x₂ − x₁ = 3 − 1 = 2 et non 1.\n3. Substitution : f[x₁, x₂] = (13 − 3) / (3 − 1) = 10 / 2 = 5.\nRésultat : f[x₁, x₂] = 5. Cette valeur servira à calculer la différence divisée d’ordre 2 : f[x₀, x₁, x₂] = (5 − 2) / (3 − 0) = 1.',
      },
      {
        id: 'st-gi202-3-q3',
        label: 'c)',
        prompt: 'Calculer la différence divisée d’ordre 2, f[x₀, x₁, x₂].',
        placeholder: 'Valeur',
        answerType: 'number',
        expectedNumeric: 1,
        numericTolerance: 0,
        explanation:
          '1. Formule récursive : f[x₀,x₁,x₂] = (f[x₁,x₂] − f[x₀,x₁]) / (x₂ − x₀).\n2. Avec les résultats a) et b) : (5 − 2) / (3 − 0) = 3 / 3 = 1.\nRésultat : 1. Le polynôme est donc P(x) = 1 + 2x + 1·x(x − 1) = x² + x + 1.',
      },
      {
        id: 'st-gi202-3-q4',
        label: 'd)',
        prompt: 'Évaluer P(2), où P est le polynôme d’interpolation de Newton obtenu.',
        placeholder: 'Valeur de P(2)',
        answerType: 'number',
        expectedNumeric: 7,
        numericTolerance: 0,
        explanation:
          '1. Forme de Newton : P(x) = 1 + 2(x − 0) + 1·(x − 0)(x − 1).\n2. En x = 2 : P(2) = 1 + 2 × 2 + 2 × 1 = 1 + 4 + 2 = 7.\n3. Contrôle avec la forme développée P(x) = x² + x + 1 : P(2) = 4 + 2 + 1 = 7. ✓\n4. Vérification que P interpole bien les données : P(0) = 1, P(1) = 3, P(3) = 9 + 3 + 1 = 13. ✓\nRésultat : P(2) = 7.',
      },
      {
        id: 'st-gi202-3-q5',
        label: 'e)',
        prompt:
          'Approcher I par la méthode des trapèzes composite avec n = 4. Donner le résultat arrondi à 10⁻⁴ près.',
        placeholder: 'Ex. 1,1xxx',
        answerType: 'number',
        expectedNumeric: 1.1167,
        numericTolerance: 0.0001,
        explanation:
          '1. Formule : I ≈ (h/2) [f(x₀) + f(x₄) + 2(f(x₁) + f(x₂) + f(x₃))] avec h = 0,5.\n2. Extrémités : f(x₀) + f(x₄) = 1 + 0,333333 = 1,333333.\n3. Points intérieurs : f(x₁) + f(x₂) + f(x₃) = 0,666667 + 0,5 + 0,4 = 1,566667, donc 2 × 1,566667 = 3,133333.\n4. Crochet : 1,333333 + 3,133333 = 4,466667.\n5. I ≈ 0,25 × 4,466667 = 1,116667.\n6. Arrondi à 4 décimales : 1,1167.\nRésultat : ≈ 1,1167 (valeur exacte ln 3 = 1,0986).',
      },
      {
        id: 'st-gi202-3-q6',
        label: 'f)',
        prompt:
          'Approcher I par la méthode de Simpson composite avec n = 4 (pair). Donner le résultat arrondi à 10⁻⁴ près.',
        placeholder: 'Ex. 1,0xxx',
        answerType: 'number',
        expectedNumeric: 1.1,
        numericTolerance: 0.0001,
        explanation:
          '1. Formule : I ≈ (h/3) [f(x₀) + f(x₄) + 4(f(x₁) + f(x₃)) + 2 f(x₂)] avec h = 0,5.\n2. Extrémités : 1 + 0,333333 = 1,333333.\n3. Indices impairs : 4 × (0,666667 + 0,4) = 4 × 1,066667 = 4,266667.\n4. Indice pair intérieur : 2 × 0,5 = 1.\n5. Crochet : 1,333333 + 4,266667 + 1 = 6,6.\n6. I ≈ (0,5/3) × 6,6 = 0,166667 × 6,6 = 1,1.\n7. Comparaison : erreur Simpson = |1,1 − 1,0986| = 0,0014, contre 0,0181 pour les trapèzes : Simpson (degré d’exactitude 3, erreur en h⁴) est nettement plus précise.\nRésultat : 1,1000.',
      },
    ],
    takeaway:
      'Différences divisées : f[xᵢ,xⱼ] = (yⱼ − yᵢ)/(xⱼ − xᵢ), puis récursivement. Trapèzes : (h/2)[extrémités + 2·intérieurs]. Simpson (n pair) : (h/3)[extrémités + 4·impairs + 2·pairs intérieurs].',
  },
  {
    id: 'st-gi202-4',
    subjectCode: 'GI 202',
    ueId: 'ue32',
    title: 'Résolution d’un système 3 × 3 : Jacobi, Gauss-Seidel et élimination de Gauss',
    topic: 'Chap. 4 — Systèmes linéaires Ax = b, méthodes directes et itératives',
    statement:
      'On considère le système Ax = b suivant. On part, pour les méthodes itératives, du vecteur initial x⁽⁰⁾ = (0, 0, 0). On note x⁽ᵏ⁾ = (x₁⁽ᵏ⁾, x₂⁽ᵏ⁾, x₃⁽ᵏ⁾).',
    context:
      '4 x₁ +   x₂ +   x₃ =  9\n  x₁ + 5 x₂ + 2 x₃ = 17\n  x₁ + 2 x₂ + 6 x₃ = 23',
    questions: [
      {
        id: 'st-gi202-4-q1',
        label: 'a)',
        prompt: 'Que peut-on affirmer sur la convergence de Jacobi et de Gauss-Seidel pour ce système ?',
        answerType: 'choice',
        choices: [
          'Aucune garantie : A n’est pas symétrique, donc les deux méthodes divergent.',
          'Les deux méthodes divergent, car le rayon spectral de A vaut plus de 1.',
          'Seule la méthode de Gauss-Seidel converge, Jacobi diverge toujours.',
          'Les deux convergent : A est à diagonale strictement dominante.',
        ],
        expectedChoice: 'Les deux convergent : A est à diagonale strictement dominante.',
        explanation:
          '1. Critère du cours : si |aᵢᵢ| > ∑_{j≠i} |aᵢⱼ| pour chaque ligne i, alors Jacobi et Gauss-Seidel convergent.\n2. Ligne 1 : |4| > |1| + |1| = 2. ✓\n3. Ligne 2 : |5| > |1| + |2| = 3. ✓\n4. Ligne 3 : |6| > |1| + |2| = 3. ✓\n5. A est donc à diagonale strictement dominante, ce qui assure la convergence des deux méthodes quel que soit x⁽⁰⁾. (A est de plus symétrique définie positive.)',
      },
      {
        id: 'st-gi202-4-q2',
        label: 'b)',
        prompt:
          'Méthode de Jacobi : calculer x₃⁽¹⁾ à partir de x⁽⁰⁾ = (0, 0, 0). Arrondi à 10⁻⁴ près.',
        placeholder: 'Ex. 3,8xxx',
        answerType: 'number',
        expectedNumeric: 3.8333,
        numericTolerance: 0.0001,
        explanation:
          '1. Jacobi (splitting M = D) : xᵢ⁽ᵏ⁺¹⁾ = (bᵢ − ∑_{j≠i} aᵢⱼ xⱼ⁽ᵏ⁾) / aᵢᵢ.\n2. x₁⁽¹⁾ = (9 − 0 − 0)/4 = 2,25.\n3. x₂⁽¹⁾ = (17 − 0 − 0)/5 = 3,4.\n4. x₃⁽¹⁾ = (23 − 0 − 0)/6 = 3,833333.\nRésultat : x₃⁽¹⁾ = 3,8333 (toutes les composantes se calculent avec x⁽⁰⁾).',
      },
      {
        id: 'st-gi202-4-q3',
        label: 'c)',
        prompt:
          'Jacobi, deuxième itération : calculer x₁⁽²⁾ à partir de x⁽¹⁾ = (2,25 ; 3,4 ; 3,8333). Arrondi à 10⁻⁴ près.',
        placeholder: 'Ex. 0,4xxx',
        answerType: 'number',
        expectedNumeric: 0.4417,
        numericTolerance: 0.0001,
        explanation:
          '1. Jacobi : x₁⁽²⁾ = (b₁ − a₁₂ x₂⁽¹⁾ − a₁₃ x₃⁽¹⁾) / a₁₁ = (9 − 1 × 3,4 − 1 × 3,833333) / 4.\n2. Numérateur : 9 − 3,4 − 3,833333 = 1,766667.\n3. x₁⁽²⁾ = 1,766667 / 4 = 0,441667.\n4. Arrondi à 4 décimales : 0,4417.\nRésultat : x₁⁽²⁾ = 0,4417 (les autres composantes valent x₂⁽²⁾ = 1,4167 et x₃⁽²⁾ = 2,325).',
      },
      {
        id: 'st-gi202-4-q4',
        label: 'd)',
        prompt:
          'Gauss-Seidel : calculer x₃⁽¹⁾ à partir de x⁽⁰⁾ = (0, 0, 0), en réutilisant immédiatement les composantes déjà mises à jour. Donner x₃⁽¹⁾ à 10⁻⁴ près.',
        placeholder: 'Ex. 2,4xxx',
        answerType: 'number',
        expectedNumeric: 2.475,
        numericTolerance: 0.0001,
        explanation:
          '1. Gauss-Seidel (M = D − E) : xᵢ⁽ᵏ⁺¹⁾ = (bᵢ − ∑_{j<i} aᵢⱼ xⱼ⁽ᵏ⁺¹⁾ − ∑_{j>i} aᵢⱼ xⱼ⁽ᵏ⁾) / aᵢᵢ.\n2. x₁⁽¹⁾ = (9 − 0 − 0)/4 = 2,25.\n3. x₂⁽¹⁾ = (17 − 1 × 2,25 − 2 × 0)/5 = 14,75/5 = 2,95 (on réutilise x₁⁽¹⁾ = 2,25).\n4. x₃⁽¹⁾ = (23 − 1 × 2,25 − 2 × 2,95)/6 = (23 − 2,25 − 5,9)/6 = 14,85/6 = 2,475.\nRésultat : x₃⁽¹⁾ = 2,475, plus proche de la solution exacte (3) que Jacobi (3,8333) dès la première itération.',
      },
      {
        id: 'st-gi202-4-q5',
        label: 'e)',
        prompt:
          'Élimination de Gauss : après triangularisation, le produit des pivots donne det(A). Calculer det(A).',
        placeholder: 'det(A)',
        answerType: 'number',
        expectedNumeric: 97,
        numericTolerance: 0.001,
        explanation:
          '1. Étape k = 1 (pivot 4) : L₂ ← L₂ − (1/4) L₁ et L₃ ← L₃ − (1/4) L₁.\n   L₂ : (1 − 1 ; 5 − 0,25 ; 2 − 0,25 | 17 − 2,25) = (0 ; 4,75 ; 1,75 | 14,75).\n   L₃ : (0 ; 2 − 0,25 ; 6 − 0,25 | 23 − 2,25) = (0 ; 1,75 ; 5,75 | 20,75).\n2. Étape k = 2 (pivot 4,75) : multiplicateur l₃₂ = 1,75/4,75 = 0,368421, puis L₃ ← L₃ − 0,368421 L₂ : coefficient en x₃ = 5,75 − 0,368421 × 1,75 = 5,105263 ; second membre = 20,75 − 0,368421 × 14,75 = 15,315789.\n3. Pivots : a₁₁ = 4, a₂₂⁽²⁾ = 4,75, a₃₃⁽³⁾ = 5,105263.\n4. det(A) = 4 × 4,75 × 5,105263 = 19 × 5,105263 = 97.\n5. Contrôle par développement direct : 4(30 − 4) − 1(6 − 2) + 1(2 − 5) = 104 − 4 − 3 = 97. ✓\nRésultat : det(A) = 97.',
      },
      {
        id: 'st-gi202-4-q6',
        label: 'f)',
        prompt:
          'Terminer la remontée du système triangulaire obtenu en e) : quelle est la valeur exacte de x₃ ?',
        placeholder: 'x₃',
        answerType: 'number',
        expectedNumeric: 3,
        numericTolerance: 0.0001,
        explanation:
          '1. Dernière ligne triangulaire : 5,105263 x₃ = 15,315789.\n2. x₃ = 15,315789 / 5,105263 = 3.\n3. Remontée : 4,75 x₂ + 1,75 × 3 = 14,75 ⇒ 4,75 x₂ = 9,5 ⇒ x₂ = 2.\n4. Puis 4 x₁ + 2 + 3 = 9 ⇒ x₁ = 1.\n5. Vérification dans l’équation 3 : 1 + 2 × 2 + 6 × 3 = 1 + 4 + 18 = 23. ✓\nRésultat : solution exacte (x₁, x₂, x₃) = (1, 2, 3).',
      },
    ],
    takeaway:
      'Diagonale strictement dominante ⇒ Jacobi et Gauss-Seidel convergent. Jacobi n’utilise que l’itération précédente, Gauss-Seidel réutilise tout de suite les composantes à jour. Gauss : pivots sur la diagonale, det(A) = produit des pivots, puis remontée.',
  },

  // ══════════════════════════════════════════════════════════════════════════
  // GI 322B : Recherche Opérationnelle
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'st-gi322b-1',
    subjectCode: 'GI 322B',
    ueId: 'ue32',
    title: 'Atelier de menuiserie : modélisation, méthode graphique et dual',
    topic: 'Chap. 1 — Programmation linéaire, résolution graphique, dualité et écarts complémentaires',
    statement:
      'Un atelier fabrique des tables (x unités) et des chaises (y unités). Le profit est de 40 € par table et 30 € par chaise. La machine dispose de 100 heures (2 h par table, 1 h par chaise), le stock de bois permet 80 unités au total (1 par table, 1 par chaise), et la demande limite la production de tables à 40 unités. On veut maximiser le profit.',
    context:
      'Max Z = 40x + 30y\n(C1)  2x +  y ≤ 100   (machine)\n(C2)   x +  y ≤  80   (bois)\n(C3)   x      ≤  40   (demande)\n       x ≥ 0, y ≥ 0',
    questions: [
      {
        id: 'st-gi322b-1-q1',
        label: 'a)',
        prompt:
          'Pour mettre ce programme sous forme standard, combien de variables d’écart faut-il introduire ?',
        placeholder: 'Nombre de variables d’écart',
        answerType: 'number',
        expectedNumeric: 3,
        numericTolerance: 0,
        explanation:
          '1. Une variable d’écart sᵢ ≥ 0 transforme chaque inégalité « ≤ » en égalité.\n2. Il y a trois contraintes d’inégalité (C1, C2, C3), donc trois variables d’écart :\n   2x + y + s₁ = 100 ; x + y + s₂ = 80 ; x + s₃ = 40.\n3. Les conditions de signe x, y ≥ 0 ne reçoivent pas de variable d’écart.\nRésultat : 3 variables d’écart.',
      },
      {
        id: 'st-gi322b-1-q2',
        label: 'b)',
        prompt:
          'Combien de sommets le polyèdre des solutions réalisables possède-t-il (origine comprise) ?',
        placeholder: 'Nombre de sommets',
        answerType: 'number',
        expectedNumeric: 5,
        numericTolerance: 0,
        explanation:
          '1. On cherche les intersections de droites qui respectent toutes les contraintes :\n   – O(0, 0).\n   – (40, 0) : x = 40 avec y = 0 ; réalisable (2 × 40 = 80 ≤ 100).\n   – (40, 20) : x = 40 avec 2x + y = 100 ; réalisable (x + y = 60 ≤ 80).\n   – (20, 60) : 2x + y = 100 avec x + y = 80 ; réalisable (x = 20 ≤ 40).\n   – (0, 80) : x = 0 avec x + y = 80 ; réalisable (2x + y = 80 ≤ 100).\n2. Les autres intersections, par exemple (0, 100) (C1 avec x = 0) ou (50, 0), violent une contrainte.\nRésultat : 5 sommets.',
      },
      {
        id: 'st-gi322b-1-q3',
        label: 'c)',
        prompt:
          'Quelle est la valeur de y au point d’intersection des droites 2x + y = 100 et x + y = 80 ?',
        placeholder: 'Valeur de y',
        answerType: 'number',
        expectedNumeric: 60,
        numericTolerance: 0,
        explanation:
          '1. Système : 2x + y = 100 et x + y = 80.\n2. Soustraction membre à membre : (2x + y) − (x + y) = 100 − 80, donc x = 20.\n3. Substitution dans x + y = 80 : y = 80 − 20 = 60.\nRésultat : y = 60 (point (20, 60)).',
      },
      {
        id: 'st-gi322b-1-q4',
        label: 'd)',
        prompt: 'Évaluer Z en chacun des sommets et donner la valeur optimale Z* (en €).',
        placeholder: 'Z*',
        answerType: 'number',
        unit: '€',
        expectedNumeric: 2600,
        numericTolerance: 0,
        explanation:
          '1. L’optimum d’un PL borné est atteint en au moins un sommet : on évalue Z = 40x + 30y.\n   – O(0, 0) : Z = 0.\n   – (40, 0) : Z = 1 600.\n   – (40, 20) : Z = 1 600 + 600 = 2 200.\n   – (20, 60) : Z = 800 + 1 800 = 2 600.\n   – (0, 80) : Z = 0 + 2 400 = 2 400.\n2. Le maximum est 2 600, atteint en (x*, y*) = (20, 60).\nRésultat : Z* = 2 600 €.',
      },
      {
        id: 'st-gi322b-1-q5',
        label: 'e)',
        prompt: 'À la solution optimale (20, 60), combien de contraintes parmi C1, C2, C3 sont saturées ?',
        placeholder: 'Nombre de contraintes saturées',
        answerType: 'number',
        expectedNumeric: 2,
        numericTolerance: 0,
        explanation:
          '1. Une contrainte est saturée si elle est vérifiée avec égalité.\n2. C1 : 2 × 20 + 60 = 100 = 100 → saturée.\n3. C2 : 20 + 60 = 80 = 80 → saturée.\n4. C3 : x = 20 < 40 → non saturée (écart s₃ = 20).\nRésultat : 2 contraintes saturées. Par les écarts complémentaires, la variable duale de C3 est donc nulle.',
      },
      {
        id: 'st-gi322b-1-q6',
        label: 'f)',
        prompt:
          'Dual : en utilisant les écarts complémentaires (x > 0 et y > 0 ⇒ les deux contraintes duales sont saturées), déterminer le prix marginal y₁ de l’heure-machine (contrainte C1).',
        placeholder: 'Valeur de y₁',
        answerType: 'number',
        unit: '€/h',
        expectedNumeric: 10,
        numericTolerance: 0,
        explanation:
          '1. Dual : Min W = 100 y₁ + 80 y₂ + 40 y₃ sous 2y₁ + y₂ + y₃ ≥ 40 (colonne de x), y₁ + y₂ ≥ 30 (colonne de y), yᵢ ≥ 0.\n2. Écarts complémentaires : C3 n’est pas saturée (s₃ = 20 > 0), donc y₃ = 0. Comme x > 0 et y > 0, les deux contraintes duales sont saturées : 2y₁ + y₂ = 40 et y₁ + y₂ = 30.\n3. Soustraction : y₁ = 10, puis y₂ = 30 − 10 = 20.\n4. Dualité forte : W* = 100 × 10 + 80 × 20 + 40 × 0 = 1 000 + 1 600 = 2 600 = Z*. ✓\nRésultat : y₁ = 10 €/h : une heure-machine supplémentaire rapporterait 10 € de plus (prix marginal).',
      },
    ],
    takeaway:
      'Forme standard : une variable d’écart par inégalité. En 2 variables, on évalue Z aux sommets. À l’optimum, contrainte non saturée ⇒ variable duale nulle ; contrainte saturée ⇒ prix marginal non nul, et Z* = W*.',
  },
  {
    id: 'st-gi322b-2',
    subjectCode: 'GI 322B',
    ueId: 'ue32',
    title: 'Méthode du simplexe : deux itérations complètes jusqu’à l’optimum',
    topic: 'Chap. 1 — Algorithme du simplexe (tableaux), test du ratio minimal',
    statement:
      'On résout par l’algorithme du simplexe le programme suivant. On introduit les variables d’écart s₁, s₂, s₃ ≥ 0 et on part de la base (s₁, s₂, s₃). On choisit la variable entrante par la règle de Dantzig (plus grand coefficient positif dans la ligne de Z) et la variable sortante par le test du ratio minimal positif.',
    context:
      'Max Z = 5x₁ + 4x₂\n  6x₁ + 4x₂ ≤ 24\n   x₁ + 2x₂ ≤  6\n  −x₁ +  x₂ ≤  1\n   x₁, x₂ ≥ 0\n\nTableau initial :\nBase |  x₁   x₂   s₁   s₂   s₃ |  b\n s₁  |   6    4    1    0    0 | 24\n s₂  |   1    2    0    1    0 |  6\n s₃  |  −1    1    0    0    1 |  1\n Z   |   5    4    0    0    0 |  0',
    questions: [
      {
        id: 'st-gi322b-2-q1',
        label: 'a)',
        prompt: 'Quelle variable entre dans la base à la première itération ?',
        answerType: 'choice',
        choices: ['x₂', 's₁', 'x₁', 's₃'],
        expectedChoice: 'x₁',
        explanation:
          '1. Règle de Dantzig pour un problème de maximisation : on choisit la variable dont le coefficient dans la ligne de Z est le plus grand et strictement positif.\n2. Coefficients : x₁ → 5, x₂ → 4 (les variables d’écart ont 0).\n3. Le plus grand est 5, donc x₁ entre dans la base.',
      },
      {
        id: 'st-gi322b-2-q2',
        label: 'b)',
        prompt:
          'Quelle est la valeur du ratio minimal (test bᵢ / aᵢ₁ sur les aᵢ₁ > 0) à la première itération ?',
        placeholder: 'Ratio minimal',
        answerType: 'number',
        expectedNumeric: 4,
        numericTolerance: 0,
        explanation:
          '1. Colonne de x₁ : (6, 1, −1). On ne retient que les coefficients strictement positifs.\n2. Ratios : ligne s₁ : 24 / 6 = 4 ; ligne s₂ : 6 / 1 = 6 ; ligne s₃ : coefficient −1 < 0, ignorée.\n3. Le minimum est 4, atteint à la ligne de s₁ : s₁ sort de la base, et le pivot est 6.\nRésultat : ratio minimal = 4, donc x₁ = 4 après pivot.',
      },
      {
        id: 'st-gi322b-2-q3',
        label: 'c)',
        prompt: 'Quelle est la valeur de Z après la première itération (pivot sur 6) ?',
        placeholder: 'Valeur de Z',
        answerType: 'number',
        expectedNumeric: 20,
        numericTolerance: 0,
        explanation:
          '1. Pivot : on divise la ligne de s₁ par 6 pour obtenir x₁ + (2/3) x₂ + (1/6) s₁ = 4.\n2. Mises à jour :\n   – s₂ : L₂ − L₁ → (0 ; 4/3 ; −1/6 ; 1 ; 0 | 2).\n   – s₃ : L₃ + L₁ → (0 ; 5/3 ; 1/6 ; 0 ; 1 | 5).\n   – Z : L_Z − 5 L₁ → (0 ; 4 − 10/3 = 2/3 ; −5/6 ; 0 ; 0 | −20).\n3. Tableau obtenu :\n   Base |  x₁   x₂    s₁    s₂   s₃ |  b\n   x₁   |   1   2/3   1/6    0    0 |  4\n   s₂   |   0   4/3  −1/6    1    0 |  2\n   s₃   |   0   5/3   1/6    0    1 |  5\n   Z    |   0   2/3  −5/6    0    0 | −20\n4. La ligne Z donne −Z = −20, c’est-à-dire Z = 5 × 4 + 4 × 0 = 20 (solution de base x₁ = 4, x₂ = 0).\nRésultat : Z = 20. Il reste un coefficient positif (2/3 en colonne x₂) : la solution n’est pas encore optimale.',
      },
      {
        id: 'st-gi322b-2-q4',
        label: 'd)',
        prompt:
          'On poursuit : x₂ entre dans la base (ratios dans l’ordre du tableau : 4 / (2/3) = 6 ; 2 / (4/3) = 1,5 ; 5 / (5/3) = 3), donc s₂ sort. Quelle est la valeur optimale Z* ?',
        placeholder: 'Z*',
        answerType: 'number',
        expectedNumeric: 21,
        numericTolerance: 0,
        explanation:
          '1. Ratio minimal = 1,5 (ligne de s₂) : le pivot est 4/3. On divise la ligne de s₂ par 4/3 : x₂ − (1/8) s₁ + (3/4) s₂ = 3/2.\n2. Mises à jour avec x₂ = 1,5 :\n   – x₁ : L₁ − (2/3) L₂ → x₁ + (1/4) s₁ − (1/2) s₂ = 3.\n   – s₃ : L₃ − (5/3) L₂ → s₃ + (1/4) s₁ − (5/4) s₂ = 2,5.\n   – Z : L_Z − (2/3) L₂ → (0 ; 0 ; −3/4 ; −1/2 ; 0 | −21).\n3. Tableau final :\n   Base |  x₁  x₂    s₁    s₂   s₃ |  b\n   x₁   |  1   0    1/4  −1/2    0 |  3\n   x₂   |  0   1   −1/8   3/4    0 | 3/2\n   s₃   |  0   0    1/4  −5/4    1 | 5/2\n   Z    |  0   0   −3/4  −1/2    0 | −21\n4. Plus aucun coefficient positif dans la ligne de Z : optimum atteint, Z* = 21.\nRésultat : Z* = 21. Contrôle : 5 × 3 + 4 × 1,5 = 15 + 6 = 21. ✓',
      },
      {
        id: 'st-gi322b-2-q5',
        label: 'e)',
        prompt: 'Quelle est la valeur optimale de x₂ ?',
        placeholder: 'Valeur de x₂*',
        answerType: 'number',
        expectedNumeric: 1.5,
        numericTolerance: 0.001,
        explanation:
          '1. Dans le tableau final, x₂ est en base sur la 2e ligne, dont le second membre vaut 3/2.\n2. Les variables hors base (s₁, s₂) valent 0 : x₂* = 3/2 = 1,5.\n3. Vérification sur C2 : x₁ + 2x₂ = 3 + 3 = 6 ≤ 6 (saturée) ; sur C1 : 6 × 3 + 4 × 1,5 = 18 + 6 = 24 ≤ 24 (saturée). ✓\nRésultat : x₂* = 1,5 (avec x₁* = 3).',
      },
      {
        id: 'st-gi322b-2-q6',
        label: 'f)',
        prompt: 'Quelle est la valeur de la variable d’écart s₃ à l’optimum ?',
        placeholder: 'Valeur de s₃',
        answerType: 'number',
        expectedNumeric: 2.5,
        numericTolerance: 0.001,
        explanation:
          '1. s₃ est en base sur la 3e ligne du tableau final, avec second membre 5/2 = 2,5.\n2. Contrôle direct avec la contrainte C3 : −x₁ + x₂ + s₃ = 1 ⇒ s₃ = 1 − (−3 + 1,5) = 1 + 1,5 = 2,5. ✓\n3. s₃ > 0 : la contrainte C3 n’est pas saturée à l’optimum.\nRésultat : s₃ = 2,5.',
      },
    ],
    takeaway:
      'Simplexe : entrante = plus grand coefficient positif de Z ; sortante = plus petit ratio bᵢ/aᵢₖ avec aᵢₖ > 0 ; pivot de Gauss ; on s’arrête quand la ligne de Z n’a plus de coefficient positif (maximisation).',
  },
  {
    id: 'st-gi322b-3',
    subjectCode: 'GI 322B',
    ueId: 'ue32',
    title: 'Problème de transport : coin nord-ouest puis améliorations MODI',
    topic: 'Chap. 2 — Transport équilibré, solution initiale, potentiels et coûts réduits',
    statement:
      'Trois entrepôts S1, S2, S3 disposent respectivement de 30, 40 et 30 unités et approvisionnent trois magasins D1, D2, D3 dont les demandes sont respectivement 20, 45 et 35 unités. Le tableau donne le coût unitaire de transport cᵢⱼ de Si vers Dj. On cherche le plan de transport de coût total minimal.',
    context:
      '        D1   D2   D3 | Offre\nS1       8    6   10 |  30\nS2       9   12   13 |  40\nS3      14    9   16 |  30\nDemande 20   45   35 | 100',
    questions: [
      {
        id: 'st-gi322b-3-q1',
        label: 'a)',
        prompt:
          'Calculer le coût total de la solution initiale obtenue par la méthode du coin nord-ouest.',
        placeholder: 'Coût total',
        answerType: 'number',
        expectedNumeric: 1185,
        numericTolerance: 0,
        explanation:
          '1. Le problème est équilibré : ∑ offres = 30 + 40 + 30 = 100 = 20 + 45 + 35 = ∑ demandes.\n2. Coin nord-ouest : on remplit la case en haut à gauche au maximum, puis on avance.\n   – x₁₁ = min(30, 20) = 20 (D1 saturé, il reste 10 en S1).\n   – x₁₂ = min(10, 45) = 10 (S1 épuisé, il reste 35 en D2).\n   – x₂₂ = min(40, 35) = 35 (D2 saturé, il reste 5 en S2).\n   – x₂₃ = min(5, 35) = 5 (S2 épuisé, il reste 30 en D3).\n   – x₃₃ = min(30, 30) = 30.\n3. Coût : 20 × 8 + 10 × 6 + 35 × 12 + 5 × 13 + 30 × 16 = 160 + 60 + 420 + 65 + 480 = 1 185.\nRésultat : coût initial = 1 185.',
      },
      {
        id: 'st-gi322b-3-q2',
        label: 'b)',
        prompt:
          'Combien de variables de base (cases occupées) une solution de base non dégénérée comporte-t-elle pour ce problème 3 × 3 (m + n − 1) ?',
        placeholder: 'Nombre de cases de base',
        answerType: 'number',
        expectedNumeric: 5,
        numericTolerance: 0,
        explanation:
          '1. Le système de contraintes comporte m + n = 3 + 3 = 6 équations, dont une est redondante (équilibre : somme des offres = somme des demandes).\n2. Le rang est donc m + n − 1 = 5, et une solution de base non dégénérée occupe exactement 5 cases.\n3. Dans la solution du coin nord-ouest : (1,1), (1,2), (2,2), (2,3), (3,3), soit bien 5 cases.\nRésultat : 5.',
      },
      {
        id: 'st-gi322b-3-q3',
        label: 'c)',
        prompt:
          'Méthode MODI sur la solution du coin nord-ouest, avec u₁ = 0 : calculer le coût réduit de la case non basique (3,2), c₃₂ − u₃ − v₂.',
        placeholder: 'Coût réduit',
        answerType: 'number',
        expectedNumeric: -6,
        numericTolerance: 0,
        explanation:
          '1. Pour toute case de base : uᵢ + vⱼ = cᵢⱼ ; on fixe u₁ = 0.\n   – (1,1) : v₁ = 8 − 0 = 8.\n   – (1,2) : v₂ = 6 − 0 = 6.\n   – (2,2) : u₂ = 12 − 6 = 6.\n   – (2,3) : v₃ = 13 − 6 = 7.\n   – (3,3) : u₃ = 16 − 7 = 9.\n2. Coûts réduits des cases hors base : Δ₁₃ = 10 − 0 − 7 = 3 ; Δ₂₁ = 9 − 6 − 8 = −5 ; Δ₃₁ = 14 − 9 − 8 = −3 ; Δ₃₂ = 9 − 9 − 6 = −6.\n3. Le coût réduit de (3,2) vaut donc −6 : c’est le plus négatif, cette case entre dans la base.\nRésultat : −6.',
      },
      {
        id: 'st-gi322b-3-q4',
        label: 'd)',
        prompt:
          'La case (3,2) entre dans la base. Le cycle est (3,2)+ → (3,3)− → (2,3)+ → (2,2)−. Quelle quantité maximale θ peut-on transférer le long de ce cycle ?',
        placeholder: 'Quantité θ',
        answerType: 'number',
        expectedNumeric: 30,
        numericTolerance: 0,
        explanation:
          '1. Sur le cycle, les cases marquées « − » perdent θ : x₃₃ = 30 et x₂₂ = 35.\n2. θ est limité par la plus petite de ces valeurs : θ = min(30, 35) = 30.\n3. Mise à jour : x₃₂ = 30, x₃₃ = 30 − 30 = 0 (la case (3,3) quitte la base), x₂₃ = 5 + 30 = 35, x₂₂ = 35 − 30 = 5.\nRésultat : θ = 30.',
      },
      {
        id: 'st-gi322b-3-q5',
        label: 'e)',
        prompt: 'Quel est le coût total après cette première amélioration ?',
        placeholder: 'Coût total',
        answerType: 'number',
        expectedNumeric: 1005,
        numericTolerance: 0,
        explanation:
          '1. Nouveau plan : x₁₁ = 20, x₁₂ = 10, x₂₂ = 5, x₂₃ = 35, x₃₂ = 30.\n2. Coût direct : 20 × 8 + 10 × 6 + 5 × 12 + 35 × 13 + 30 × 9 = 160 + 60 + 60 + 455 + 270 = 1 005.\n3. Contrôle par le coût réduit : 1 185 + θ × Δ₃₂ = 1 185 + 30 × (−6) = 1 185 − 180 = 1 005. ✓\nRésultat : 1 005.',
      },
      {
        id: 'st-gi322b-3-q6',
        label: 'f)',
        prompt:
          'Après deux améliorations supplémentaires (cases (2,1) puis (1,3) entrantes), tous les coûts réduits deviennent positifs ou nuls. Quel est le coût total minimal ?',
        placeholder: 'Coût minimal',
        answerType: 'number',
        expectedNumeric: 950,
        numericTolerance: 0,
        explanation:
          '1. Itération 2 : potentiels du plan à 1 005 (base : (1,1), (1,2), (2,2), (2,3), (3,2)) → u₁ = 0, v₁ = 8, v₂ = 6, u₂ = 6, v₃ = 7, u₃ = 3. Coût réduit de (2,1) = 9 − 6 − 8 = −5. Cycle (2,1)+ (1,1)− (1,2)+ (2,2)− : θ = min(20, 5) = 5. Nouveau coût : 1 005 − 5 × 5 = 980.\n2. Itération 3 : plan (1,1) = 15, (1,2) = 15, (2,1) = 5, (2,3) = 35, (3,2) = 30. Potentiels : u₁ = 0, v₁ = 8, v₂ = 6, u₂ = 1, v₃ = 12, u₃ = 3. Coût réduit de (1,3) = 10 − 0 − 12 = −2. Cycle (1,3)+ (2,3)− (2,1)+ (1,1)− : θ = min(35, 15) = 15. Nouveau coût : 980 − 2 × 15 = 950.\n3. Plan final : x₁₂ = 15, x₁₃ = 15, x₂₁ = 20, x₂₃ = 20, x₃₂ = 30. Potentiels : u₁ = 0, v₂ = 6, v₃ = 10, u₂ = 3, v₁ = 6, u₃ = 3 ; coûts réduits hors base : Δ₁₁ = 2, Δ₂₂ = 3, Δ₃₁ = 5, Δ₃₃ = 3, tous ≥ 0 : optimum.\n4. Coût : 15 × 6 + 15 × 10 + 20 × 9 + 20 × 13 + 30 × 9 = 90 + 150 + 180 + 260 + 270 = 950.\nRésultat : coût minimal = 950.',
      },
    ],
    takeaway:
      'Transport équilibré : m + n − 1 cases de base. MODI : uᵢ + vⱼ = cᵢⱼ sur la base, coût réduit Δᵢⱼ = cᵢⱼ − uᵢ − vⱼ ; une case de coût réduit négatif entre, θ = min des cases « − » du cycle ; optimum quand tous les Δᵢⱼ ≥ 0.',
  },
  {
    id: 'st-gi322b-4',
    subjectCode: 'GI 322B',
    ueId: 'ue32',
    title: 'Plus court chemin (Dijkstra) et ordonnancement MPM',
    topic: 'Chap. 3 — Algorithme de Dijkstra, dates au plus tôt/tard, marges totale et libre',
    statement:
      'Partie A. Un réseau est modélisé par un graphe orienté pondéré (poids ≥ 0). On cherche les plus courts chemins depuis le sommet S.\nPartie B. Un projet comporte six tâches dont les durées (en jours) et les prédécesseurs sont donnés ci-dessous.',
    context:
      'Partie A — arcs (origine → extrémité : poids)\nS→A : 4    S→B : 2    B→A : 1\nA→C : 5    B→C : 8    B→D : 10\nC→D : 2    C→T : 6    D→T : 3\n\nPartie B — tâches\nTâche | Durée | Prédécesseurs\n  A   |   3   | —\n  B   |   5   | A\n  C   |   4   | A\n  D   |   6   | B\n  E   |   2   | C\n  F   |   3   | D, E',
    questions: [
      {
        id: 'st-gi322b-4-q1',
        label: 'a)',
        prompt: 'Par l’algorithme de Dijkstra, quelle est la distance minimale d(S, C) ?',
        placeholder: 'Distance',
        answerType: 'number',
        expectedNumeric: 8,
        numericTolerance: 0,
        explanation:
          '1. Initialisation : d(S) = 0, tous les autres sommets à +∞.\n2. Sommet S (0) : d(A) = 4, d(B) = 2.\n3. Sommet B (2, le plus petit non fixé) : d(A) = min(4, 2 + 1) = 3 ; d(C) = 2 + 8 = 10 ; d(D) = 2 + 10 = 12.\n4. Sommet A (3) : d(C) = min(10, 3 + 5) = 8.\n5. Sommet C (8) : d(D) = min(12, 8 + 2) = 10 ; d(T) = 8 + 6 = 14.\nRésultat : d(S, C) = 8, par le chemin S → B → A → C.',
      },
      {
        id: 'st-gi322b-4-q2',
        label: 'b)',
        prompt: 'Quelle est la distance minimale d(S, T) ?',
        placeholder: 'Distance',
        answerType: 'number',
        expectedNumeric: 13,
        numericTolerance: 0,
        explanation:
          '1. On poursuit l’algorithme après la question a) : d(C) = 8, d(D) = 10, d(T) = 14.\n2. Sommet D (10) : d(T) = min(14, 10 + 3) = 13.\n3. Sommet T (13) est le dernier : plus rien à améliorer.\nRésultat : d(S, T) = 13 (et non 14, valeur obtenue en passant directement par C → T).',
      },
      {
        id: 'st-gi322b-4-q3',
        label: 'c)',
        prompt: 'Quel est le plus court chemin de S à T ?',
        answerType: 'choice',
        choices: [
          'S → A → C → T',
          'S → B → C → D → T',
          'S → B → D → T',
          'S → B → A → C → D → T',
        ],
        expectedChoice: 'S → B → A → C → D → T',
        explanation:
          '1. On remonte les prédécesseurs mémorisés par Dijkstra : T ← D ← C ← A ← B ← S.\n2. Chemin : S → B → A → C → D → T, de poids 2 + 1 + 5 + 2 + 3 = 13.\n3. Comparaisons : S → A → C → T = 4 + 5 + 6 = 15 ; S → B → C → D → T = 2 + 8 + 2 + 3 = 15 ; S → B → D → T = 2 + 10 + 3 = 15. Aucun ne bat 13.',
      },
      {
        id: 'st-gi322b-4-q4',
        label: 'd)',
        prompt: 'Partie B : quelle est la durée minimale du projet (en jours) ?',
        placeholder: 'Durée en jours',
        answerType: 'number',
        unit: 'jours',
        expectedNumeric: 17,
        numericTolerance: 0,
        explanation:
          '1. Dates au plus tôt (début ES = max des fins des prédécesseurs) :\n   – A : ES = 0, fin 3.\n   – B : ES = 3, fin 8.   C : ES = 3, fin 7.\n   – D (après B) : ES = 8, fin 14.   E (après C) : ES = 7, fin 9.\n   – F (après D et E) : ES = max(14, 9) = 14, fin 17.\n2. La durée minimale est la date de fin au plus tôt de la dernière tâche : 17 jours.\n3. Chemin critique : A → B → D → F (3 + 5 + 6 + 3 = 17).\nRésultat : 17 jours.',
      },
      {
        id: 'st-gi322b-4-q5',
        label: 'e)',
        prompt: 'Calculer la marge totale de la tâche C (en jours).',
        placeholder: 'Marge totale',
        answerType: 'number',
        unit: 'jours',
        expectedNumeric: 5,
        numericTolerance: 0,
        explanation:
          '1. Dates au plus tard (LF = fin au plus tard) par un parcours à rebours depuis la fin du projet (17) :\n   – F : LF = 17, LS = 14.\n   – E (précède F) : LF = LS(F) = 14, LS = 12.\n   – C (précède E) : LF = LS(E) = 12, LS = 8.\n2. Marge totale = LS − ES = 8 − 3 = 5 jours (ou LF − fin au plus tôt = 12 − 7 = 5).\n3. La tâche C peut donc être retardée de 5 jours sans retarder le projet. Elle n’est pas critique.\nRésultat : marge totale de C = 5 jours.',
      },
      {
        id: 'st-gi322b-4-q6',
        label: 'f)',
        prompt: 'Calculer la marge libre de la tâche C (en jours).',
        placeholder: 'Marge libre',
        answerType: 'number',
        unit: 'jours',
        expectedNumeric: 0,
        numericTolerance: 0,
        explanation:
          '1. Marge libre = (plus petite date au plus tôt des successeurs) − (fin au plus tôt de la tâche).\n2. Le seul successeur de C est E, avec ES(E) = 7. La fin au plus tôt de C vaut 3 + 4 = 7.\n3. Marge libre de C = 7 − 7 = 0 jour.\n4. Interprétation : tout retard de C décale immédiatement le début au plus tôt de E, même si la marge totale de 5 jours permet encore de ne pas retarder le projet.\nRésultat : marge libre de C = 0 jour.',
      },
    ],
    takeaway:
      'Dijkstra : on fixe à chaque étape le sommet de plus petite distance provisoire puis on relâche ses arcs. MPM : ES vers l’avant (max des fins), LF vers l’arrière (min des débuts) ; marge totale = LS − ES ; marge libre = min ES des successeurs − fin au plus tôt.',
  },
];
