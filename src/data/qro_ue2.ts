import type { QroQuestion } from '../types/revision';

export const QRO_UE2: QroQuestion[] = [
  // ======================== GI 201 — Mathématiques Discrètes (10) ========================
  {
    id: 'qro-gi201-1',
    subjectCode: 'GI 201',
    ueId: 'ue32',
    prompt:
      'Distinguez une définition d’ensemble en extension et en compréhension, puis définissez l’ensemble des parties P(A).',
    modelAnswer:
      'Un ensemble est défini en extension en donnant la liste exhaustive de ses éléments (ex. {1, 2, 3}), et en compréhension en énonçant la propriété caractéristique que ses éléments vérifient. L’ensemble des parties P(A) est l’ensemble de tous les sous-ensembles de A, y compris ∅ et A lui-même ; si A est fini de cardinal n, alors |P(A)| = 2ⁿ.',
    keyConcepts: [
      { label: 'Extension = liste exhaustive', keywords: ['extension', 'liste', 'exhaustive', 'enumerer'] },
      { label: 'Compréhension = propriété', keywords: ['comprehension', 'propriete', 'condition', 'regle'] },
      { label: 'P(A) = tous les sous-ensembles (2^n)', keywords: ['sous-ensemble', 'vide', 'p(a)', '2^n', 'parties'] },
    ],
  },
  {
    id: 'qro-gi201-2',
    subjectCode: 'GI 201',
    ueId: 'ue32',
    prompt:
      'Énoncez les deux lois de De Morgan sur les ensembles et expliquez la différence symétrique A Δ B.',
    modelAnswer:
      'Les lois de De Morgan stipulent que le complémentaire de l’union est l’intersection des complémentaires (complémentaire(A ∪ B) = Ā ∩ B̄) et que le complémentaire de l’intersection est l’union des complémentaires (complémentaire(A ∩ B) = Ā ∪ B̄). La différence symétrique A Δ B regroupe les éléments appartenant à A ou à B mais pas aux deux simultanément : A Δ B = (A ∪ B) \\ (A ∩ B).',
    keyConcepts: [
      { label: 'Complémentaire de l’union', keywords: ['union', 'intersection', 'complementaire', 'de morgan'] },
      { label: 'Inversion des opérateurs', keywords: ['inversion', 'change', 'inter', 'barre'] },
      { label: 'A Δ B = dans l’un ou l’autre pas les deux', keywords: ['difference symetrique', 'pas les deux', 'exclusif', 'union moins intersection'] },
    ],
  },
  {
    id: 'qro-gi201-3',
    subjectCode: 'GI 201',
    ueId: 'ue32',
    prompt:
      'Sur un alphabet fini A, définissez les ensembles A*, A+ et la fermeture de Kleene L* d’un langage L.',
    modelAnswer:
      'Un mot est une suite finie de lettres d’un alphabet A, et le mot vide est noté ε. A* est l’ensemble de tous les mots finis sur A (incluant ε), tandis que A+ = A* \\ {ε} exclut le mot vide. La fermeture de Kleene d’un langage L est l’union de toutes ses puissances : L* = ⋃_{n≥0} Lⁿ (avec L⁰ = {ε}).',
    keyConcepts: [
      { label: 'A* contient le mot vide ε', keywords: ['a*', 'mot vide', 'epsilon', 'tous les mots'] },
      { label: 'A+ exclut le mot vide', keywords: ['a+', 'sans le mot vide', 'non vide', 'exclut'] },
      { label: 'Fermeture de Kleene L* = union des L^n', keywords: ['kleene', 'union', 'puissance', 'l0'] },
    ],
  },
  {
    id: 'qro-gi201-4',
    subjectCode: 'GI 201',
    ueId: 'ue32',
    prompt:
      'Quelle différence y a-t-il entre une fonction et une application ? Définissez ensuite injection, surjection et bijection.',
    modelAnswer:
      'Pour une fonction f : E → F, chaque élément de E possède au plus une image dans F ; pour une application, tout élément de E possède exactement une image (Dom(f) = E). Une fonction/application est injective si tout élément de F a au plus un antécédent, surjective si tout élément de F a au moins un antécédent (Im(f) = F), et bijective si elle est à la fois injective et surjective (elle admet alors une réciproque unique f⁻¹).',
    keyConcepts: [
      { label: 'Fonction (au plus 1) vs application (exactement 1)', keywords: ['au plus', 'exactement', 'dom', 'application', 'image'] },
      { label: 'Injective (au plus 1 antécédent)', keywords: ['injective', 'au plus un antecedent', 'distinct'] },
      { label: 'Surjective (au moins 1) & bijective (réciproque)', keywords: ['surjective', 'au moins un', 'bijective', 'reciproque'] },
    ],
  },
  {
    id: 'qro-gi201-5',
    subjectCode: 'GI 201',
    ueId: 'ue32',
    prompt:
      'Énoncez le principe des tiroirs (pigeonhole principle) et la formule du crible pour |A ∪ B|.',
    modelAnswer:
      'Le principe des tiroirs indique que si f : E → F est une application entre deux ensembles finis non vides avec Card(E) > Card(F), alors il existe au moins deux éléments distincts x₁ ≠ x₂ dans E ayant la même image f(x₁) = f(x₂). Pour le dénombrement d’une union quelconque, Card(A ∪ B) = Card(A) + Card(B) − Card(A ∩ B), afin de ne pas compter deux fois les éléments communs.',
    keyConcepts: [
      { label: 'Card(E) > Card(F) implique collision', keywords: ['card', 'superieur', 'meme image', 'au moins deux', 'tiroir'] },
      { label: 'Formule de l’union', keywords: ['card(a)', 'card(b)', 'intersection', 'moins', 'soustraire'] },
      { label: 'Éviter le double comptage', keywords: ['deux fois', 'double', 'commun'] },
    ],
  },
  {
    id: 'qro-gi201-6',
    subjectCode: 'GI 201',
    ueId: 'ue32',
    prompt:
      'Distinguez les arrangements sans répétition A_n^p des combinaisons sans répétition C_n^p et donnez leurs formules.',
    modelAnswer:
      'Un arrangement A_n^p = n! / (n − p)! compte les listes ordonnées de p éléments distincts choisis parmi n (l’ordre compte). Une combinaison C_n^p = n! / (p!(n − p)!) = A_n^p / p! compte les sous-ensembles non ordonnés de p éléments choisis parmi n (l’ordre ne compte pas).',
    keyConcepts: [
      { label: 'Arrangement : ordre important', keywords: ['arrangement', 'ordre compte', 'ordonne', 'liste'] },
      { label: 'Combinaison : ordre indifférent', keywords: ['combinaison', 'ordre ne compte pas', 'non ordonne', 'sous-ensemble'] },
      { label: 'Lien division par p!', keywords: ['p!', 'factorielle', 'n-p', 'divise'] },
    ],
  },
  {
    id: 'qro-gi201-7',
    subjectCode: 'GI 201',
    ueId: 'ue32',
    prompt:
      'Quelles propriétés définissent une relation d’équivalence ? Que forment ses classes d’équivalence ?',
    modelAnswer:
      'Une relation binaire interne R sur E est une relation d’équivalence si elle est réflexive (xRx), symétrique (xRy ⇒ yRx) et transitive (xRy et yRz ⇒ xRz). Ses classes d’équivalence ne sont jamais vides, sont deux à deux disjointes lorsqu’elles sont distinctes et leur réunion est égale à E : elles forment donc une partition de E (et leur ensemble forme l’ensemble quotient E/R).',
    keyConcepts: [
      { label: 'Réflexive, symétrique, transitive', keywords: ['reflexive', 'symetrique', 'transitive'] },
      { label: 'Classes formant une partition', keywords: ['partition', 'disjoint', 'union', 'non vide'] },
      { label: 'Ensemble quotient', keywords: ['quotient', 'e/r', 'classe'] },
    ],
  },
  {
    id: 'qro-gi201-8',
    subjectCode: 'GI 201',
    ueId: 'ue32',
    prompt:
      'Quelle propriété remplace la symétrie pour une relation d’ordre ? Distinguez ordre total et ordre partiel et définissez le diagramme de Hasse.',
    modelAnswer:
      'Une relation d’ordre est réflexive, transitive et antisymétrique (xRy et yRx ⇒ x = y). Elle est totale si deux éléments quelconques sont toujours comparables (x ≤ y ou y ≤ x), et partielle sinon (comme la divisibilité ou l’inclusion). Le diagramme de Hasse représente un ordre fini en supprimant les boucles (réflexivité) et les flèches déductibles par transitivité.',
    keyConcepts: [
      { label: 'Antisymétrie', keywords: ['antisymetrique', 'antisymetrie', 'x = y'] },
      { label: 'Ordre total vs partiel', keywords: ['total', 'partiel', 'comparable', 'inclusion', 'divise'] },
      { label: 'Diagramme de Hasse', keywords: ['hasse', 'boucle', 'transitivite', 'supprimer'] },
    ],
  },
  {
    id: 'qro-gi201-9',
    subjectCode: 'GI 201',
    ueId: 'ue32',
    prompt:
      'Expliquez comment un variant de boucle sur un ordre bien fondé permet de prouver la terminaison d’un algorithme itératif.',
    modelAnswer:
      'Un ensemble ordonné est bien fondé s’il n’admet aucune suite infinie strictement décroissante (ex. (ℕ, ≤)). Un variant de boucle associe à l’état de l’algorithme un élément de cet ensemble qui décroît strictement à chaque itération. Comme on ne peut pas décroître indéfiniment, la boucle doit obligatoirement s’arrêter après un nombre fini d’étapes.',
    keyConcepts: [
      { label: 'Ordre bien fondé (pas de descente infinie)', keywords: ['bien fonde', 'infinie', 'decroissante', 'minimal'] },
      { label: 'Variant strictement décroissant', keywords: ['variant', 'decroit', 'strictement', 'iteration'] },
      { label: 'Garantie de terminaison', keywords: ['terminaison', 'arret', 'nombre fini', 'boucle'] },
    ],
  },
  {
    id: 'qro-gi201-10',
    subjectCode: 'GI 201',
    ueId: 'ue32',
    prompt:
      'Énoncez le lemme des poignées de main ainsi que le théorème d’Euler caractérisant l’existence d’un cycle eulérien et d’une chaîne eulérienne dans un graphe non orienté connexe.',
    modelAnswer:
      'Le lemme des poignées de main indique que ∑ d(s) = 2|A| (donc le nombre de sommets de degré impair est toujours pair). Un graphe non orienté connexe admet un cycle eulérien (passant exactement une fois par chaque arête et revenant au départ) si et seulement si tous ses sommets sont de degré pair ; il admet une chaîne eulérienne (sans retour) si et seulement si exactement deux sommets sont de degré impair.',
    keyConcepts: [
      { label: 'Somme des degrés = 2|A|', keywords: ['somme', 'degre', '2|a|', 'double', 'pair'] },
      { label: 'Cycle eulérien : tous degrés pairs', keywords: ['cycle', 'eulerien', 'tous', 'degre pair'] },
      { label: 'Chaîne eulérienne : 2 sommets impairs', keywords: ['chaine', 'deux sommets', '2 sommets', 'impair'] },
    ],
  },

  // ======================== GI 202 — Méthodes Numériques (10) ========================
  {
    id: 'qro-gi202-1',
    subjectCode: 'GI 202',
    ueId: 'ue32',
    prompt:
      'Expliquez les trois grandes sources d’erreurs en analyse numérique et définissez la stabilité d’une méthode.',
    modelAnswer:
      'Les erreurs proviennent de : 1) la modélisation (simplifications lors de la mise en équations), 2) la représentation / arrondi (nombre fini de chiffres en machine), et 3) la troncature (arrêt d’un développement infini comme Taylor à un rang fini). Une méthode est stable (et le problème bien conditionné) si de petites perturbations des données n’entraînent que de petites variations de la solution sans amplification des erreurs.',
    keyConcepts: [
      { label: 'Modélisation / arrondi / troncature', keywords: ['modelisation', 'arrondi', 'troncature', 'taylor'] },
      { label: 'Stabilité : non-amplification', keywords: ['stabilite', 'stable', 'petite', 'amplifi', 'voisin'] },
      { label: 'Conditionnement', keywords: ['conditionne', 'conditionnement', 'perturbation'] },
    ],
  },
  {
    id: 'qro-gi202-2',
    subjectCode: 'GI 202',
    ueId: 'ue32',
    prompt:
      'Comparez l’interpolation polynomiale et l’approximation au sens des moindres carrés.',
    modelAnswer:
      'L’interpolation cherche une fonction (souvent un polynôme unique P_n de degré ≤ n pour n+1 nœuds distincts) qui passe exactement par tous les points donnés : P_n(x_i) = y_i. L’approximation par les moindres carrés est privilégiée lorsque les données sont nombreuses ou bruitées : elle minimise la somme des carrés des écarts ∑ |y_i − f(x_i)|² sans exiger de passer exactement par chaque point.',
    keyConcepts: [
      { label: 'Interpolation passe exactement par les points', keywords: ['interpolation', 'exactement', 'noeud', 'p(xi) = yi', 'unique'] },
      { label: 'Moindres carrés : données bruitées/nombreuses', keywords: ['moindres carres', 'bruite', 'nombreu', 'tendance', 'regression'] },
      { label: 'Minimiser somme des carrés des écarts', keywords: ['minimise', 'somme', 'carre', 'ecart', 'residu'] },
    ],
  },
  {
    id: 'qro-gi202-3',
    subjectCode: 'GI 202',
    ueId: 'ue32',
    prompt:
      'Quel avantage pratique la méthode d’interpolation de Newton (différences divisées) présente-t-elle par rapport à celle de Lagrange ?',
    modelAnswer:
      'Avec Lagrange, ajouter un nouveau point d’interpolation oblige à recalculer l’ensemble des polynômes de base L_i. Avec la base de Newton, on conserve tous les termes déjà calculés et il suffit d’ajouter une nouvelle colonne au tableau des différences divisées et un terme supplémentaire a_{n+1} ω_{n+1}(x) ; de plus, l’évaluation est efficace avec le schéma de Horner.',
    keyConcepts: [
      { label: 'Lagrange oblige à tout recalculer', keywords: ['lagrange', 'recalculer', 'base', 'nouveau point'] },
      { label: 'Newton progressif / différences divisées', keywords: ['newton', 'differences divisees', 'ajouter', 'conserver', 'progressif'] },
      { label: 'Évaluation par Horner', keywords: ['horner', 'efficace', 'emboite'] },
    ],
  },
  {
    id: 'qro-gi202-4',
    subjectCode: 'GI 202',
    ueId: 'ue32',
    prompt:
      'Pourquoi utilise-t-on des splines cubiques plutôt qu’un polynôme d’interpolation global de haut degré ?',
    modelAnswer:
      'Un polynôme global de degré élevé peut fortement osciller aux bords de l’intervalle (effet Runge) et mal représenter des fonctions raides. Une spline cubique découpe [a, b] en sous-intervalles et ajuste un polynôme de degré 3 par morceaux en imposant la continuité de la fonction, de sa dérivée première et de sa dérivée seconde aux nœuds intérieurs (classe C²), assurant une courbe lisse et stable.',
    keyConcepts: [
      { label: 'Éviter l’effet Runge / oscillations', keywords: ['runge', 'oscillation', 'haut degre', 'global'] },
      { label: 'Polynômes cubiques par morceaux', keywords: ['morceaux', 'degre 3', 'sous-intervalle', 'cubique'] },
      { label: 'Continuité C² (S, S′, S″)', keywords: ['continuite', 'derivee premiere', 'derivee seconde', 'c2', 'lisse'] },
    ],
  },
  {
    id: 'qro-gi202-5',
    subjectCode: 'GI 202',
    ueId: 'ue32',
    prompt:
      'Comparez les ordres de précision (degré d’exactitude et ordre de l’erreur globale) des méthodes des rectangles, des trapèzes et de Simpson.',
    modelAnswer:
      'La méthode des rectangles (à gauche ou à droite) approche f par une constante par morceaux : erreur globale en O(h) (exacte sur les polynômes de degré 0). La méthode des trapèzes utilise une interpolation linéaire : erreur globale en O(h²) (exacte jusqu’au degré 1). La méthode de Simpson (n pair) utilise des paraboles : erreur globale en O(h⁴) (exacte jusqu’au degré 3).',
    keyConcepts: [
      { label: 'Rectangles : O(h), degré 0', keywords: ['rectangle', 'o(h)', 'constante', 'degre 0'] },
      { label: 'Trapèzes : O(h²), degré 1', keywords: ['trapeze', 'h2', 'o(h2)', 'lineaire', 'degre 1'] },
      { label: 'Simpson : O(h⁴), degré 3', keywords: ['simpson', 'h4', 'o(h4)', 'quadratique', 'parabole', 'degre 3', 'pair'] },
    ],
  },
  {
    id: 'qro-gi202-6',
    subjectCode: 'GI 202',
    ueId: 'ue32',
    prompt:
      'Expliquez le principe de la quadrature de Gauss à 2 points et comparez son degré de précision avec la méthode du trapèze.',
    modelAnswer:
      'Contrairement aux formules de Newton-Cotes dont les nœuds sont fixés et équidistants, la quadrature de Gauss choisit de façon optimale à la fois les nœuds t_k et les poids w_k sur [−1, 1]. À 2 points, elle s’écrit g(−1/√3) + g(1/√3) et atteint un degré de précision de 3, contre seulement 1 pour le trapèze à 2 évaluations.',
    keyConcepts: [
      { label: 'Choix optimal nœuds + poids', keywords: ['optimal', 'noeud', 'poids', 'gauss'] },
      { label: 'Formule à 2 points sur [−1, 1]', keywords: ['1/racine(3)', 'racine de 3', 'sqrt(3)', '-1', '1'] },
      { label: 'Degré 3 vs 1 pour le trapèze', keywords: ['degre 3', 'precision 3', 'trapeze', 'degre 1'] },
    ],
  },
  {
    id: 'qro-gi202-7',
    subjectCode: 'GI 202',
    ueId: 'ue32',
    prompt:
      'Expliquez le principe de l’élimination de Gauss et l’intérêt de la factorisation A = LU (avec L à diagonale unitaire).',
    modelAnswer:
      'L’élimination de Gauss transforme le système Ax = b en un système triangulaire supérieur équivalent par opérations élémentaires (L_i ← L_i − (a_{ik}/a_{kk}) L_k) avec des pivots non nuls, puis résout par remontée. La factorisation LU décompose A en triangulaire inférieure L (diagonale égale à 1 pour l’unicité) et supérieure U : pour résoudre plusieurs systèmes avec la même matrice A et différents b, on résout simplement Ly = b puis Ux = y, et det(A) = ∏ u_{kk}.',
    keyConcepts: [
      { label: 'Triangularisation et pivot', keywords: ['triangulaire', 'pivot', 'remontee', 'gauss', 'elimination'] },
      { label: 'A = LU unique si diag(L) = 1', keywords: ['lu', 'diagonale', 'unite', 'unicite', 'ly = b', 'ux = y'] },
      { label: 'Calcul économique du déterminant / plusieurs b', keywords: ['determinant', 'plusieurs', 'second membre', 'produit'] },
    ],
  },
  {
    id: 'qro-gi202-8',
    subjectCode: 'GI 202',
    ueId: 'ue32',
    prompt:
      'Quelle est la différence fondamentale entre les méthodes itératives de Jacobi et de Gauss-Seidel pour résoudre Ax = b, et donnez une condition suffisante de convergence.',
    modelAnswer:
      'En décomposant A = D − E − F : Jacobi (M = D, N = E + F) calcule toutes les composantes de x^{(k+1)} uniquement à partir du vecteur précédent x^{(k)}. Gauss-Seidel (M = D − E, N = F) réutilise immédiatement les composantes de x^{(k+1)} déjà calculées. Les deux convergent si A est à diagonale strictement dominante (|a_{ii}| > ∑_{j≠i} |a_{ij}|), ou si le rayon spectral ρ(C) < 1 (CNS).',
    keyConcepts: [
      { label: 'Jacobi utilise uniquement x^(k)', keywords: ['jacobi', 'precedent', 'd', 'e+f'] },
      { label: 'Gauss-Seidel réutilise x^(k+1)', keywords: ['gauss-seidel', 'immediatement', 'deja calcule', 'd-e'] },
      { label: 'Diagonale dominante / rayon spectral < 1', keywords: ['diagonale', 'dominante', 'rayon spectral', '< 1'] },
    ],
  },
  {
    id: 'qro-gi202-9',
    subjectCode: 'GI 202',
    ueId: 'ue32',
    prompt:
      'Comparez la méthode de dichotomie et la méthode de Newton-Raphson pour résoudre f(x) = 0 (hypotheses, formule, convergence).',
    modelAnswer:
      'La dichotomie suppose f continue avec f(a)f(b) < 0, divise l’intervalle par 2 à chaque pas (l_k = (b − a)/2^k) : elle est robuste et garantie de converger mais lente (sans dérivée). Newton-Raphson utilise la tangente x_{n+1} = x_n − f(x_n)/f′(x_n) : sa convergence est quadratique (très rapide) près de la racine si f′(x*) ≠ 0, mais elle exige le calcul de f′ et un bon choix de x₀.',
    keyConcepts: [
      { label: 'Dichotomie : changement de signe, robuste, lente', keywords: ['dichotomie', 'signe', 'milieu', 'divise par 2', 'robuste', 'lente'] },
      { label: 'Newton : tangente et formule', keywords: ['newton', 'derivee', 'tangente', 'f(xn)/f'] },
      { label: 'Convergence quadratique et choix de x₀', keywords: ['quadratique', 'rapide', 'x0', 'proche'] },
    ],
  },
  {
    id: 'qro-gi202-10',
    subjectCode: 'GI 202',
    ueId: 'ue32',
    prompt:
      'Distinguez le schéma d’Euler explicite du schéma d’Euler implicite et donnez le principe de la méthode de Runge-Kutta d’ordre 4 (RK4).',
    modelAnswer:
      'Pour y′ = f(t, y) : Euler explicite y_{n+1} = y_n + h f(t_n, y_n) est simple et d’ordre 1 (calcul direct via rectangle à gauche). Euler implicite (rétrograde) y_{n+1} = y_n + h f(t_{n+1}, y_{n+1}) exige de résoudre une équation à chaque pas (plus stable). RK4 combine quatre pentes pondérées (K₁ + 2K₂ + 2K₃ + K₄)/6 pour atteindre l’ordre 4 avec une grande précision sans calculer de dérivées supérieures.',
    keyConcepts: [
      { label: 'Euler explicite : calcul direct', keywords: ['explicite', 'yn + h', 'gauche', 'ordre 1'] },
      { label: 'Euler implicite : équation à résoudre', keywords: ['implicite', 'retrograde', 'equation', 'stable'] },
      { label: 'RK4 : 4 pentes pondérées, ordre 4', keywords: ['rk4', 'runge-kutta', 'k1', 'k2', 'k3', 'k4', 'ordre 4', '1/6'] },
    ],
  },

  // ======================== GI 322B — Recherche Opérationnelle (10) ========================
  {
    id: 'qro-gi322b-1',
    subjectCode: 'GI 322B',
    ueId: 'ue32',
    prompt:
      'Quelle est la définition de la Recherche Opérationnelle (RO) et quels sont les trois composants d’un programme linéaire (PL) ?',
    modelAnswer:
      'La Recherche Opérationnelle utilise des modèles mathématiques et des algorithmes pour aider à la prise de décision optimale sous contraintes (allocation de ressources, logistique, réseaux). Un programme linéaire comporte : 1) les variables de décision (x_j), 2) la fonction objectif linéaire à maximiser ou minimiser (Z = c^T x), et 3) les contraintes linéaires (Ax ≤, =, ≥ b et non-négativité x_j ≥ 0).',
    keyConcepts: [
      { label: 'Aide à la décision / optimisation', keywords: ['decision', 'optimal', 'contrainte', 'ressource'] },
      { label: 'Variables de décision', keywords: ['variable', 'decision', 'non-negativite', 'positif'] },
      { label: 'Fonction objectif et contraintes linéaires', keywords: ['fonction objectif', 'maximiser', 'minimiser', 'contrainte', 'lineaire'] },
    ],
  },
  {
    id: 'qro-gi322b-2',
    subjectCode: 'GI 322B',
    ueId: 'ue32',
    prompt:
      'Quelle est la différence entre la forme canonique et la forme standard d’un programme linéaire, et quel est le rôle des variables d’écart ?',
    modelAnswer:
      'La forme canonique (en maximisation) écrit toutes les contraintes en inégalités ≤ avec variables ≥ 0. La forme standard transforme toutes les contraintes en égalités (=) avec membres de droite positifs ou nuls (b_i ≥ 0) afin d’appliquer le simplexe. On ajoute une variable d’écart s_i ≥ 0 dans une contrainte ≤ (et on retranche une variable d’excédent dans une contrainte ≥).',
    keyConcepts: [
      { label: 'Canonique : inégalités', keywords: ['canonique', 'inegalite', '<=', 'superieur'] },
      { label: 'Standard : égalités et b ≥ 0', keywords: ['standard', 'egalite', 'simplexe', 'b >= 0'] },
      { label: 'Variables d’écart / d’excédent', keywords: ['variable d ecart', 'ecart', 'excedent', 'slack'] },
    ],
  },
  {
    id: 'qro-gi322b-3',
    subjectCode: 'GI 322B',
    ueId: 'ue32',
    prompt:
      'Dans la méthode graphique en 2D, pourquoi l’optimum d’un programme linéaire se trouve-t-il sur un sommet du polyèdre réalisable ?',
    modelAnswer:
      'Le domaine réalisable est un polyèdre convexe défini par l’intersection de demi-plans. Les courbes de niveau de la fonction objectif linéaire sont des droites parallèles. En translatant cette droite dans le sens d’amélioration de Z jusqu’au dernier point de contact avec le polyèdre, elle touche nécessairement un sommet (ou une arête entière reliant deux sommets optimaux).',
    keyConcepts: [
      { label: 'Polyèdre / domaine convexe', keywords: ['convexe', 'polyedre', 'domaine realisable', 'demi-plan'] },
      { label: 'Droites de niveau parallèles', keywords: ['parallele', 'droite', 'niveau', 'iso-profit', 'translation'] },
      { label: 'Sommet ou arête optimale', keywords: ['sommet', 'extreme', 'arete', 'optimal'] },
    ],
  },
  {
    id: 'qro-gi322b-4',
    subjectCode: 'GI 322B',
    ueId: 'ue32',
    prompt:
      'Décrivez les règles de sélection de la variable entrante, de la variable sortante (règle du quotient minimal) et du critère d’arrêt dans le simplexe en maximisation.',
    modelAnswer:
      'On s’arrête lorsque tous les coûts réduits (coefficients hors base dans la ligne objectif Z) vérifient la condition d’optimalité (aucune amélioration possible de Z). Sinon : la variable entrante est la variable hors base présentant le meilleur coefficient d’amélioration (ex. plus négatif ou plus positif selon la convention de signe de Z). La variable sortante est choisie par le ratio minimal b_i / a_{ik} parmi les lignes où a_{ik} > 0 afin de préserver la réalisabilité (b_i ≥ 0).',
    keyConcepts: [
      { label: 'Critère d’arrêt / optimalité', keywords: ['arret', 'optimalite', 'amelioration', 'cout reduit'] },
      { label: 'Variable entrante (colonne pivot)', keywords: ['entrante', 'hors base', 'colonne pivot'] },
      { label: 'Variable sortante : ratio minimal b_i / a_ik > 0', keywords: ['sortante', 'ratio', 'quotient', 'minimal', 'positif', 'realisabilite'] },
    ],
  },
  {
    id: 'qro-gi322b-5',
    subjectCode: 'GI 322B',
    ueId: 'ue32',
    prompt:
      'Expliquez le rôle des variables artificielles et la différence entre la méthode du Grand M et celle en deux phases.',
    modelAnswer:
      'Lorsqu’une contrainte contient = ou ≥ (avec b_i > 0), il n’y a pas de solution de base initiale réalisable évidente ; on introduit donc des variables artificielles A_i ≥ 0 pour former la base de départ. La méthode du Grand M les pénalise dans Z avec un coût −M (max) ou +M (min) très grand. La méthode en deux phases résout d’abord une Phase I minimisant la somme des variables artificielles pour obtenir une base réalisable (si le min vaut 0), puis optimise le vrai Z en Phase II.',
    keyConcepts: [
      { label: 'Variables artificielles pour = ou ≥', keywords: ['artificielle', 'base initiale', 'egalite', '>='] },
      { label: 'Grand M : forte pénalité', keywords: ['grand m', 'penalite', 'tres grand', '-m', '+m'] },
      { label: 'Deux phases : Phase I puis Phase II', keywords: ['deux phases', 'phase 1', 'phase i', 'somme', 'zero'] },
    ],
  },
  {
    id: 'qro-gi322b-6',
    subjectCode: 'GI 322B',
    ueId: 'ue32',
    prompt:
      'Définissez le dual d’un programme linéaire primal et énoncez les théorèmes de dualité faible et forte (ainsi que la signification des prix duaux).',
    modelAnswer:
      'Tout primal de maximisation (max c^T x s.c. Ax ≤ b, x ≥ 0) admet un dual de minimisation (min b^T y s.c. A^T y ≥ c, y ≥ 0). Dualité faible : pour toute paire réalisable (x, y), c^T x ≤ b^T y. Dualité forte : si le primal possède un optimum fini x*, le dual en possède un y* et c^T x* = b^T y*. Les variables duales optimales y*_i (prix duaux / coûts marginaux) mesurent la variation de Z* si la ressource b_i augmente d’une unité.',
    keyConcepts: [
      { label: 'Symétrie primal max / dual min', keywords: ['dual', 'primal', 'minimisation', 'transposee', 'b^t'] },
      { label: 'Dualité faible et forte', keywords: ['dualite faible', 'dualite forte', 'egalite', 'inferieur'] },
      { label: 'Prix dual = valeur marginale ressource', keywords: ['prix dual', 'marginal', 'ombre', 'ressource', 'unite'] },
    ],
  },
  {
    id: 'qro-gi322b-7',
    subjectCode: 'GI 322B',
    ueId: 'ue32',
    prompt:
      'Dans un problème de transport équilibré à m sources et n destinations, combien y a-t-il de variables dans une solution de base réalisable ? Citez deux méthodes d’initialisation.',
    modelAnswer:
      'Un problème de transport est équilibré si la somme des offres égale la somme des demandes (∑ a_i = ∑ b_j). Une solution de base non dégénérée comporte exactement m + n − 1 variables de base (allocations positives sans cycle). On peut l’initialiser par la méthode du coin Nord-Ouest, la méthode du moindre coût (minimum de ligne/matrice) ou la méthode d’approximation de Vogel (pénalités / différences entre les deux plus petits coûts).',
    keyConcepts: [
      { label: 'Équilibre offre = demande', keywords: ['equilibre', 'offre', 'demande', 'egal'] },
      { label: 'm + n − 1 variables de base', keywords: ['m + n - 1', 'm+n-1', 'base', 'cycle'] },
      { label: 'Méthodes d’initialisation', keywords: ['nord-ouest', 'moindre cout', 'vogel', 'balas', 'penalite'] },
    ],
  },
  {
    id: 'qro-gi322b-8',
    subjectCode: 'GI 322B',
    ueId: 'ue32',
    prompt:
      'Comparez les algorithmes de Dijkstra et de Bellman-Ford pour la recherche du plus court chemin dans un graphe pondéré.',
    modelAnswer:
      'Dijkstra (glouton) trouve les plus courts chemins depuis une source unique uniquement si tous les poids d’arcs sont positifs ou nuls (w ≥ 0), avec une grande efficacité. Bellman-Ford relaxe tous les arcs jusqu’à |V| − 1 fois : il accepte les poids négatifs et permet en plus de détecter la présence d’un circuit absorbant (de poids total négatif) accessible depuis la source.',
    keyConcepts: [
      { label: 'Dijkstra : poids ≥ 0 uniquement', keywords: ['dijkstra', 'positif', 'nul', 'glouton'] },
      { label: 'Bellman-Ford : accepte poids négatifs', keywords: ['bellman', 'negatif', 'relaxe', 'v - 1'] },
      { label: 'Détection de circuit absorbant', keywords: ['circuit absorbant', 'cycle negatif', 'detecter'] },
    ],
  },
  {
    id: 'qro-gi322b-9',
    subjectCode: 'GI 322B',
    ueId: 'ue32',
    prompt:
      'Expliquez la différence entre un arbre couvrant de poids minimal (Kruskal / Prim) et un problème de flot maximal (Ford-Fulkerson).',
    modelAnswer:
      'Un arbre couvrant minimal (ACM) relie tous les sommets d’un graphe connexe non orienté sans cycle en minimisant la somme des poids des arêtes (Kruskal trie les arêtes ; Prim fait croître l’arbre depuis un sommet). Le flot maximal cherche la quantité maximale de flux acheminable d’une source s à un puits t dans un réseau de capacités ; le théorème flot-max / coupe-min garantit que la valeur du flot maximal égale la capacité de la coupe minimale.',
    keyConcepts: [
      { label: 'ACM : relier tous sommets sans cycle (Kruskal/Prim)', keywords: ['arbre couvrant', 'kruskal', 'prim', 'sans cycle', 'poids minimal'] },
      { label: 'Flot maximal source → puits', keywords: ['flot', 'source', 'puits', 'capacite', 'ford-fulkerson'] },
      { label: 'Théorème flot-max / coupe-min', keywords: ['coupe min', 'coupe minimale', 'flot max'] },
    ],
  },
  {
    id: 'qro-gi322b-10',
    subjectCode: 'GI 322B',
    ueId: 'ue32',
    prompt:
      'En ordonnancement de projet (méthode MPM / PERT), définissez la marge totale, la marge libre et le chemin critique.',
    modelAnswer:
      'La marge totale d’une tâche i est le retard maximal qu’elle peut prendre sans retarder la fin totale du projet (MT_i = AuPlusTard − AuPlusTot). La marge libre est le retard qu’elle peut subir sans retarder le début au plus tôt d’aucune tâche successeure. Une tâche est critique si sa marge totale vaut 0 ; le chemin critique est le plus long chemin reliant le début à la fin du projet et détermine sa durée minimale.',
    keyConcepts: [
      { label: 'Marge totale (fin du projet)', keywords: ['marge totale', 'fin du projet', 'tard', 'tot'] },
      { label: 'Marge libre (tâche suivante)', keywords: ['marge libre', 'successeur', 'suivante', 'debut au plus tot'] },
      { label: 'Chemin critique (marge nulle / durée min)', keywords: ['chemin critique', 'critique', 'marge nulle', '0', 'duree minimale'] },
    ],
  },
];
