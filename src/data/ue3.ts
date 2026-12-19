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
];
