import type { Subject } from '../types/revision';

export const UE3_SUBJECTS: Subject[] = [
  {
    id: 'gi-312',
    code: 'GI 312',
    title: 'Outils Collaboratifs et Techniques de Présentation Avancées',
    shortTitle: 'Outils Collab.',
    ueId: 'ue33',
    ueCode: 'UE 3',
    credits: 3,
    tagline: 'Dynamique d’équipe, communication, réunions, méthode DESC, gestion de versions, slides Less is More et oral.',
    objectives: [
      'Identifier les rôles, cycles de vie et dysfonctionnements d’une équipe projet et animer efficacement une réunion.',
      'Pratiquer l’écoute active, la reformulation, le feedback factuel et la méthode DESC en situation conflictuelle.',
      'Organiser un espace collaboratif rigoureux (droits d’accès, versionnage, traçabilité).',
      'Concevoir des slides lisibles (« Less is More »), structurer un storytelling technique et répondre aux objections.',
    ],
    sections: [
      {
        id: 'gi312-s1',
        title: '1. Rôles, dynamique de groupe et réunions efficaces',
        kind: 'cours',
        summary: 'Complémentarité leadership/coordination, cycles de vie d’équipe, communication interne, ODJ et compte rendu.',
        blocks: [
          {
            kind: 'list',
            title: 'Travail en équipe et dynamique (Chapitre 1)',
            items: [
              'Rôles complémentaires dans une équipe projet : leader (oriente et mobilise), coordinateur (organise et suit), expert (apporte la maîtrise technique), scribe (documente et trace les décisions).',
              'Leadership (influencer, donner une direction, mobiliser) et coordination (organiser, articuler les contributions, suivre les échéances) sont complémentaires.',
              'Cycles de vie d’une équipe : formation → tensions/confrontations → normalisation → performance → transformation/dissolution.',
              'Dysfonctionnements fréquents : passivité, concentration excessive du travail, tensions personnelles, faux consensus.',
              'Constituer une équipe projet repose sur la complémentarité des compétences, pas uniquement sur les affinités.',
            ],
          },
          {
            kind: 'list',
            title: 'Communication professionnelle et réunions (Chapitres 2 et 3)',
            items: [
              'Principes de communication : clarté, précision, pertinence, concision, écoute, adaptation au destinataire et cohérence du non verbal.',
              'Trois directions complémentaires : descendante (consignes/objectifs), ascendante (remonter réalités du terrain) et horizontale (coordination entre pairs/services).',
              'Écoute active et reformulation (reprendre avec ses propres mots) évitent les malentendus ; le feedback doit porter sur des faits observables, jamais sur la personnalité.',
              'L’ordre du jour (ODJ) distingue clairement les points destinés à informer, à discuter ou à décider.',
              'Décision collective : consensus, accord négocié, vote ou arbitrage d’un responsable. Le compte rendu / PV consigne chaque action avec un responsable, une échéance et un statut.',
            ],
          },
        ],
      },
      {
        id: 'gi312-s2',
        title: '2. Gestion des conflits, négociation et méthode DESC',
        kind: 'cours',
        summary: 'Sources et types de conflits, signaux d’alerte, résolution, compromis et communication assertive DESC.',
        blocks: [
          {
            kind: 'list',
            title: 'Identifier et résoudre les conflits (Chapitre 4)',
            items: [
              'Distinction clé : un désaccord ponctuel sur une idée diffère d’un conflit installé qui bloque la coopération et devient personnel.',
              'Types de conflits : interpersonnel / équipe / intergroupe ; tâches (quoi), processus (comment), relationnel (personnes).',
              'Signaux d’alerte précoces : baisse des échanges, malentendus répétés, retards inhabituels, retrait d’un membre, messages agressifs.',
              'Modes de résolution : discussion directe, négociation (centrée sur les intérêts réels plutôt que les positions), médiation (tiers neutre), arbitrage (autorité décisionnaire).',
              'Un compromis équilibré distingue l’essentiel du secondaire sans compromettre l’objectif principal.',
            ],
          },
          {
            kind: 'table',
            title: 'La méthode DESC pour exprimer un désaccord constructif',
            table: {
              headers: ['Étape', 'Objectif', 'Principe'],
              rows: [
                ['D — Décrire', 'Exposer les faits', 'S’appuyer sur des faits observables et précis, sans accusation'],
                ['E — Exprimer', 'Formuler l’impact', 'Dire les conséquences ou le ressenti centré sur soi'],
                ['S — Spécifier', 'Proposer une solution', 'Indiquer clairement le comportement ou l’ajustement attendu'],
                ['C — Conclure', 'Obtenir l’adhésion', 'Présenter les bénéfices positifs attendus et rechercher l’accord'],
              ],
            },
          },
        ],
      },
      {
        id: 'gi312-s3',
        title: '3. Organiser le travail collaboratif numérique',
        kind: 'cours',
        summary: 'Partage documentaire, droits d’accès, conventions de versionnage, travail simultané, tâches et traçabilité.',
        blocks: [
          {
            kind: 'list',
            title: 'Discipline numérique collective (Chapitre 5)',
            items: [
              'Centraliser les documents dans un espace identifié avec droits d’accès adaptés et une version de référence claire.',
              'Proscrire les noms ambigus tels que « final », « final2 », « dernière version » ou « version définitive » au profit d’une convention (nom, date/numéro de version, statut).',
              'Le travail simultané nécessite une répartition des zones d’intervention et l’usage des commentaires/suggestions.',
              'Suivre tâches et échéances en distinguant date de début, date limite et dépendances ; tracer les contributions pour la transparence et la continuité.',
              'Limiter le nombre d’outils et respecter la sécurité/confidentialité des données partagées.',
            ],
          },
        ],
      },
      {
        id: 'gi312-s4',
        title: '4. Conception de slides, art oratoire et storytelling',
        kind: 'cours',
        summary: 'Principe « Less is More », lisibilité, voix/posture, notes synthétiques, récit technique et réponses aux objections.',
        blocks: [
          {
            kind: 'list',
            title: 'Supports visuels et prise de parole (Chapitres 6 et 7)',
            items: [
              'Une slide soutient le discours oral sans le remplacer : principe « Less is More » (garder uniquement l’essentiel, pas de script intégral).',
              'Priorité à la lisibilité : contraste élevé, police simple et assez grande, hiérarchie visuelle claire, visuels/graphiques pertinents.',
              'Maîtrise orale : respiration régulière, posture stable et ouverte, regard balayant tout l’auditoire, gestuelle naturelle, variation du ton/rythme/volume, articulation nette et silences maîtrisés.',
              'Les notes doivent comporter des mots-clés, chiffres clés et transitions — jamais un texte intégral à lire.',
            ],
          },
          {
            kind: 'table',
            title: 'Storytelling technique et gestion des questions (Chapitres 8 et 9)',
            table: {
              headers: ['Séquence', 'Structure recommandée'],
              rows: [
                ['Récit technique', 'Problème → Solution → Bénéfices (distinguer caractéristique technique et bénéfice concret)'],
                ['Argumentation factuelle', 'Distinguer faits établis, hypothèses et estimations ; vulgariser sans dénaturer'],
                ['Répondre avec méthode', 'Réponse directe → Justification → Illustration/donnée → Conclusion'],
                ['Question inconnue / objection', 'Reconnaître honnêtement la limite sans inventer ; rester calme et orienté faits'],
              ],
            },
          },
        ],
      },
    ],
  },
  {
    id: 'gi-grt-312',
    code: 'GI-GRT 312',
    title: 'Entrepreneuriat et Environnement de l’Entreprise',
    shortTitle: 'Entrepreneuriat',
    ueId: 'ue33',
    ueCode: 'UE 3',
    credits: 3,
    tagline: 'De l’idée à la création d’entreprise (OHADA, Cameroun, business plan, pitch) et diagnostic d’environnement (PESTEL, SWOT, Porter).',
    objectives: [
      'Distinguer besoin, problème et opportunité, mobiliser 5 Pourquoi, SCAMPER et la matrice de sélection /30.',
      'Structurer une proposition de valeur, un modèle économique (7 éléments), choisir un statut OHADA et bâtir un business plan viable.',
      'Analyser l’environnement interne/externe (micro vs macro) avec PESTEL, SWOT et les 5 forces de Porter.',
      'Mobiliser l’écosystème entrepreneurial, intégrer la RSE/triple performance et traduire le diagnostic en plan d’action.',
    ],
    sections: [
      {
        id: 'gigrt312-s1',
        title: '1. Profil entrepreneurial, opportunité et créativité',
        kind: 'cours',
        summary: '8 dimensions du profil, ressources, décision en incertitude, 5 Pourquoi, SCAMPER et matrice /30.',
        blocks: [
          {
            kind: 'list',
            title: 'Se connaître et décider (Module 1, Partie 1)',
            items: [
              '8 dimensions du profil : créativité, initiative, persévérance, autonomie, leadership, adaptabilité, prise de risque raisonnée, orientation client.',
              '8 types de ressources : financières, humaines, matérielles, informationnelles, relationnelles, technologiques, temporelles et réputationnelles.',
              'Démarche de décision en 8 étapes : Identifier → Collecter → Analyser → Évaluer → Décider → Agir → Évaluer → Ajuster.',
              'Le besoin désigne ce que recherche l’utilisateur ; le problème est ce qui empêche sa satisfaction ; l’opportunité unit problème réel, solution réalisable et création de valeur viable.',
              'La méthode des 5 Pourquoi remonte à la cause profonde d’un problème avant d’imaginer une solution.',
            ],
          },
          {
            kind: 'table',
            title: 'Génération et sélection d’idées (Module 1, Partie 2)',
            table: {
              headers: ['Outil', 'Finalité / Critères'],
              rows: [
                ['Brainstorming, carte mentale, analogie, observation, co-création', 'Produire librement de nombreuses solutions avant de sélectionner'],
                ['SCAMPER', 'Transformer l’existant : Substituer, Combiner, Adapter, Modifier, Proposer un autre usage, Éliminer, Réorganiser'],
                ['Matrice de sélection /30 (6 critères /5)', 'Importance du problème, Potentiel de clientèle, Valeur apportée, Faisabilité, Différenciation, Potentiel économique'],
                ['Équilibre projet', 'Désirabilité (clients), Faisabilité (technique/financière/organisationnelle), Viabilité économique'],
              ],
            },
          },
        ],
      },
      {
        id: 'gigrt312-s2',
        title: '2. Modèle économique, statuts OHADA, business plan et pitch',
        kind: 'cours',
        summary: 'Proposition de valeur, persona, 7 éléments du modèle économique, formes OHADA, 7 dimensions de viabilité et pitch.',
        blocks: [
          {
            kind: 'list',
            title: 'Structuration et création d’entreprise (Module 1, Parties 2 à 4)',
            items: [
              'Proposition de valeur (5 éléments) : Client, Problème, Solution, Bénéfice, Différenciation.',
              'Modèle économique (7 éléments) : clients, proposition de valeur, sources de revenus, coûts, canaux, partenaires, ressources.',
              'Formes juridiques OHADA fréquentes : Entreprise individuelle (personne physique), SARL (plusieurs associés / PME structurée), SA (grands capitaux, formalisée), SAS (organisation statutaire flexible).',
              'Création au Cameroun (7 étapes) : formaliser le projet → choisir la forme juridique → préparer les documents → effectuer les formalités → obtenir les documents légaux → organiser le démarrage → lancer l’activité.',
              'Viabilité du business plan sur 7 dimensions : commerciale, marketing, technique, financière, organisationnelle, juridique, stratégique.',
            ],
          },
          {
            kind: 'formula',
            title: 'Progression logique d’un pitch entrepreneurial',
            formula: 'Problème → Solution → Client → Valeur → Modèle économique → Différenciation → Besoin / prochaine étape',
          },
        ],
      },
      {
        id: 'gigrt312-s3',
        title: '3. Environnement de l’entreprise, marché et outils d’analyse',
        kind: 'cours',
        summary: 'Système ouvert, micro vs macro-environnement, marché, PESTEL, SWOT, 5 forces de Porter et veille.',
        blocks: [
          {
            kind: 'table',
            title: 'Microenvironnement vs Macro-environnement (correction p.34)',
            table: {
              headers: ['Niveau', 'Définition', 'Exemples'],
              rows: [
                ['Microenvironnement', 'Acteurs en relation directe ou proche avec l’entreprise', 'Clients, concurrents, fournisseurs, distributeurs, partenaires'],
                ['Macro-environnement', 'Grandes forces externes influençant l’ensemble du secteur', 'Économie, politique, droit, technologie, société, environnement'],
              ],
            },
          },
          {
            kind: 'list',
            title: 'Marché et outils de diagnostic (Module 2, Parties 1 et 2)',
            items: [
              'Marché = Clients potentiels + Besoins + Offre + Concurrence + Conditions d’échange.',
              'PESTEL analyse le macro-environnement : Politique, Économique, Socioculturel, Technologique, Écologique, Légal.',
              'SWOT croise interne (Forces, Faiblesses) et externe (Opportunités, Menaces) pour guider les choix stratégiques.',
              '5 forces de Porter : rivalité entre concurrents, menace de nouveaux entrants, pouvoir de négociation des fournisseurs, pouvoir des clients, menace des produits de substitution.',
              'Transformation des modèles économiques : abonnement, plateforme, location, commission, freemium ; intégration de la digitalisation, de l’IA et de l’économie verte.',
            ],
          },
        ],
      },
      {
        id: 'gigrt312-s4',
        title: '4. Écosystème entrepreneurial, RSE et plan d’action',
        kind: 'cours',
        summary: 'Incubateurs vs accélérateurs, parties prenantes, RSE/économie circulaire, triple performance et feuille de route.',
        blocks: [
          {
            kind: 'list',
            title: 'Écosystème et développement durable (Module 2, Parties 3 et 4)',
            items: [
              'Acteurs de l’écosystème : État/administrations, universités/FabLabs, incubateurs (maturation initiale) vs accélérateurs (croissance rapide), banques, grandes entreprises (open innovation), réseaux, business angels.',
              'Dispositifs : préincubation, incubation, accélération, formation, coaching (résolution de difficultés), mentorat (transmission d’expérience).',
              'Triple performance durable : Économique (rentabilité, pérennité), Sociale (emploi, inclusion), Environnementale (déchets, énergie, ressources).',
              'L’économie circulaire vise à réduire le gaspillage par réutilisation, réparation, recyclage et allongement de la durée de vie.',
              'Un plan d’action d’adaptation comprend 7 éléments : Constat, Objectif, Action, Responsable, Ressources, Échéance, Indicateur.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'gi-315',
    code: 'GI 315',
    title: 'Droit et Aspects Juridiques des TIC',
    shortTitle: 'Droit des TIC',
    ueId: 'ue33',
    ueCode: 'UE 3',
    credits: 3,
    tagline: 'Historique télécoms Cameroun, acteurs (MINPOSTEL, ART, ANTIC), protection du consommateur, régimes et créations des salariés.',
    objectives: [
      'Retracer l’évolution institutionnelle et législative des TIC au Cameroun (1969 à 2010+).',
      'Distinguer éthique et droit, et identifier les sources internes et internationales du droit des TIC.',
      'Définir les missions de MINPOSTEL, MINFI, ART, ANTIC et CAMTEL ainsi que les régimes Autorisation vs Déclaration.',
      'Appliquer les règles de protection du consommateur (Loi-cadre 2011/012 : 14 jours), FST/FSDA, contentieux et propriété intellectuelle.',
    ],
    sections: [
      {
        id: 'gi315-s1',
        title: '1. Historique des TIC au Cameroun, éthique et sources du droit',
        kind: 'cours',
        summary: 'Repères 1969–2010, éthique vs droit, principes directeurs et hiérarchie des sources internes/externes.',
        blocks: [
          {
            kind: 'list',
            title: 'Repères historiques et normatifs au Cameroun',
            items: [
              'Création de l’ENSPT en 1969 puis du MINPTT en 1987 ; réforme de libéralisation de 1998 (séparation régulateur/opérateur).',
              'Textes majeurs : réformes de 2005 et lois fondamentales de 2010 (communications électroniques, cybersécurité/cybercriminalité, commerce électronique).',
              'Distinction éthique vs droit : l’éthique relève de valeurs morales et de la conscience volontaire ; le droit repose sur des règles obligatoires sanctionnées par la puissance publique.',
              'Sources internes : Constitution, lois, décrets, arrêtés, jurisprudence. Sources externes/internationales : CADHP, Convention de Malabo (Union africaine), directives CEMAC, règlements UIT.',
            ],
          },
        ],
      },
      {
        id: 'gi315-s2',
        title: '2. Acteurs institutionnels et régimes juridiques',
        kind: 'cours',
        summary: 'Rôles de MINPOSTEL, MINFI, ART, ANTIC, CAMTEL, régimes d’autorisation/déclaration et FST/FSDA.',
        blocks: [
          {
            kind: 'table',
            title: 'Acteurs clés des TIC au Cameroun',
            table: {
              headers: ['Institution', 'Rôle principal'],
              rows: [
                ['MINPOSTEL', 'Élaboration et mise en œuvre de la politique gouvernementale des postes et télécommunications'],
                ['MINFI', 'Tutelle financière, fiscalité sectorielle et suivi des recettes'],
                ['ART', 'Agence de Régulation des Télécommunications (concurrence, fréquences, interconnexion, litiges)'],
                ['ANTIC', 'Agence Nationale des TIC (cybersécurité, certification électronique, noms de domaine .cm, veille)'],
                ['CAMTEL', 'Opérateur historique public gérant les infrastructures de transport national et les câbles sous-marins'],
              ],
            },
          },
          {
            kind: 'list',
            title: 'Régimes d’accès et service universel',
            items: [
              'Concession / Autorisation : requises pour les réseaux ouverts au public ou à grande échelle (exigences strictes, cahier des charges).',
              'Déclaration simple : applicable notamment aux réseaux indépendants de petite taille respectant les seuils (< 300 m ou débit < 10 Mbps selon les cas réglementaires).',
              'Fonds spéciaux : le FST (Fonds Spécial des Télécommunications) et le FSDA financent l’accès universel et le développement des activités électroniques en zones défavorisées.',
            ],
          },
        ],
      },
      {
        id: 'gi315-s3',
        title: '3. Protection du consommateur, contentieux et propriété intellectuelle',
        kind: 'cours',
        summary: 'Loi-cadre 2011/012 (14 jours), recours gracieux préalable obligatoire et régime juridique des créations des salariés.',
        blocks: [
          {
            kind: 'callout',
            callout: {
              tone: 'warning',
              text: 'La loi-cadre n° 2011/012 portant protection du consommateur au Cameroun prévoit un délai de rétractation de 14 jours. Ne pas confondre avec l’article 30 de la loi n° 2010/012 sur le commerce électronique (7 jours ouvrables à réception physique, vu en GI 343).',
            },
          },
          {
            kind: 'list',
            title: 'Contentieux administratif et créations des salariés',
            items: [
              'Avant tout recours contentieux devant le juge administratif contre une décision de l’administration/régulateur, le recours gracieux préalable (RGP) est obligatoire.',
              'Les droits d’auteur protègent la forme originale d’un logiciel (code source, code objet, documentation), et non les idées ou algorithmes nus.',
              'Pour une création réalisée par un salarié dans l’exercice de ses fonctions ou sur instructions de l’employeur (logiciel/invention de mission), les droits patrimoniaux reviennent en principe à l’employeur, tandis que le salarié conserve ses droits moraux.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'gi-333',
    code: 'GI 333',
    title: 'Statistique et Probabilité',
    shortTitle: 'Stats & Proba',
    ueId: 'ue33',
    ueCode: 'UE 3',
    credits: 3,
    tagline: 'Statistique descriptive, calcul des probabilités, variables aléatoires, lois usuelles, théorèmes limites et estimation par intervalle de confiance (S. Bowong).',
    objectives: [
      'Connaître le vocabulaire de la statistique et des probabilités et reconnaître le contexte d’emploi d’une méthode.',
      'Décrire une série (tableaux, graphiques, indicateurs de position, de dispersion et de relation) et ajuster une droite de régression.',
      'Calculer des probabilités conditionnelles, appliquer le théorème de Bayes et manipuler les lois usuelles (binomiale, exponentielle, normale).',
      'Estimer une moyenne, une variance ou une proportion et construire puis interpréter un intervalle de confiance.',
    ],
    sections: [
      {
        id: 'gi333-s1',
        title: '1. Introduction, vocabulaire et démarche statistique',
        kind: 'cours',
        summary: 'Population, individu, échantillon, types de variables, statistique descriptive vs inférentielle et démarche en cinq étapes.',
        blocks: [
          {
            kind: 'list',
            title: 'Vocabulaire de base (Partie I)',
            items: [
              'La population est l’ensemble d’objets équivalents étudiés ; ses éléments sont les individus. Elle est souvent trop vaste pour être observée exhaustivement : on étudie alors un échantillon de taille n.',
              'Une variable (ou caractère) est une caractéristique observée sur chaque individu. Qualitative : appartenance à une modalité (sexe, genre musical). Quantitative discrète : valeurs dans ℕ (nombre d’enfants). Quantitative continue : toutes les valeurs d’un intervalle de ℝ (taille, durée de vie).',
              'La variabilité est le concept clé : des individus en apparence semblables prennent des valeurs différentes (un procédé industriel n’est jamais parfaitement constant). La statistique étudie cette variabilité pour prévoir de façon probabiliste le comportement d’individus non observés.',
            ],
          },
          {
            kind: 'table',
            title: 'Deux familles de méthodes',
            table: {
              headers: ['', 'Statistique descriptive', 'Statistique inférentielle'],
              rows: [
                ['But', 'Résumer l’information : graphiques, indicateurs de position, de dispersion et de relation, régression', 'Prévoir et décider à partir des observations : estimation, intervalles de confiance, tests'],
                ['Probabilités', 'Rôle mineur', 'Indispensables : modèle probabiliste et maîtrise du risque d’erreur'],
              ],
            },
          },
          {
            kind: 'list',
            title: 'Démarche statistique en cinq étapes',
            items: [
              'Recueil des données : construction d’un échantillon.',
              'Statistique exploratoire : formulation d’hypothèses sur la nature du phénomène aléatoire.',
              'Choix d’un modèle probabiliste, validé par un test d’adéquation.',
              'Estimation des paramètres inconnus du modèle (construction d’estimateurs).',
              'Prévision sur les observations futures, associée à un degré de confiance.',
            ],
          },
        ],
      },
      {
        id: 'gi333-s2',
        title: '2. Tableaux statistiques et pièges d’interprétation',
        kind: 'cours',
        summary: 'Effectifs, fréquences, cumuls croissants et décroissants, tableaux de contingence, variations relatives et paradoxe de Simpson.',
        blocks: [
          {
            kind: 'list',
            title: 'Définitions sur une série ordonnée',
            items: [
              'Amplitude d’une classe : différence de ses bornes ; valeur centrale : demi-somme de ses bornes.',
              'Effectif n_i : nombre d’individus de la classe ; effectif total N = Σ n_i ; fréquence f_i = n_i / N.',
              'Effectif cumulé croissant : nombre d’individus ayant un caractère inférieur ou égal à celui de la classe ; cumulé décroissant : supérieur ou égal. Les fréquences cumulées se définissent de la même façon.',
              'Un tableau de contingence croise deux variables (par exemple le sexe et la catégorie socioprofessionnelle).',
            ],
          },
          {
            kind: 'formula',
            title: 'Fréquences et cumuls',
            formula: 'f_i = n_i / N    ;    N = Σ n_i    ;    effectif cumulé croissant = n_1 + n_2 + … + n_i',
          },
          {
            kind: 'callout',
            title: 'Variations relatives',
            callout: {
              tone: 'warning',
              text: 'Une baisse de p % suivie d’une hausse de p % ne ramène pas à la valeur de départ : x(1 − p)(1 + p) = x(1 − p²) < x. Pour p = 12 %, on perd environ 1,5 %.',
            },
          },
          {
            kind: 'list',
            title: 'Méfiez-vous des statistiques !',
            items: [
              'Variation relative et variation absolue : une dette qui augmente de 15 % puis de 14 % (base 100 M€) passe de +15 M€ à +16,1 M€ ; le taux baisse mais l’augmentation absolue croît.',
              'Effet de structure : une moyenne globale dépend des effectifs de chaque groupe. Le salaire moyen peut augmenter de 152 % alors que les ouvriers et les cadres subissent chacun une baisse de 10 %, si la proportion de cadres a fortement augmenté.',
            ],
          },
          {
            kind: 'callout',
            title: 'Paradoxe de Simpson',
            callout: {
              tone: 'info',
              text: 'Un traitement peut sembler meilleur sur l’ensemble de la population alors que l’autre l’emporte dans chaque sous-groupe. Il faut deux ingrédients : un facteur de confusion (ex. la taille des tumeurs) et une répartition non homogène de l’échantillon (la chirurgie est plus souvent choisie pour les grosses tumeurs).',
            },
          },
        ],
      },
      {
        id: 'gi333-s3',
        title: '3. Représentations graphiques',
        kind: 'cours',
        summary: 'Camemberts, diagrammes en bâtons, histogramme (règle de Sturges), polygone des fréquences et fonction de répartition empirique.',
        blocks: [
          {
            kind: 'list',
            title: 'Choisir le graphique selon la variable',
            items: [
              'Variable qualitative : diagramme en camembert (aire du secteur proportionnelle à la fréquence relative de la modalité) ou diagramme polaire.',
              'Variable discrète : diagramme en bâtons (hauteur du rectangle proportionnelle à la fréquence de la modalité).',
              'Variable continue : histogramme. Les diagrammes en bâtons n’ont aucun intérêt car les valeurs sont presque toutes distinctes (effectifs égaux à 1) ; on regroupe donc les observations proches en classes.',
            ],
          },
          {
            kind: 'formula',
            title: 'Construction d’un histogramme',
            formula: 'k ≈ 1 + log₂(n) (règle de Sturges)    ;    h = (a_k − a_0) / k    ;    hauteur du i-ème rectangle = n_i / (n · h_i)',
          },
          {
            kind: 'text',
            title: 'Bornes et aires',
            body: 'On choisit a_0 légèrement en dessous du minimum et a_k légèrement au-dessus du maximum (marge de 2,5 % de l’étendue). L’histogramme est constitué de rectangles dont les bases sont les classes et dont les aires sont égales aux fréquences de ces classes. Avec des classes de même effectif, les hauteurs diffèrent si les largeurs diffèrent : c’est l’aire, non la hauteur, qui représente la fréquence.',
          },
          {
            kind: 'text',
            title: 'Polygone et fonction de répartition empirique',
            body: 'Le polygone des fréquences relie les sommets de l’histogramme. La fonction de répartition empirique cumule les fréquences : elle est croissante, en escalier pour une série discrète, et permet de lire graphiquement médiane et quartiles.',
          },
        ],
      },
      {
        id: 'gi333-s4',
        title: '4. Indicateurs de localisation et de dispersion',
        kind: 'cours',
        summary: 'Moyenne, médiane, mode, quantiles, étendue, écart moyen, variance, écart-type, coefficient de variation et boîte à moustaches.',
        blocks: [
          {
            kind: 'list',
            title: 'Indicateurs de position (tendance centrale)',
            items: [
              'Moyenne empirique : x̄ = (1/n) Σ x_i ; pour une série regroupée en classes, on utilise les centres de classes.',
              'Médiane : valeur qui partage la série ordonnée en deux parties de même effectif ; pour une série en classes, on la lit sur le graphique des effectifs cumulés ou on l’obtient par interpolation linéaire (Thalès, équation de droite).',
              'Mode : valeur (ou classe) la plus fréquente.',
              'Quantiles empiriques : valeurs partageant l’échantillon ordonné en parties de même effectif ; les quartiles Q1, Q2 (= médiane) et Q3 en sont l’exemple le plus courant.',
            ],
          },
          {
            kind: 'callout',
            title: 'Pourquoi ne pas s’arrêter à la position ?',
            callout: {
              tone: 'info',
              text: 'Les séries {2, 3, 4}, {0, 2, 3, 4, 6} et {3} ont toutes pour moyenne 3 et pour médiane 3 : les indicateurs de position ne les distinguent pas. Il faut des indicateurs de dispersion.',
            },
          },
          {
            kind: 'table',
            title: 'Indicateurs de dispersion',
            table: {
              headers: ['Indicateur', 'Formule', 'À retenir'],
              rows: [
                ['Étendue', 'max − min', 'Différence des valeurs extrêmes'],
                ['Écart moyen', 'E_m = (1/n) Σ |x_i − x̄|', 'Série {2, 0, 6, 3, −1} : x̄ = 2 et E_m = 2'],
                ['Variance', 'σ² = (1/n) Σ (x_i − x̄)² = (1/n) Σ x_i² − x̄²', 'Toujours positive ; même série : σ² = 30/5 = 6'],
                ['Écart-type', 'σ = √σ²', 'Plus il est faible, plus les valeurs sont groupées autour de la moyenne'],
                ['Coefficient de variation', 'CV = σ / x̄', 'Sans dimension, souvent en % : dispersion relative'],
              ],
            },
          },
          {
            kind: 'formula',
            title: 'Effet d’une transformation affine',
            formula: 'var(aX + b) = a² · var(X)    ;    σ(aX + b) = |a| · σ(X)',
          },
          {
            kind: 'list',
            title: 'Compléments',
            items: [
              'Le critère d’erreur choisi détermine l’indicateur : l’écart quadratique moyen est minimal pour c = x̄, l’écart absolu pour c = médiane, l’écart sup pour c = (x_min + x_max)/2.',
              'La boîte à moustaches (Tukey) résume minimum, Q1, médiane, Q3 et maximum : 25 % des données par tranche, 50 % dans la boîte ; elle permet de comparer plusieurs séries d’un coup d’œil.',
              'Sous R, var(x) renvoie la variance sans biais (division par n − 1), et non la variance empirique (division par n).',
            ],
          },
        ],
      },
      {
        id: 'gi333-s5',
        title: '5. Corrélation, causalité et régression linéaire',
        kind: 'cours',
        summary: 'Covariance, coefficient de corrélation, droite des moindres carrés et distinction entre corrélation et causalité.',
        blocks: [
          {
            kind: 'formula',
            title: 'Relation entre deux variables',
            formula: 'cov(x, y) = (1/n) Σ x_i y_i − x̄ · ȳ    ;    r = cov(x, y) / (σ_x · σ_y)',
          },
          {
            kind: 'formula',
            title: 'Droite de régression de y en x',
            formula: 'ŷ = β₁ x + β₀    avec    β₁ = cov(x, y) / σ_x²    et    β₀ = ȳ − β₁ · x̄',
          },
          {
            kind: 'text',
            title: 'Principe des moindres carrés',
            body: 'On cherche la droite la plus proche du nuage de points, c’est-à-dire celle qui minimise l’erreur quadratique moyenne (1/n) Σ (y_i − ŷ_i)². Exemple du cours : x̄ = 2,5, ȳ = 2,25 et cov(x, y) = 0,625 donnent y = 0,5x + 1 ; l’écart quadratique moyen vaut 2,875 et r est trop éloigné de 1 : le modèle linéaire n’est pas satisfaisant.',
          },
          {
            kind: 'callout',
            title: 'Corrélation n’est pas causalité',
            callout: {
              tone: 'warning',
              text: 'Si X et Y sont corrélés, il se peut que Y cause X, que X et Y aient une cause commune Z, ou que le lien soit purement accidentel. Conclure « X cause Y » est l’erreur « cum hoc ergo propter hoc ».',
            },
          },
        ],
      },
      {
        id: 'gi333-s6',
        title: '6. Probabilités : modélisation, conditionnement, indépendance et Bayes',
        kind: 'cours',
        summary: 'Espace probabilisé, propriétés des probabilités, probabilité conditionnelle, indépendance, théorème de Bayes et erreurs de raisonnement.',
        blocks: [
          {
            kind: 'list',
            title: 'Modéliser une expérience aléatoire',
            items: [
              'Choix de l’univers Ω (résultats possibles) et d’une tribu A d’événements (contient Ω et ∅, stable par complémentaire et par réunion finie ou dénombrable).',
              'Choix de la loi de probabilité P : A → [0, 1], additive sur les événements incompatibles. Le triplet (Ω, A, P) est l’espace probabilisé.',
              'Le choix de l’univers conditionne le calcul. Pour deux dés non pipés, « somme égale à 4 » : avec Ω₁ = 36 couples équiprobables, P = 3/36 = 1/12 ; avec Ω₂ = {2, …, 12}, les issues ne sont plus équiprobables (P({4}) = 3/36).',
              'Une probabilité s’interprète de façon fréquentiste (fréquence limite) ou subjectiviste (degré de croyance) ; l’axiomatisation de Kolmogorov (1933) s’affranchit de ce débat.',
            ],
          },
          {
            kind: 'formula',
            title: 'Propriétés découlant des axiomes',
            formula: 'P(Ā) = 1 − P(A)    ;    A ⊂ B ⇒ P(A) ≤ P(B)    ;    P(A ∪ B) = P(A) + P(B) − P(A ∩ B)',
          },
          {
            kind: 'formula',
            title: 'Probabilité conditionnelle',
            formula: 'P(A | B) = P(A ∩ B) / P(B)    ;    P(A ∩ B) = P(A | B) · P(B) = P(B | A) · P(A)',
          },
          {
            kind: 'text',
            title: 'Indépendance',
            body: 'A est indépendant de B si P(A | B) = P(A), ce qui équivaut à P(A ∩ B) = P(A) · P(B). Exemple : deux lancers de dé, A = « premier lancer pair » et B = « second lancer pair » : P(A ∩ B) = 9/36 = 1/4 = P(A) P(B), donc indépendants. Contre-exemple : deux lancers de pièce, A = « deux piles » et B = « au moins un pile » : P(A ∩ B) = 1/4 ≠ (1/4)(3/4).',
          },
          {
            kind: 'formula',
            title: 'Théorème de Bayes',
            formula: 'P(A | B) = P(B | A) · P(A) / P(B)    avec    P(B) = P(B | A) · P(A) + P(B | Ā) · P(Ā)',
          },
          {
            kind: 'table',
            title: 'Exemple : test de dépistage',
            table: {
              headers: ['Donnée', 'Valeur'],
              rows: [
                ['Prévalence P(H)', '0,1 % (H = « être malade »)'],
                ['Test positif si malade P(O | H)', '90 %'],
                ['Test négatif si sain', '97 %, donc P(O | Ā) = 3 %'],
                ['P(O)', '0,9 × 0,001 + 0,03 × 0,999 = 0,03087'],
                ['P(H | O)', '0,9 × 0,001 / 0,03087 ≈ 2,9 %'],
              ],
            },
          },
          {
            kind: 'list',
            title: 'Erreurs de raisonnement à éviter',
            items: [
              'Confondre P(A | B) et P(B | A) : « malade sachant positif » n’est pas « positif sachant malade ».',
              'Négliger le taux de base : la fiabilité d’un test ne suffit pas, il faut tenir compte de la probabilité a priori.',
              'Oublier les faux positifs et les faux négatifs lors de l’évaluation d’un test.',
              'Une affirmation extraordinaire requiert une preuve extraordinaire : avec une croyance a priori très faible, il faut une preuve très fiable pour dépasser 50 %.',
            ],
          },
          {
            kind: 'callout',
            title: 'Bayes comme modèle d’apprentissage',
            callout: {
              tone: 'tip',
              text: 'P(H | O) = P(O | H) · P(H) / P(O) : la probabilité a posteriori résulte de la probabilité a priori corrigée par la vraisemblance des observations. Exemple du jeu des trois portes : après l’ouverture d’une porte sans voiture par le présentateur, changer de choix donne 2/3 de chances de gagner.',
            },
          },
        ],
      },
      {
        id: 'gi333-s7',
        title: '7. Variables aléatoires, espérance et variance',
        kind: 'cours',
        summary: 'Variables discrètes et continues, loi, fonction de répartition, densité, espérance, variance, covariance, quantiles.',
        blocks: [
          {
            kind: 'list',
            title: 'Variable aléatoire, loi et répartition',
            items: [
              'Une variable aléatoire X est une fonction X : Ω → ℝ qui associe un nombre à chaque issue. Elle est discrète (valeurs isolées) ou continue (valeurs dans un intervalle).',
              'Variable discrète : loi k ↦ P(X = k) ; fonction de répartition F(x) = P(X ≤ x) = Σ P(X = x_k), constante par morceaux. Exemple : pour la somme de deux dés, P(X = k) vaut 1/36, 2/36, …, 6/36 (k = 7), …, 1/36.',
              'Variable continue : densité f ≥ 0 d’aire totale 1 ; P(a ≤ X ≤ b) = F(b) − F(a) = ∫ f(t) dt entre a et b (aire sous la courbe) ; P(X > b) = 1 − F(b).',
              'La variable centrée réduite Y = (X − E(X)) / σ vérifie E(Y) = 0 et V(Y) = 1. La médiane est la valeur du milieu de la fonction de répartition (égale à l’espérance si la loi est symétrique), le mode est la valeur la plus probable, et le quantile d’ordre p est F⁻¹(p).',
            ],
          },
          {
            kind: 'formula',
            title: 'Espérance',
            formula: 'E(X) = Σ x_i · P(X = x_i)  (discrète)    ;    E(X) = ∫ x · f(x) dx  (continue)    ;    E(X + Y) = E(X) + E(Y)',
          },
          {
            kind: 'formula',
            title: 'Variance et covariance',
            formula: 'V(X) = E[(X − E(X))²] = E(X²) − E(X)²    ;    V(X + Y) = V(X) + V(Y) + 2 cov(X, Y)',
          },
          {
            kind: 'callout',
            title: 'Variables indépendantes',
            callout: {
              tone: 'tip',
              text: 'Si X et Y sont indépendantes : E(XY) = E(X) E(Y) et V(X + Y) = V(X) + V(Y). L’additivité de l’espérance, elle, ne demande aucune hypothèse.',
            },
          },
        ],
      },
      {
        id: 'gi333-s8',
        title: '8. Lois usuelles',
        kind: 'cours',
        summary: 'Uniformes, Bernoulli, binomiale, géométrique, Poisson, exponentielle et loi normale avec leurs paramètres.',
        blocks: [
          {
            kind: 'table',
            title: 'Principales lois',
            table: {
              headers: ['Loi', 'Situation modélisée', 'Espérance', 'Variance'],
              rows: [
                ['Uniforme discrète U[a, b]', 'Chaque valeur de {a, …, b} est équiprobable (le loto)', '(a + b) / 2', '((b − a + 1)² − 1) / 12'],
                ['Uniforme continue U[a, b]', 'Densité constante 1/(b − a) sur [a, b]', '(a + b) / 2', '(b − a)² / 12'],
                ['Bernoulli B(p)', 'Une épreuve : succès (probabilité p) ou échec (1 − p)', 'p', 'p(1 − p)'],
                ['Binomiale B(n, p)', 'Nombre de succès sur n épreuves de Bernoulli indépendantes : P(X = k) = C(n, k) p^k (1 − p)^(n − k)', 'np', 'np(1 − p)'],
                ['Géométrique G(p)', 'Rang du premier succès : P(X = k) = (1 − p)^(k − 1) p', '1/p', '(1 − p)/p²'],
                ['Poisson P(λ)', 'Nombre d’éléments dans une file d’attente', 'λ', 'λ'],
                ['Exponentielle E(λ)', 'Durée de vie d’un composant, temps entre deux appels : f(x) = λ e^(−λx) pour x ≥ 0', '1/λ', '1/λ²'],
                ['Normale N(μ, σ²)', 'Phénomènes issus de nombreux événements aléatoires', 'μ', 'σ²'],
              ],
            },
          },
          {
            kind: 'list',
            title: 'La loi normale (gaussienne)',
            items: [
              'Deux paramètres : μ (position) et σ (dispersion). La loi est standard si μ = 0 et σ = 1.',
              'Si X ~ N(μ, σ²), alors (X − μ)/σ ~ N(0, 1) : on se ramène à la table de la loi standard. Exemple : si X ~ N(4, 2²), P(X < 6,5) = P(Y < 1,25) = 0,8943.',
              'Symétrie : F(−x) = 1 − F(x) et P(−x < Z < x) = 2F(x) − 1. Avec F(1,96) = 0,975, on a P(−1,96 < Z < 1,96) = 0,95.',
              'Stabilité : une combinaison linéaire de normales indépendantes est normale, a X₁ + b X₂ ~ N(aμ₁ + bμ₂, a²σ₁² + b²σ₂²).',
            ],
          },
          {
            kind: 'callout',
            title: 'Exemple : choisir entre deux avions',
            callout: {
              tone: 'info',
              text: 'Un avion à 4 moteurs arrive si moins de 2 pannes (X ~ B(4, p)), un avion à 2 moteurs si aucune panne (Y ~ B(2, p)). L’avion à 4 moteurs est préférable si P(X ≤ 1) ≥ P(Y = 0), soit p ≤ 2/3.',
            },
          },
        ],
      },
      {
        id: 'gi333-s9',
        title: '9. Théorèmes limites : loi des grands nombres et théorème central limite',
        kind: 'cours',
        summary: 'Inégalités de Markov et de Bienaymé-Tchebychev, loi faible des grands nombres et théorème central limite.',
        blocks: [
          {
            kind: 'formula',
            title: 'Inégalités',
            formula: 'Markov : P(Z ≥ a) ≤ E(Z) / a  (Z ≥ 0, a > 0)    ;    Bienaymé-Tchebychev : P(|X − E(X)| ≥ a) ≤ V(X) / a²',
          },
          {
            kind: 'text',
            title: 'Loi faible des grands nombres',
            body: 'Pour une suite de variables non corrélées de même espérance E(X) et de même variance finie, la moyenne empirique converge en probabilité vers E(X) : pour tout ε > 0, P(|X̄_n − E(X)| ≥ ε) tend vers 0 quand n tend vers l’infini. On l’obtient en appliquant Bienaymé-Tchebychev à X̄_n, dont la variance vaut V(X)/n. Ce résultat justifie a posteriori l’interprétation fréquentiste des probabilités.',
          },
          {
            kind: 'text',
            title: 'Théorème central limite',
            body: 'La variable Z_n = √n (X̄_n − E(X)) / σ est d’espérance nulle et de variance 1, et converge en loi vers la loi normale centrée réduite N(0, 1). Ainsi, pour n grand, X̄_n est approchée par une loi N(μ, σ²/n), quelle que soit la loi de la population.',
          },
        ],
      },
      {
        id: 'gi333-s10',
        title: '10. Estimation ponctuelle et intervalles de confiance',
        kind: 'cours',
        summary: 'Échantillonnage, estimateurs d’une moyenne, d’une variance et d’une proportion, erreur d’estimation et intervalles de confiance.',
        blocks: [
          {
            kind: 'list',
            title: 'Échantillon et erreur d’estimation',
            items: [
              'Un échantillon aléatoire de taille n vérifie deux conditions : les individus sont tirés dans la même population et de façon indépendante.',
              'Erreur absolue EA = |estimation − vraie valeur| ; erreur relative ER = EA / |vraie valeur|. Les valeurs calculées sur l’échantillon ne coïncident pas exactement avec celles de la population (erreur d’échantillonnage).',
              'L’estimateur X̄ de la moyenne est lui-même une variable aléatoire : E(X̄) = μ (la moyenne ne dépend pas de n) et son écart-type σ/√n décroît vers 0 quand n augmente.',
              'Si la population est gaussienne, X̄ est gaussienne pour tout n. Sinon, pour n > 30 environ, le théorème central limite donne une loi approximativement N(μ, σ²/n).',
            ],
          },
          {
            kind: 'table',
            title: 'Intervalle de confiance de la moyenne (niveau 1 − α)',
            table: {
              headers: ['Situation', 'Intervalle'],
              rows: [
                ['Grand échantillon (n > 30), σ connu', 'x̄ ± q(1 − α/2) · σ/√n'],
                ['Grand échantillon (n > 30), σ inconnu', 'x̄ ± q(1 − α/2) · S/√n'],
                ['Échantillon gaussien, σ connu (tout n)', 'x̄ ± q(1 − α/2) · σ/√n'],
                ['Petit échantillon gaussien, σ inconnu', 'x̄ ± t(n − 1 ; 1 − α/2) · S_c/√n (loi de Student à n − 1 degrés de liberté)'],
              ],
            },
          },
          {
            kind: 'text',
            title: 'Interprétation du niveau de confiance',
            body: 'q(β) est le quantile d’ordre β de la loi normale standard (q(0,975) = 1,96) et t(ν ; β) celui de la loi de Student à ν degrés de liberté. Avec une probabilité 1 − α, l’intervalle construit contient la moyenne de la population, et X̄ génère une erreur absolue inférieure à la demi-largeur de l’intervalle. Sur 10 intervalles à 95 % tirés d’échantillons différents, il est normal qu’environ 1 sur 20 ne contienne pas la vraie valeur.',
          },
          {
            kind: 'list',
            title: 'Variance et proportion',
            items: [
              'La variance de l’échantillon S² = (1/n) Σ (x_i − x̄)² est un estimateur biaisé : E(S²) = ((n − 1)/n) σ². On le corrige par S_c² = (1/(n − 1)) Σ (x_i − x̄)², sans biais.',
              'Pour une population gaussienne, (n − 1) S_c² / σ² suit une loi du χ² à n − 1 degrés de liberté, ce qui donne l’intervalle [(n − 1) S_c² / k(n − 1 ; 1 − α/2) ; (n − 1) S_c² / k(n − 1 ; α/2)].',
              'Proportion : p̂ est la fréquence observée de la modalité 1 ; E(p̂) = p et son écart-type vaut √(p(1 − p)/n). Si n p̂ > 5 et n(1 − p̂) > 5, l’intervalle de confiance est p̂ ± q(1 − α/2) · √(p̂(1 − p̂)/n).',
            ],
          },
          {
            kind: 'callout',
            title: 'Exemple du cours (n = 30)',
            callout: {
              tone: 'tip',
              text: 'Salaires gaussiens, σ inconnu : S_c = 4161,12 et t(29 ; 0,975) = 2,04, donc l’erreur est inférieure à 2,04 × 4161,1/√30 ≈ 1553,78 avec une probabilité de 95 %. Proportion p̂ = 0,7 : l’erreur est inférieure à 1,96 × √(0,3 × 0,7)/√30 ≈ 0,16 à 95 %.',
            },
          },
          {
            kind: 'list',
            title: 'Démarche à suivre',
            items: [
              'Constituer un échantillon de taille n, relever les observations et calculer l’estimateur du paramètre.',
              'Se demander si l’échantillon est grand (n > 30) et si la population est gaussienne.',
              'Fixer le niveau de confiance 1 − α puis calculer l’erreur d’estimation ou l’intervalle de confiance.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'gi-332',
    code: 'GI 332',
    title: 'Comptabilité et méthodes de gestion',
    shortTitle: 'Compta & Gestion',
    ueId: 'ue33',
    ueCode: 'UE 3',
    credits: 3,
    hasLab: 'ohada-balance',
    tagline: 'Droit comptable OHADA (AUDCIF révisé 2017), flux économiques, bilan, comptes et partie double, livres comptables (journal, grand livre, balance).',
    objectives: [
      'Connaître le cadre juridique du droit comptable OHADA (AUDCIF, SYSCOHADA révisé, postulats et conventions).',
      'Analyser les flux économiques en termes d’origine (ressource) et de destination (emploi).',
      'Présenter un bilan OHADA, vérifier l’égalité Actif = Passif, calculer le résultat, la situation nette et la valeur d’un fonds de commerce.',
      'Maîtriser le fonctionnement des comptes, le principe de la partie double et la tenue des livres comptables obligatoires.',
    ],
    sections: [
      {
        id: 'gi332-s1',
        title: '1. Introduction générale : rôle et histoire de la comptabilité',
        kind: 'cours',
        summary: 'Définition selon l’article 1 de l’AUDCIF, double utilité de l’information financière et naissance de la partie double (Luca Pacioli).',
        blocks: [
          {
            kind: 'text',
            title: 'Cadre de l’article 1 de l’AUDCIF',
            body: 'Toute entité soumise à l’Acte Uniforme relatif au Droit Comptable et à l’Information Financière (AUDCIF) doit mettre en place une comptabilité financière pour l’information externe et pour son propre usage. Elle classe, saisit et enregistre les opérations entraînant des mouvements de valeur traitées avec des tiers ou constatées dans sa gestion interne, afin de fournir les redditions de comptes et les informations nécessaires aux utilisateurs.',
          },
          {
            kind: 'callout',
            title: 'Définition officielle',
            callout: {
              tone: 'info',
              text: 'La comptabilité est un système d’organisation de l’information financière qui permet de saisir, de classer et d’enregistrer les données de base chiffrées, et de fournir après traitement approprié un ensemble d’informations conforme aux besoins des divers utilisateurs intéressés.',
            },
          },
          {
            kind: 'list',
            title: 'Deux utilités principales',
            items: [
              'Aide à la décision d’investissement (allocation des ressources).',
              'Reddition des comptes des activités commerciales (rôle contractuel et contrôle a posteriori au profit du chef d’entité et des tiers).',
            ],
          },
          {
            kind: 'text',
            title: 'Repère historique',
            body: 'D’abord tenue en partie simple (dépenses et recettes avec un solde), la comptabilité en partie double est apparue à Gênes vers 1340 puis a été formalisée par le mathématicien Luca Pacioli dans son ouvrage Tractatus paru à Venise en 1494.',
          },
        ],
      },
      {
        id: 'gi332-s2',
        title: '2. Le droit comptable et le plan comptable OHADA',
        kind: 'cours',
        summary: 'Révision de l’AUDCIF (2017), SYSCOHADA révisé, postulats comptables et conventions comptables guidant les états financiers.',
        blocks: [
          {
            kind: 'list',
            title: 'Évolution du cadre juridique OHADA',
            items: [
              'Acte uniforme initial adopté le 24 mars 2000 : entré en vigueur le 1er janvier 2001 pour les comptes personnels et en 2002 pour les comptes consolidés.',
              'Révision adoptée le 26 janvier 2017 à Brazzaville (Congo) et publiée au Journal Officiel le 15 février 2017.',
              'Entrée en vigueur du texte révisé : 1er janvier 2018 pour les comptes personnels et sociaux, et 1er janvier 2019 pour les comptes consolidés, combinés et états financiers en normes IFRS.',
              'Le nouvel AUDCIF comprend en annexe le SYSCOHADA révisé : Plan Comptable Général OHADA (PCGO), dispositif des comptes consolidés et combinés, et guides d’application.',
            ],
          },
          {
            kind: 'table',
            title: 'Les 5 postulats comptables du SYSCOHADA révisé',
            table: {
              headers: ['Postulat', 'Signification'],
              rows: [
                ['Postulat de l’entité', 'Seules les transactions de l’entité — et non celles de ses partenaires ou propriétaires — entrent dans les états financiers.'],
                ['Comptabilité d’engagement (ou d’exercice)', 'Les opérations sont enregistrées au moment où elles se produisent et non lors de leur encaissement ou paiement.'],
                ['Spécialisation des exercices', 'La vie de l’entité est découpée en exercices ; on rattache à chacun tous les produits et charges qui le concernent.'],
                ['Permanence des méthodes', 'Les règles d’évaluation et de présentation sont maintenues d’un exercice à l’autre pour permettre la comparabilité.'],
                ['Prééminence de la réalité économique sur l’apparence juridique', 'Le traitement comptable privilégie la substance économique de l’opération lorsqu’elle diverge de sa forme juridique.'],
              ],
            },
          },
          {
            kind: 'list',
            title: 'Les 5 conventions comptables',
            items: [
              'Coût historique.',
              'Prudence.',
              'Régularité et transparence.',
              'Correspondance bilan de clôture — bilan d’ouverture.',
              'Importance significative.',
            ],
          },
        ],
      },
      {
        id: 'gi332-s3',
        title: '3. Le fonctionnement de l’entité : flux, emplois et ressources',
        kind: 'cours',
        summary: 'Typologie des flux économiques (réels, de service, financiers), schématisation Origine → Destination et égalité Ressource = Emploi.',
        blocks: [
          {
            kind: 'text',
            title: 'Notion de flux économique',
            body: 'L’activité de l’entité génère des échanges avec l’extérieur (fournisseurs, clients, organismes financiers, État) et des mouvements internes qui modifient sa situation patrimoniale. Un flux économique désigne tout mouvement de biens, de services ou de monnaie entre l’entité et les tiers ou à l’intérieur de l’entité.',
          },
          {
            kind: 'list',
            title: 'Classification selon la nature du flux',
            items: [
              'Flux réels : mouvements de biens ou marchandises achetés (entrants) puis revendus (sortants).',
              'Flux de services : services achetés ou vendus par l’entité.',
              'Flux financiers : contrepartie monétaire d’un flux réel ou de service (espèces, chèque, virement, créance/dette).',
            ],
          },
          {
            kind: 'formula',
            title: 'Schématisation et règle d’équilibre',
            formula: 'Origine (A : Ressource)  ────►  Destination (B : Emploi)\nPour toute opération : Ressource = Emploi',
            body: 'Toute transaction entre deux agents économiques donne naissance à deux flux de sens contraire et de même valeur. L’origine (ressource) indique le moyen de financement ; la destination (emploi) indique l’utilisation de cette ressource.',
          },
        ],
      },
      {
        id: 'gi332-s4',
        title: '4. Le bilan OHADA et l’acquisition d’un fonds de commerce',
        kind: 'cours',
        summary: 'Patrimoine, actif et passif, égalité fondamentale, résultat, situation nette et valorisation d’un fonds de commerce.',
        blocks: [
          {
            kind: 'list',
            title: 'Structure et définitions',
            items: [
              'Le bilan est le tableau représentatif de la situation patrimoniale de l’entité à un moment donné. Il synthétise les cycles d’investissement, d’exploitation et de financement.',
              'Actif (partie gauche) : récapitule les biens et créances (emplois des ressources).',
              'Passif (partie droite) : indique l’origine des fonds utilisés (ressources : capitaux propres et dettes).',
            ],
          },
          {
            kind: 'formula',
            title: 'Équations fondamentales du bilan',
            formula: 'TOTAL ACTIF = TOTAL PASSIF\nRésultat = Total Biens − (Capital + Dettes)\nSituation Nette (S.N.) = Biens − Dettes (hors capital) = Capital ± Résultat',
            body: 'À la création (bilan d’ouverture), aucun résultat n’existe encore : Capital = Total Biens − Dettes. En fin d’exercice, un résultat positif est un bénéfice, un résultat négatif est une perte.',
          },
          {
            kind: 'table',
            title: 'Exemples de classement Actif / Passif',
            table: {
              headers: ['Côté du bilan', 'Postes courants du cours'],
              rows: [
                ['Actif (Emplois)', 'Terrains, Bâtiments / Constructions, Matériel de transport, Matériel informatique, Mobilier de bureau, Fonds/Clientèle, Titres de participation, Prêts, Marchandises, Produits finis, Clients, Titres de placement, Banque, CCP, Caisse'],
                ['Passif (Ressources)', 'Capital, Réserves, Résultat (+ ou −), Emprunts à long terme, Fournisseurs, État, Dettes envers les organismes sociaux'],
              ],
            },
          },
          {
            kind: 'list',
            title: 'Acquisition d’un fonds de commerce',
            items: [
              'Le prix de reprise (valeur nette du fonds) est la différence entre le total des éléments d’actif repris (biens et créances) et le total des dettes reprises.',
              'La partie réglée au comptant constitue un décaissement non récurrent.',
              'La partie à crédit s’enregistre au compte 1682 si elle est matérialisée par des billets de fonds, ou au compte 484 si elle n’est pas matérialisée par des billets de fonds.',
            ],
          },
        ],
      },
      {
        id: 'gi332-s5',
        title: '5. Le compte et le principe de la partie double',
        kind: 'cours',
        summary: 'Tracés d’un compte, règles de débit/crédit pour l’actif et le passif, calcul et placement du solde, et réciprocité de la partie double.',
        blocks: [
          {
            kind: 'text',
            title: 'Définition du compte',
            body: 'Le compte est un tableau à deux parties regroupant par nature les opérations de l’entité au fur et à mesure qu’elles surviennent. Par convention, la partie gauche s’appelle Débit et la partie droite s’appelle Crédit. Chaque côté mentionne la date, le libellé (résumé de l’opération) et le montant.',
          },
          {
            kind: 'list',
            title: 'Les quatre tracés présentés dans le cours',
            items: [
              'Compte classique (présentation détaillée) : colonnes Dates, Libellés, Montants séparées pour Débit et Crédit.',
              'Compte à colonnes mariées : dates et libellés communs, colonnes Montants (D/C) et Soldes (D/C).',
              'Compte à colonnes mariées avec cumul et solde : ajoute les colonnes Cumul (D/C).',
              'Compte schématique (compte en T) : forme simplifiée « D  N° Compte  C ».',
            ],
          },
          {
            kind: 'table',
            title: 'Règles de fonctionnement des comptes de bilan',
            table: {
              headers: ['Catégorie', 'Augmentation', 'Diminution'],
              rows: [
                ['Comptes d’Actif (Emplois)', 'Débit (gauche)', 'Crédit (droite)'],
                ['Comptes du Passif (Ressources)', 'Crédit (droite)', 'Débit (gauche)'],
              ],
            },
          },
          {
            kind: 'formula',
            title: 'Solde d’un compte et principe de la partie double',
            formula: 'Solde = Total fort − Total faible = Total Débit − Total Crédit\nPartie double : Somme des comptes débités = Somme des comptes crédités (Total Débits = Total Crédits)',
            body: 'Solde débiteur si Total Débit > Total Crédit ; créditeur si Total Crédit > Total Débit ; nul si égalité. À l’ouverture (solde initial), le solde se place de son côté naturel. À la clôture, il s’inscrit du côté le plus faible pour équilibrer le compte.',
          },
        ],
      },
      {
        id: 'gi332-s6',
        title: '6. Les livres comptables obligatoires (Journal, Grand Livre, Balance)',
        kind: 'cours',
        summary: 'Obligations de l’article 19 de l’AUDCIF révisé : journal (NCD/NCC, TVA 19,25 %), grand livre et balance à 4 ou 6 colonnes.',
        blocks: [
          {
            kind: 'list',
            title: 'Les quatre livres obligatoires (art. 19 de l’AUDCIF révisé 2017)',
            items: [
              'Le livre journal.',
              'Le grand livre.',
              'La balance générale.',
              'Le livre d’inventaire.',
            ],
          },
          {
            kind: 'list',
            title: 'Le Livre Journal',
            items: [
              'Registre chronologique et quotidien tenu sans blanc, sans surcharge ni altération.',
              'Rôles : répondre à une exigence légale, analyser chaque opération (comptes débités et crédités), prévenir erreurs et fraudes, vérifier la partie double.',
              'Colonnes : marge, NCD (numéro de compte débité), NCC (numéro de compte crédité), espace date/intitulés/libellé, MD (montant débité) et MC (montant crédité).',
              'Article simple (1 compte débité, 1 compte crédité) vs article composé (plusieurs comptes débités et/ou crédités). Les totaux MD et MC en bas de page doivent être égaux.',
            ],
          },
          {
            kind: 'code',
            title: 'Exemple du cours : achat de marchandises à crédit avec TVA (19,25 %)',
            code: 'Montant HT  = 700 000 FCFA\nTVA 19,25 % = 700 000 × 19,25 % = 134 750 FCFA\nNet à payer = 700 000 + 134 750 = 834 750 FCFA\n\n────────── 26/03/N ──────────\n601       Achat de marchandises               700 000\n4452      État, TVA récupérable               134 750\n    4011      Fournisseurs                             834 750\n(Facture n°…)',
          },
          {
            kind: 'list',
            title: 'Le Grand Livre et la Balance',
            items: [
              'Le Grand Livre (G.L.) regroupe l’ensemble des comptes ouverts dans l’entité, alimentés par report depuis le journal. Formes possibles : registre cousu (coursu), feuillets mobiles ou comptes en T.',
              'La Balance récapitule à une date donnée tous les comptes, leurs mouvements débit/crédit depuis le début de la période et leurs soldes. Elle vérifie le report exact du journal vers le grand livre et donne une vue générale de la situation.',
              'Balance à 4 colonnes : Dates, Intitulés, Montants (D/C), Soldes (D/C).',
              'Balance à 6 colonnes : ajoute Soldes d’ouverture (D/C) avant Mouvements de la période (D/C) et Soldes (D/C).',
            ],
          },
        ],
      },
    ],
  },
];
