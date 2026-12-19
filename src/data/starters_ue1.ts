import { StarterExercise } from '../types/revision';

export const STARTERS_UE1: StarterExercise[] = [
  // ── GI 321 : Programmation Orientée Objet (Java) ───────────────────────────
  {
    id: 'start-gi321-1',
    subjectCode: 'GI 321',
    ueId: 'ue31',
    title: 'Division entière et conversion de type en Java',
    context: 'Analyse manuelle d’une trace d’exécution Java (types primitifs et opérateurs arithmétiques).',
    prompt:
      'On exécute les instructions Java suivantes :\n\nint a = 7;\nint b = 2;\ndouble x = a / b;\nint r = a % b;\nint total = (int) (x * 10 + r);\n\nQuelle valeur entière est stockée dans la variable total ?',
    placeholder: 'Ex. 36',
    answerType: 'number',
    expectedNumeric: 31,
    numericTolerance: 0,
    explanation:
      '1. Les opérandes a (7) et b (2) sont de type int : l’expression a / b réalise donc une division entière qui vaut 3 (et non 3.5).\n2. Cette valeur entière 3 est ensuite convertie implicitement en double : x = 3.0.\n3. L’opérateur modulo calcule le reste de la division euclidienne : r = 7 % 2 = 1.\n4. Calcul final : x * 10 + r = 3.0 * 10 + 1 = 31.0, puis le transtypage (int) donne 31.\nPiège classique : croire que le type double de la variable de destination change le type de la division a / b.',
  },
  {
    id: 'start-gi321-2',
    subjectCode: 'GI 321',
    ueId: 'ue31',
    title: 'Type statique, type dynamique et polymorphisme',
    context: 'La classe Chien hérite de Animal, redéfinit parler() (@Override) et ajoute une méthode spécifique aboyer().',
    prompt:
      'On écrit en Java : Animal a = new Chien();\nQuelle affirmation décrit exactement ce qui se passe à la compilation et à l’exécution ?',
    placeholder: 'Sélectionnez une réponse',
    answerType: 'choice',
    choices: [
      'a.parler() exécute la version de Chien, mais a.aboyer() est refusé à la compilation.',
      'a.parler() exécute la version de Animal et a.aboyer() est accepté à la compilation.',
      'La ligne Animal a = new Chien() est refusée par le compilateur Java.',
      'a.parler() et a.aboyer() compilent, mais lèvent une ClassCastException à l’exécution.',
    ],
    expectedChoice:
      'a.parler() exécute la version de Chien, mais a.aboyer() est refusé à la compilation.',
    explanation:
      '1. Le typage statique (type de la référence : Animal) contrôle les méthodes appelables à la compilation : comme aboyer() n’existe pas dans Animal, a.aboyer() provoque une erreur de compilation.\n2. Le polymorphisme (liaison dynamique) résout la méthode redéfinie parler() selon le type réel (dynamique) de l’objet en mémoire (Chien) : c’est donc la redéfinition de Chien qui s’exécute.\n3. L’affectation Animal a = new Chien() est un upcasting toujours légal et implicite en Java.',
  },

  // ── GI 322A : Génie Logiciel et Modélisation UML ───────────────────────────
  {
    id: 'start-gi322a-1',
    subjectCode: 'GI 322A',
    ueId: 'ue31',
    title: 'Distinguer composition et agrégation en UML',
    context: 'Analyse de la dépendance de cycle de vie entre deux classes du diagramme de classes UML.',
    prompt:
      'Dans un système d’information : (1) un Moteur ne peut exister sans sa Voiture et disparaît avec elle ; (2) un Professeur est rattaché à un Département, mais continue d’exister si le département est supprimé. Quelles relations UML modélisent respectivement (1) et (2) ?',
    placeholder: 'Sélectionnez une réponse',
    answerType: 'choice',
    choices: [
      'Composition (losange plein côté Voiture) puis agrégation (losange vide côté Département).',
      'Agrégation (losange vide côté Voiture) puis composition (losange plein côté Département).',
      'Généralisation puis réalisation d’interface.',
      'Association «include» puis association «extend».',
    ],
    expectedChoice:
      'Composition (losange plein côté Voiture) puis agrégation (losange vide côté Département).',
    explanation:
      '1. La composition (losange plein du côté du tout) exprime une relation « fait partie de » forte avec dépendance de cycle de vie : la destruction de Voiture entraîne celle de Moteur.\n2. L’agrégation (losange vide du côté du tout) exprime un lien d’appartenance faible : les objets Professeur peuvent exister indépendamment de Département.\n3. Les stéréotypes «include» et «extend» appartiennent au diagramme de cas d’utilisation, pas aux relations structurelles entre classes.',
  },
  {
    id: 'start-gi322a-2',
    subjectCode: 'GI 322A',
    ueId: 'ue31',
    title: 'Identifier le diagramme UML d’interactions temporelles',
    context: 'Classification des diagrammes UML : vue statique (structure) vs vue dynamique (comportement).',
    prompt:
      'Quel diagramme UML dynamique représente les échanges chronologiques de messages entre des acteurs et des objets (lignes de vie verticales) pour réaliser un scénario précis ?',
    placeholder: 'Ex. diagramme de ...',
    answerType: 'text',
    acceptedTexts: [
      'diagramme de sequence',
      'diagramme de séquence',
      'sequence',
      'séquence',
    ],
    explanation:
      'Il s’agit du diagramme de séquence.\n1. Chaque participant (acteur ou objet) est représenté par une ligne de vie verticale.\n2. Le temps s’écoule du haut vers le bas, et les flèches horizontales représentent les messages synchrones, asynchrones ou retours.\n3. Il complète le diagramme de cas d’utilisation en détaillant le scénario dynamique d’exécution.',
  },

  // ── GI 323 : Bases de Données NoSQL (MongoDB) ──────────────────────────────
  {
    id: 'start-gi323-1',
    subjectCode: 'GI 323',
    ueId: 'ue31',
    title: 'Stratégie de modélisation NoSQL : embarquement vs référence',
    context: 'Rappel théorique MongoDB : structure orientée vers les besoins de lecture et d’écriture.',
    prompt:
      'Un réseau social stocke des utilisateurs et des publications. Une publication peut recevoir des milliers de commentaires consultés séparément, et le profil d’un auteur est modifié parfois. Quel choix de modélisation évite au mieux la forte duplication et les documents trop volumineux ?',
    placeholder: 'Sélectionnez une réponse',
    answerType: 'choice',
    choices: [
      'Séparer les collections et relier les documents par des références (identifiants _id).',
      'Embarquer tous les commentaires et le profil complet de chaque auteur dans un seul document utilisateur.',
      'Supprimer le champ _id afin de réduire l’espace disque des documents.',
      'Créer un index sur tous les champs pour empêcher la duplication des données.',
    ],
    expectedChoice:
      'Séparer les collections et relier les documents par des références (identifiants _id).',
    explanation:
      '1. L’embarquement regroupe des données liées consultées ensemble dans un même document, ce qui simplifie la lecture mais expose à la duplication (mises à jour multiples risquées) et à des documents trop volumineux.\n2. Lorsque des sous-éléments croissent fortement ou sont mis à jour/consultés séparément, la stratégie par référence (identifiants vers d’autres documents) est privilégiée malgré des accès supplémentaires.',
  },
  {
    id: 'start-gi323-2',
    subjectCode: 'GI 323',
    ueId: 'ue31',
    title: 'Ordonner un pipeline d’agrégation MongoDB',
    context: 'Collection ventes : client, produit, categorie, quantite, prixUnitaire, date et ville.',
    prompt:
      'On veut calculer le chiffre d’affaires total par catégorie uniquement pour la ville de Douala, puis classer les résultats du plus grand au plus petit CA. Quel enchaînement d’étapes du pipeline d’agrégation est le plus pertinent ?',
    placeholder: 'Sélectionnez une réponse',
    answerType: 'choice',
    choices: [
      '$match (filtrer Douala) → $group (regrouper par catégorie et sommer) → $sort (trier par CA décroissant).',
      '$sort (trier) → $limit (limiter) → $match (filtrer Douala) → $group (regrouper).',
      '$group (tout regrouper) → $lookup (joindre) → $match (filtrer Douala).',
      '$project (retirer la ville) → $group (regrouper) → $match (filtrer Douala).',
    ],
    expectedChoice:
      '$match (filtrer Douala) → $group (regrouper par catégorie et sommer) → $sort (trier par CA décroissant).',
    explanation:
      '1. Placer $match en premier réduit immédiatement le volume de documents à traiter dans les étapes suivantes (et permet éventuellement d’exploiter un index sur le champ ville).\n2. Ensuite $group regroupe les ventes filtrées par categorie et calcule la somme de quantite × prixUnitaire.\n3. Enfin $sort ordonne les totaux obtenus par ordre décroissant.',
  },

  // ── GI 343 : E-Commerce ────────────────────────────────────────────────────
  {
    id: 'start-gi343-1',
    subjectCode: 'GI 343',
    ueId: 'ue31',
    title: 'Délai légal de rétractation en commerce électronique',
    context: 'Cadre juridique du commerce électronique au Cameroun (Loi n° 2010/012).',
    prompt:
      'Selon l’article 30 de la Loi n° 2010/012 régissant le commerce électronique, de combien de jours ouvrables à compter de la réception physique du bien le cyberacheteur dispose-t-il pour exercer son droit de rétractation ?',
    placeholder: 'Nombre de jours ouvrables',
    answerType: 'number',
    unit: 'jours ouvrables',
    expectedNumeric: 7,
    numericTolerance: 0,
    explanation:
      '1. L’article 30 de la Loi n° 2010/012 (commerce électronique) prévoit un délai de 7 jours ouvrables à compter de la réception physique du bien pour le droit de rétractation.\n2. Attention à ne pas confondre ce délai spécifique avec le délai de 14 jours prévu par la Loi-cadre n° 2011/012 portant protection générale du consommateur (étudié en GI 315).',
  },
  {
    id: 'start-gi343-2',
    subjectCode: 'GI 343',
    ueId: 'ue31',
    title: 'Identifier les modèles économiques du e-commerce',
    context: 'Classification des échanges commerciaux en ligne selon la nature des parties prenantes.',
    prompt:
      'Transaction A : un étudiant revend son ordinateur portable d’occasion à un autre particulier sur une plateforme d’annonces.\nTransaction B : un grossiste en matériel réseau approvisionne une PME via un portail professionnel.\nQuels modèles e-commerce correspondent respectivement aux transactions A et B ?',
    placeholder: 'Sélectionnez une réponse',
    answerType: 'choice',
    choices: [
      'C2C (Consumer to Consumer) puis B2B (Business to Business).',
      'B2C (Business to Consumer) puis C2C (Consumer to Consumer).',
      'B2B (Business to Business) puis G2C (Government to Citizen).',
      'C2B (Consumer to Business) puis B2C (Business to Consumer).',
    ],
    expectedChoice:
      'C2C (Consumer to Consumer) puis B2B (Business to Business).',
    explanation:
      '1. Transaction A : échange entre deux particuliers consommateurs → modèle C2C (Consumer to Consumer).\n2. Transaction B : échange entre deux entreprises (grossiste et PME) → modèle B2B (Business to Business).\n3. Pour rappel : B2C relie une entreprise à un particulier, et G2C désigne les services de l’administration publique vers les citoyens.',
  },
];
