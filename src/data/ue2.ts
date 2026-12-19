import type { Subject } from '../types/revision';

export const UE2_SUBJECTS: Subject[] = [
  {
    id: 'gi-201',
    code: 'GI 201',
    title: 'Mathématiques Discrètes',
    shortTitle: 'Maths Discrètes',
    ueId: 'ue32',
    ueCode: 'UE 2',
    credits: 4,
    hasLab: 'venn-graph',
    tagline: 'Ensembles, langages formels, fonctions, cardinalité, relations d’équivalence/ordre, induction et graphes (M. Sablik).',
    objectives: [
      'Manipuler les opérations ensemblistes, les lois de Morgan, le produit cartésien et les langages (Levi, Arden).',
      'Caractériser fonctions, applications, injections, surjections, bijections et fonctions caractéristiques.',
      'Appliquer le principe des tiroirs, le dénombrement et les critères de dénombrabilité/non-dénombrabilité.',
      'Analyser relations d’équivalence/ordre, induction/variants de boucle et propriétés des graphes (coloriage, Euler, Hamilton).',
    ],
    sections: [
      {
        id: 'gi201-s1',
        title: '1. Théorie des ensembles et opérations fondamentales',
        kind: 'cours',
        summary: 'Extension/compréhension, ensemble vide, paradoxe de Russell, inclusion, P(A), lois de Morgan et produit cartésien.',
        blocks: [
          {
            kind: 'list',
            title: 'Définitions clés (Chapitre I)',
            items: [
              'Un ensemble est une collection d’objets deux à deux distincts définie en extension (liste explicite) ou en compréhension (propriété caractéristique).',
              'L’ensemble vide ∅ ne contient aucun élément, alors que {∅} contient un élément (l’ensemble vide). Le paradoxe de Russell exclut l’« ensemble de tous les ensembles ».',
              'Inclusion : A ⊆ B si ∀x, x ∈ A ⇒ x ∈ B. L’égalité A = B équivaut à A ⊆ B et B ⊆ A.',
              'L’ensemble des parties P(A) regroupe tous les sous-ensembles de A ; en particulier P(∅) = {∅}.',
              'Différence symétrique : A Δ B = (A ∪ B) \\ (A ∩ B).',
              'Le produit cartésien A × B est l’ensemble des couples ordonnés (a, b) ; ex. codage couleur RGB dans [0; 255]³.',
            ],
          },
          {
            kind: 'formula',
            title: 'Lois de Morgan et involution',
            formula: '¬(A ∩ B) = ¬A ∪ ¬B    ;    ¬(A ∪ B) = ¬A ∩ ¬B    ;    ¬(¬A) = A',
          },
          {
            kind: 'diagram',
            title: 'Représentation ensembliste par diagramme de Venn',
            diagramId: 'venn-languages',
          },
        ],
      },
      {
        id: 'gi201-s2',
        title: '2. Alphabets, mots et langages formels',
        kind: 'cours',
        summary: 'Mots sur un alphabet fini, mot vide ε, distance d’édition, Lemme de Levi, fermeture de Kleene et Lemme d’Arden.',
        blocks: [
          {
            kind: 'list',
            title: 'Vocabulaire des mots et des langages (Chapitre II)',
            items: [
              'Un mot sur un alphabet fini A est une suite finie de lettres ; ε désigne le mot vide de longueur 0.',
              'A* est l’ensemble de tous les mots sur A ; A+ = A* \\ {ε} exclut le mot vide.',
              'Concaténation : u·v a pour longueur |u| + |v|. Puissance : u⁰ = ε et uⁿ⁺¹ = u·uⁿ.',
              'v est préfixe de u si ∃w, u = v·w ; v est suffixe de u si ∃w, u = w·v.',
              'La distance d’édition compte le nombre minimal d’insertions/suppressions pour transformer u en v (principe utilisé par l’utilitaire Unix diff).',
              'Un langage L est une partie de A*. Sa fermeture de Kleene est L* = ⋃ₙ≥₀ Lⁿ et L+ = ⋃ₙ≥₁ Lⁿ.',
            ],
          },
          {
            kind: 'formula',
            title: 'Lemme de Levi et Lemme d’Arden',
            formula: 'Levi : uv = zt ⇒ ∃w ∈ A*, (u = zw ∧ t = wy) ou (z = uw ∧ v = wt)  (simplification gauche/droite)\nArden : si ε ∉ M, l’équation X = M·X ∪ N a pour unique solution X = M*·N',
          },
        ],
      },
      {
        id: 'gi201-s3',
        title: '3. Fonctions, applications et fonction caractéristique',
        kind: 'cours',
        summary: 'Domaine, image, composition, injection/surjection/bijection, réciproque et fonction caractéristique.',
        blocks: [
          {
            kind: 'list',
            title: 'Définitions et propriétés (Chapitre III)',
            items: [
              'Une fonction f : E → F associe à tout x ∈ E au plus une image y ∈ F ; c’est une application lorsque Dom(f) = E.',
              'Exemple corrigé : pour G_f = {(1, a), (2, c), (4, a)} avec E = {1,2,3,4} et F = {a,b,c}, on a Dom(f) = {1, 2, 4} et Im(f) = {a, c}.',
              'Modes de représentation : table de valeurs, codage ASCII, diagramme de Venn, formule algébrique, courbe ou algorithme.',
              'La composition g ∘ f est associative mais non commutative en général. Si f et g sont bijectives, (g ∘ f)⁻¹ = f⁻¹ ∘ g⁻¹.',
              'Applications singulières : identité Id_A, injection canonique (A ⊆ B) et projection canonique π_i.',
              'Une fonction est injective si tout y ∈ F a au plus un antécédent, surjective si tout y ∈ F a au moins un antécédent, et bijective si elle est une application injective et surjective.',
              'La fonction caractéristique 1_A : Ω → {0, 1} vaut 1 si x ∈ A et 0 sinon : 1_{A∩B} = 1_A·1_B, 1_{A∪B} = 1_A + 1_B − 1_{A∩B}, 1_{¬A} = 1 − 1_A.',
            ],
          },
        ],
      },
      {
        id: 'gi201-s4',
        title: '4. Cardinalité, dénombrement et ensembles infinis',
        kind: 'cours',
        summary: 'Équipotence, principe des tiroirs, inclusion-exclusion, arrangements/combinaisons, dénombrabilité et argument diagonal.',
        blocks: [
          {
            kind: 'table',
            title: 'Formules de dénombrement (Chapitre IV)',
            table: {
              headers: ['Situation (p choix parmi n)', 'Ordre pris en compte ?', 'Répétitions ?', 'Formule'],
              rows: [
                ['Permutation (p = n)', 'Oui', 'Non', 'n!'],
                ['Arrangement sans répétition', 'Oui', 'Non', 'A_n^p = n! / (n − p)!'],
                ['Arrangement avec répétition', 'Oui', 'Oui', 'n^p   (applications : Card(F^E))'],
                ['Combinaison sans répétition', 'Non', 'Non', 'C_n^p = n! / (p!(n − p)!)'],
                ['Combinaison avec répétition', 'Non', 'Oui', 'K_n^p = C_{n+p−1}^p'],
              ],
            },
          },
          {
            kind: 'list',
            title: 'Tiroirs, inclusion-exclusion et infinis',
            items: [
              'Principe des tiroirs généralisé : si Card(E) > k · Card(F), alors au moins une valeur de f : E → F est prise au moins k + 1 fois.',
              'Inclusion-exclusion (2 ensembles) : Card(A ∪ B) = Card(A) + Card(B) − Card(A ∩ B).',
              'Identités binomiales : C_{n+1}^{p+1} = C_n^p + C_n^{p+1} (Pascal) et (a + b)ⁿ = ∑ C_n^k a^k b^{n−k}.',
              'Un ensemble est dénombrable s’il est fini ou en bijection avec ℕ (ex. ℤ, ℕ², ℚ). Fonction de couplage de Cantor : (p, q) ↦ p + (p+q)(p+q+1)/2.',
              'Critères de dénombrabilité : existence d’une injection X → ℕ, d’une surjection ℕ → X, ou réunion dénombrable d’ensembles dénombrables.',
              'Ensembles non dénombrables : P(E) n’est jamais équipotent à E ; [0, 1[, ℝ et ℝ \\ ℚ ne sont pas dénombrables (argument diagonal de Cantor).',
              'Cantor-Schröder-Bernstein : deux injections A → B et B → A impliquent l’existence d’une bijection entre A et B.',
            ],
          },
        ],
      },
      {
        id: 'gi201-s5',
        title: '5. Relations d’équivalence et relations d’ordre',
        kind: 'cours',
        summary: 'Propriétés binaires, classes d’équivalence, ensemble quotient, diagramme de Hasse et bornes.',
        blocks: [
          {
            kind: 'list',
            title: 'Relations binaires et équivalence (Chapitre V)',
            items: [
              'Une relation interne sur E se représente par matrice booléenne, diagramme sagittal ou graphe orienté.',
              'Propriétés : réflexive (∀x, xRx), symétrique (xRy ⇒ yRx), transitive (xRy ∧ yRz ⇒ xRz), antisymétrique (xRy ∧ yRx ⇒ x = y).',
              'Une relation d’équivalence est réflexive, symétrique et transitive (ex. congruence modulo n sur ℤ).',
              'Ses classes d’équivalence sont non vides, deux à deux disjointes et forment une partition de E ; leur ensemble est l’ensemble quotient E/R (ex. ℤ/4ℤ).',
            ],
          },
          {
            kind: 'list',
            title: 'Relations d’ordre et bornes (Chapitre VI.1–VI.2)',
            items: [
              'Une relation d’ordre est réflexive, transitive et antisymétrique (ex. ≤ sur ℝ, divisibilité | sur ℕ*, inclusion ⊆ sur P(E), préfixe sur A*, ordre lexicographique).',
              'L’ordre est total si deux éléments quelconques sont toujours comparables ; sinon il est partiel.',
              'Le diagramme de Hasse simplifie la représentation en supprimant les boucles (réflexivité) et les arcs déduits par transitivité.',
              'inf(A) est le plus grand des minorants ; sup(A) est le plus petit des majorants.',
            ],
          },
        ],
      },
      {
        id: 'gi201-s6',
        title: '6. Ordre bien fondé, induction et langages rationnels',
        kind: 'cours',
        summary: 'Terminaison d’algorithmes par variant de boucle, récurrence généralisée, mots de Dyck et langages rationnels.',
        blocks: [
          {
            kind: 'list',
            title: 'Terminaison, récurrence et définitions inductives (Chapitre VI.3)',
            items: [
              'Un ordre est bien fondé s’il n’existe pas de suite infinie strictement décroissante (ex. (ℕ, ≤)).',
              'Un variant de boucle à valeurs dans un ordre bien fondé qui décroît strictement à chaque itération garantit la terminaison (ex. paramètre b dans l’algorithme d’Euclide).',
              'Le principe de récurrence (et récurrence généralisée) s’étend à tout ordre bien fondé (principe d’induction).',
              'Une définition inductive combine une base B et des opérations de fermeture (ex. mots binaires, mots de Dyck ψ(u, v) = 0u1v).',
              'Les langages rationnels sont engendrés inductivement à partir de ∅, {ε} et {a} par union, concaténation et fermeture de Kleene (applications : grep, analyse lexicale).',
            ],
          },
        ],
      },
      {
        id: 'gi201-s7',
        title: '7. Théorie des graphes, coloriage, Euler et Hamilton',
        kind: 'cours',
        summary: 'Degrés, poignée de main, classes de graphes, χ(G), Welsh-Powell, complexité P/NP, théorème des 4 couleurs, Euler et Hamilton.',
        blocks: [
          {
            kind: 'list',
            title: 'Structure, degrés et classes classiques (Chapitre VII)',
            items: [
              'Un graphe simple est non orienté, sans boucle ni arêtes multiples ; son ordre est |S| et sa taille est |A|.',
              'Lemme de la poignée de main : ∑ d(s) = 2|A| (non orienté) et ∑ d+(s) = ∑ d−(s) = |A| (orienté). Le nombre de sommets de degré impair est toujours pair.',
              'Classes : isolé I_n, cyclique C_n, complet K_n, biparti complet K_{n,m}, planaire (sans croisements d’arêtes), arbre.',
            ],
          },
          {
            kind: 'table',
            title: 'Nombre chromatique χ(G) et caractérisation d’Euler',
            table: {
              headers: ['Notion', 'Résultat du cours'],
              rows: [
                ['χ(I_n) / χ(K_n)', 'χ(I_n) = 1 ; χ(K_n) = n'],
                ['χ(C_n)', '2 si n est pair ; 3 si n est impair'],
                ['Graphe biparti / arbre (≥ 1 arête)', 'χ(G) = 2'],
                ['Borne supérieure (Welsh-Powell)', 'χ(G) ≤ Δ(G) + 1 (complexité gloutonne O(Δ|S|))'],
                ['Théorème des 4 couleurs', 'Tout graphe planaire est 4-coloriable (χ(G) ≤ 4)'],
                ['Cycle / chaîne eulérienne (non orienté connexe)', 'Tous degrés pairs ⇔ cycle ; exactement 2 degrés impairs ⇔ chaîne'],
                ['Circuit / chemin eulérien (orienté fort. connexe)', 'd+ = d− partout ⇔ circuit ; 2 sommets |d+ − d−| = 1 ⇔ chemin'],
                ['Complexité & Hamilton', '3-coloriage et recherche de cycle/chaîne hamiltonienne sont NP-complets (P ⊆ NP ⊆ Exp)'],
              ],
            },
          },
          {
            kind: 'diagram',
            title: 'Illustration d’un multigraphe de synthèse',
            diagramId: 'multigraph-gi321',
          },
        ],
      },
    ],
  },
  {
    id: 'gi-202',
    code: 'GI 202',
    title: 'Méthodes Numériques',
    shortTitle: 'Méthodes Numériques',
    ueId: 'ue32',
    ueCode: 'UE 2',
    credits: 4,
    hasLab: 'dichotomy-ieee',
    tagline: 'Erreurs numériques, interpolation/splines, quadrature, systèmes linéaires, racines non linéaires et EDO (S. Bowong).',
    objectives: [
      'Quantifier erreurs d’arrondi/troncature, ordre O(h^k), stabilité et conditionnement d’un problème.',
      'Construire des polynômes de Lagrange/Newton, splines cubiques et ajustements aux moindres carrés.',
      'Approcher intégrales (rectangle, trapèze, Simpson, Gauss) et résoudre systèmes linéaires (Gauss, LU, Cholesky, Jacobi, Gauss-Seidel).',
      'Résoudre f(x) = 0 (dichotomie, point fixe, Newton, sécante), EDO (Euler, RK2, RK4) et dérivées par différences finies.',
    ],
    sections: [
      {
        id: 'gi202-s1',
        title: '1. Erreurs numériques, précision et accidents célèbres',
        kind: 'cours',
        summary: 'Erreurs de modélisation, arrondi, troncature (Taylor), ordre O(h^k), stabilité et leçons de Patriot et Ariane 5.',
        blocks: [
          {
            kind: 'list',
            title: 'Sources d’erreurs et notions de base',
            items: [
              'Trois sources majeures d’erreurs : modélisation (simplifications), arrondi (représentation finie en machine) et troncature (coupure d’un développement de Taylor).',
              'Un problème est bien conditionné et une méthode est stable si de petites perturbations des données n’entraînent que de petites variations du résultat.',
              'Notation asymptotique : E(h) = O(h^k) au voisinage de 0 s’il existe C > 0 tel que |E(h)| < C|h|^k.',
              'La discrétisation remplace un problème continu (dérivées, intégrales) par un problème discret résoluble par algorithme structuré.',
            ],
          },
          {
            kind: 'callout',
            callout: {
              tone: 'warning',
              text: 'Accidents dus aux erreurs numériques cités en cours : missile Patriot (1991, dérive de 0,34 s par arrondi causant la mort de 28 soldats) et fusée Ariane 5 (1996, dépassement de registre d’environ 500 millions de dollars).',
            },
          },
        ],
      },
      {
        id: 'gi202-s2',
        title: '2. Interpolation polynomiale, splines et moindres carrés',
        kind: 'cours',
        summary: 'Lagrange, Newton (différences divisées, Horner), splines cubiques C² et régression aux moindres carrés.',
        blocks: [
          {
            kind: 'formula',
            title: 'Lagrange, erreur d’interpolation et spline cubique',
            formula: 'P_n(x) = ∑ y_i L_i(x),   L_i(x) = ∏_{j≠i} (x − x_j)/(x_i − x_j)\nE_n(x) = f^(n+1)(ξ)/(n+1)! · ∏(x − x_i)\nSpline cubique serrée (clamped) : max |f(x) − s(x)| ≤ (5M / 384) · max (x_{i+1} − x_i)⁴',
          },
          {
            kind: 'list',
            title: 'Newton, splines et moindres carrés',
            items: [
              'La base de Newton utilise les différences divisées récursives et s’évalue efficacement par le schéma de Horner ; l’ajout d’un point ne force pas à tout recalculer.',
              'Les splines cubiques (degré 3 sur chaque [x_i, x_{i+1}], de classe C²) évitent l’effet de Runge des polynômes de haut degré : spline naturelle (S″(x₀) = S″(x_n) = 0) ou clamped (S′ fixées aux bornes).',
              'La méthode des moindres carrés minimise ∑[y_k − f(x_k)]² sans forcer le passage exact par chaque point bruité (droite deg 1, polynôme deg m, ou modèle exponentiel y = Ae^{cx} linéarisé par logarithme).',
              'Correction de coquille du support (slide 117) : dans le tableau quadratique aux abscisses 7 à 13, la ligne k = 3 correspond à x_k = 10 (et non 19).',
            ],
          },
        ],
      },
      {
        id: 'gi202-s3',
        title: '3. Intégration numérique (quadrature)',
        kind: 'cours',
        summary: 'Degré d’exactitude, formules de Newton-Côtes (rectangle gauche/droite, trapèze, Simpson) et quadratures de Gauss.',
        blocks: [
          {
            kind: 'table',
            title: 'Comparaison des méthodes de quadrature sur [a, b] (h = (b − a)/n)',
            table: {
              headers: ['Méthode', 'Degré d’exactitude', 'Borne d’erreur globale'],
              rows: [
                ['Rectangle à gauche / à droite', '0', '≤ (b − a) h M₁ / 2'],
                ['Trapèze composite', '1', '≤ (b − a) h² M₂ / 12'],
                ['Simpson composite (n pair)', '3', '≤ (b − a) h⁴ M₄ / 180'],
                ['Gauss à 1 point (sur [-1, 1] : 2g(0))', '1 (point milieu)', 'Optimale pour 1 évaluation'],
                ['Gauss à 2 points (g(-1/√3) + g(1/√3))', '3', 'Optimale pour 2 évaluations'],
              ],
            },
          },
          {
            kind: 'callout',
            callout: {
              tone: 'tip',
              text: 'Note de rigueur (slide 143) : la formule composite h(f(b) + ∑_{k=1}^{n−1} f(x_k)) est bien celle du rectangle à droite (le texte du slide mentionne par erreur « gauche »).',
            },
          },
        ],
      },
      {
        id: 'gi202-s4',
        title: '4. Résolution des systèmes linéaires Ax = b',
        kind: 'cours',
        summary: 'Méthodes directes (Gauss, LU Doolittle, Cholesky, LDL^T), itératives (Jacobi, Gauss-Seidel), rayon spectral et conditionnement.',
        blocks: [
          {
            kind: 'list',
            title: 'Méthodes directes',
            items: [
              'Systèmes triangulaires : descente (triangulaire inférieure) et remontée (triangulaire supérieure).',
              'Pivot de Gauss : triangularisation par élimination a_{ij} ← a_{ij} − (a_{ik}/a_{kk}) a_{kj} et b_i ← b_i − (a_{ik}/a_{kk}) b_k (attention : bien soustraire « − », coquille « + » corrigée des slides 209/211).',
              'Factorisation LU (Doolittle) : A = LU avec l_{ii} = 1 (unicité si pivots non nuls) ; résolution en deux systèmes Ly = b puis Ux = y, et det(A) = ∏ a_{kk}^(k).',
              'Factorisation de Cholesky : pour A symétrique définie positive (SDP), A = BB^T avec B triangulaire inférieure à diagonale positive ; LDL^T évite les racines carrées.',
            ],
          },
          {
            kind: 'list',
            title: 'Méthodes itératives (splitting A = M − N)',
            items: [
              'Décomposition matricielle correcte : A = D − E − F (D diagonale, E triangulaire inférieure de −A, F triangulaire supérieure de −A ; coquille D − E − E corrigée slide 233).',
              'Jacobi : M = D et N = E + F (chaque composante x_i^(k+1) utilise uniquement l’itération précédente x^(k)).',
              'Gauss-Seidel : M = D − E et N = F (réutilise immédiatement les composantes x_j^(k+1) déjà calculées ; correction de l’étiquette slide 248).',
              'Convergence : ||C|| < 1 est suffisante ; si A est à diagonale strictement dominante (|a_{ii}| > ∑_{j≠i} |a_{ij}|), Jacobi et Gauss-Seidel convergent ; si A est SDP, Gauss-Seidel converge. CNS : rayon spectral ρ(C) < 1.',
            ],
          },
          {
            kind: 'formula',
            title: 'Normes, rayon spectral et conditionnement',
            formula: 'ρ(A) = max |λ_i|   ;   χ(A) = ||A|| · ||A⁻¹||   ;   χ₂(A) = max|λ_i| / min|λ_i| (si A symétrique)\n||δx|| / ||x|| ≤ χ(A) · ||δb|| / ||b||',
          },
          {
            kind: 'callout',
            callout: {
              tone: 'info',
              text: 'Correction slide 266 : dans l’exemple de système mal conditionné (χ_∞ = 4488), la perturbation relative vaut ||δb||_∞ / ||b||_∞ = 3 × 10⁻³ (et non 3 × 10³).',
            },
          },
        ],
      },
      {
        id: 'gi202-s5',
        title: '5. Équations non linéaires, EDO et dérivation numérique',
        kind: 'cours',
        summary: 'Dichotomie, point fixe, Newton-Raphson, sécante, schémas d’Euler, RK2/RK4 et différences finies.',
        blocks: [
          {
            kind: 'table',
            title: 'Résolution approchée de f(x) = 0',
            table: {
              headers: ['Méthode', 'Formule / Condition', 'Convergence'],
              rows: [
                ['Dichotomie', 'f(a)f(b) < 0 ; l_k = (b−a)/2^k ; n ≥ log₂((b−a)/ε)', 'Linéaire, lente mais très robuste'],
                ['Point fixe x = g(x)', '|g′(x)| ≤ k < 1 sur [a, b] ; erreur ≤ k^n/(1−k)|x₁−x₀|', 'Linéaire'],
                ['Newton-Raphson', 'x_{n+1} = x_n − f(x_n)/f′(x_n) (s’étend en ℝⁿ via la Jacobienne Df·h = −f)', 'Quadratique (locale)'],
                ['Sécante (cordes)', 'Remplace f′(x_n) par (f(x_n)−f(x_{n−1}))/(x_n−x_{n−1})', 'Super-linéaire (sans dérivée)'],
              ],
            },
          },
          {
            kind: 'list',
            title: 'Équations différentielles ordinaires (problème de Cauchy)',
            items: [
              'Schémas à un pas vs multi-pas (changement de pas plus facile à un pas).',
              'Euler explicite (ordre 1) : y_{n+1} = y_n + h f(t_n, y_n) ; Euler implicite/rétrograde : y_{n+1} = y_n + h f(t_{n+1}, y_{n+1}).',
              'Crank-Nicolson (implicite) et prédicteur-correcteur d’Euler-Cauchy (ordre 2) reposent sur l’intégration par trapèzes.',
              'Théorème fondamental : consistance + stabilité ⇒ convergence.',
              'Runge-Kutta d’ordre 2 : point milieu (γ₁=0, γ₂=1, α₁=β₁=1/2) et Euler-Cauchy (γ₁=γ₂=1/2, α₁=β₁=1).',
              'RK4 calcule 4 pentes K₁, K₂, K₃, K₄ et combine y_{n+1} = y_n + (1/6)(K₁ + 2K₂ + 2K₃ + K₄).',
            ],
          },
          {
            kind: 'list',
            title: 'Différences finies et instabilité numérique',
            items: [
              'f′(x) : avant/arrière d’ordre 1 en O(h) ; centrée (f(x+h)−f(x−h))/(2h) d’ordre 2 en O(h²) ; avant/arrière à 3 points en O(h²).',
              'f″(x) : avant/arrière en O(h) ; centrée (f(x+h)−2f(x)+f(x−h))/h² en O(h²).',
              'Instabilité : un pas h trop petit amplifie l’annulation par soustraction de deux nombres très proches et dégrade la précision en virgule flottante.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'gi-322b',
    code: 'GI 322B',
    title: 'Recherche Opérationnelle',
    shortTitle: 'Recherche Opér.',
    ueId: 'ue32',
    ueCode: 'UE 2',
    credits: 4,
    hasLab: 'simplex-2d',
    tagline: 'Programmation linéaire, Simplexe, dualité, PLNE, transport/affectation, graphes optimaux et files d’attente M/M/1.',
    objectives: [
      'Modéliser un problème d’optimisation linéaire (variables, fonction objectif, contraintes) et le résoudre par le Simplexe.',
      'Construire le problème dual, appliquer les écarts complémentaires et résoudre en nombres entiers (Branch & Bound).',
      'Résoudre les problèmes de transport (MODI) et d’affectation (algorithme hongrois).',
      'Appliquer Dijkstra, Bellman-Ford, MPM/PERT, Ford-Fulkerson, Kruskal/Prim et les formules M/M/1 (Little).',
    ],
    sections: [
      {
        id: 'gi322b-s1',
        title: '1. Programmation linéaire, Simplexe et dualité',
        kind: 'cours',
        summary: 'Formulation canonique/standard, variables d’écart, algorithme du Simplexe (Dantzig) et théorème de dualité.',
        blocks: [
          {
            kind: 'list',
            title: 'Structure d’un programme linéaire (PL)',
            items: [
              'Un PL comporte : des variables de décision x_j ≥ 0, une fonction objectif linéaire Z = ∑ c_j x_j à maximiser ou minimiser, et des contraintes linéaires Ax ≤ b (ou ≥ / =).',
              'La mise sous forme standard introduit des variables d’écart positives (s_i ≥ 0) pour transformer les inégalités en égalités.',
              'L’optimum d’un PL borné non vide est toujours atteint sur au moins un sommet du polyèdre des solutions réalisables.',
            ],
          },
          {
            kind: 'diagram',
            title: 'Résolution graphique d’un programme linéaire à deux variables',
            diagramId: 'simplex-farmer',
          },
          {
            kind: 'list',
            title: 'Algorithme du Simplexe (Dantzig) et dualité',
            items: [
              'À chaque itération : choisir la variable entrante (coefficient réduit le plus favorable), puis la variable sortante par le test du ratio minimal positif b_i / a_{ik} (pivot).',
              'À tout primal (Max c^T x s.c. Ax ≤ b, x ≥ 0) correspond un dual (Min b^T y s.c. A^T y ≥ c, y ≥ 0).',
              'Dualité forte : si le primal admet un optimum fini, le dual aussi et Z* = W*. Les variables duales s’interprètent comme les prix marginaux (coûts d’opportunité) des ressources.',
              'Conditions d’écarts complémentaires : à l’optimum, une contrainte non saturée (écart > 0) a sa variable duale nulle.',
            ],
          },
        ],
      },
      {
        id: 'gi322b-s2',
        title: '2. PLNE, transport et affectation',
        kind: 'cours',
        summary: 'Variables entières/binaires, Branch & Bound, coupes de Gomory, transport MODI et algorithme hongrois.',
        blocks: [
          {
            kind: 'list',
            title: 'Optimisation en nombres entiers (PLNE)',
            items: [
              'En PLNE, tout ou partie des variables doivent être entières (ou binaires 0/1 pour les décisions logiques).',
              'La méthode Branch & Bound (séparation et évaluation) résout la relaxation continue, sépare autour d’une variable fractionnaire (x ≤ ⌊v⌋ et x ≥ ⌈v⌉) et élague les branches dominées.',
              'Les coupes de Gomory ajoutent des inégalités linéaires valides éliminant la solution fractionnaire sans exclure aucun point entier réalisable.',
            ],
          },
          {
            kind: 'table',
            title: 'Problèmes structurés de transport et d’affectation',
            table: {
              headers: ['Problème', 'Modèle', 'Méthodes de résolution'],
              rows: [
                ['Transport équilibré', '∑ offres = ∑ demandes ; minimiser le coût total d’acheminement', 'Solution initiale (Coin Nord-Ouest, Balas-Hammer / coût minimal) puis amélioration MODI (stepping-stone)'],
                ['Affectation 1-à-1', 'n agents pour n tâches à coût minimal', 'Algorithme hongrois (réduction lignes/colonnes, zéros encadrés/barrés)'],
              ],
            },
          },
        ],
      },
      {
        id: 'gi322b-s3',
        title: '3. Optimisation dans les graphes et ordonnancement',
        kind: 'cours',
        summary: 'Plus courts chemins (Dijkstra, Bellman-Ford), MPM/PERT, flot maximal (Ford-Fulkerson) et arbre couvrant minimal (Kruskal/Prim).',
        blocks: [
          {
            kind: 'table',
            title: 'Algorithmes fondamentaux sur graphes pondérés',
            table: {
              headers: ['Problème', 'Algorithme', 'Hypothèse / Théorème clé'],
              rows: [
                ['Plus court chemin', 'Dijkstra', 'Poids strictement positifs ou nuls (w ≥ 0)'],
                ['Plus court chemin', 'Bellman-Ford', 'Autorise les poids négatifs ; détecte les circuits absorbants'],
                ['Ordonnancement de projet', 'MPM / PERT', 'Dates au plus tôt/tard, marges totale/libre, chemin critique'],
                ['Flot maximal', 'Ford-Fulkerson', 'Théorème flot max = coupe min (chaînes augmentantes)'],
                ['Arbre couvrant minimal (ACM)', 'Kruskal / Prim', 'Glouton sur arêtes triées sans cycle (Kruskal) ou extension connexe (Prim)'],
              ],
            },
          },
        ],
      },
      {
        id: 'gi322b-s4',
        title: '4. Théorie des files d’attente (modèle M/M/1)',
        kind: 'cours',
        summary: 'Arrivées de Poisson (λ), service exponentiel (μ), condition de stabilité ρ < 1 et loi de Little.',
        blocks: [
          {
            kind: 'formula',
            title: 'Indicateurs clés d’une file M/M/1 en régime permanent (ρ = λ/μ < 1)',
            formula: 'ρ = λ / μ   ;   L = ρ / (1 − ρ) = λ / (μ − λ)   ;   L_q = ρ² / (1 − ρ)\nLoi de Little : L = λ · W    et    L_q = λ · W_q   ;   W = 1 / (μ − λ)   ;   W_q = ρ / (μ − λ)',
          },
          {
            kind: 'callout',
            callout: {
              tone: 'warning',
              text: 'La condition de stabilité d’une file M/M/1 est strictement ρ < 1 (taux d’arrivée λ < taux de service μ). Si λ ≥ μ, la file diverge indéfiniment.',
            },
          },
        ],
      },
    ],
  },
];
