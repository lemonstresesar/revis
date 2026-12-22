import type { QroQuestion } from '../types/revision';

export const QRO_UE3: QroQuestion[] = [
  // ======================== GI 312 — Outils Collaboratifs & Présentation (10) ========================
  {
    id: 'qro-gi312-1',
    subjectCode: 'GI 312',
    ueId: 'ue33',
    prompt:
      'Distinguez le leadership de la coordination au sein d’une équipe projet, puis citez les quatre principaux rôles évoqués dans le cours.',
    modelAnswer:
      'Le leadership donne une direction générale, mobilise les membres et influence positivement le collectif (sans se limiter à l’autorité hiérarchique). La coordination organise et articule concrètement les tâches, échéances et informations pour qu’elles convergent vers l’objectif commun. Les rôles typiques d’une équipe projet sont : leader, coordinateur, expert technique et scribe (chargé de la documentation et de la traçabilité).',
    keyConcepts: [
      { label: 'Leadership = direction / mobilisation', keywords: ['leadership', 'direction', 'mobiliser', 'influencer'] },
      { label: 'Coordination = organisation / suivi', keywords: ['coordination', 'organiser', 'taches', 'echeances', 'articuler'] },
      { label: 'Rôles : leader, coordinateur, expert, scribe', keywords: ['leader', 'coordinateur', 'expert', 'scribe'] },
    ],
  },
  {
    id: 'qro-gi312-2',
    subjectCode: 'GI 312',
    ueId: 'ue33',
    prompt:
      'Décrivez les étapes du cycle de vie d’une équipe et expliquez pourquoi la phase de tensions n’est pas nécessairement un échec.',
    modelAnswer:
      'Une équipe passe généralement par quatre phases : la formation (découverte, prudence), la phase de tensions/confrontations (divergence d’opinions), la normalisation (établissement des règles communes et habitudes de coopération) et la performance (travail fluide, autonome et coordonné), suivie parfois de transformation/dissolution. La phase de tensions est normale car elle permet de clarifier les rôles, règles et modes de fonctionnement avant de coopérer efficacement.',
    keyConcepts: [
      { label: 'Formation, tensions, normalisation, performance', keywords: ['formation', 'tension', 'confrontation', 'normalisation', 'performance'] },
      { label: 'Dissolution / transformation', keywords: ['dissolution', 'transformation', 'fin'] },
      { label: 'Tensions utiles pour clarifier', keywords: ['normale', 'clarifier', 'regles', 'constructif', 'pas un echec'] },
    ],
  },
  {
    id: 'qro-gi312-3',
    subjectCode: 'GI 312',
    ueId: 'ue33',
    prompt:
      'Expliquez les trois sens de circulation de l’information dans une organisation (descendante, ascendante, horizontale) et le risque lié à l’absence de chacun.',
    modelAnswer:
      'La communication descendante va des responsables vers les collaborateurs (orientations, consignes, décisions). La communication ascendante remonte du terrain vers la hiérarchie (avancement, difficultés, améliorations). La communication horizontale relie des collaborateurs de même niveau ou différents services (coordination). Sans ascendante, les dirigeants ignorent les problèmes terrain ; sans horizontale, des silos, doublons et retards apparaissent ; une communication uniquement descendante démotive les équipes.',
    keyConcepts: [
      { label: 'Descendante (hiérarchie → équipes)', keywords: ['descendante', 'consigne', 'decision', 'responsable'] },
      { label: 'Ascendante (terrain → hiérarchie)', keywords: ['ascendante', 'remonter', 'terrain', 'difficulte'] },
      { label: 'Horizontale (pairs / inter-services / silos)', keywords: ['horizontale', 'silo', 'doublon', 'service', 'meme niveau'] },
    ],
  },
  {
    id: 'qro-gi312-4',
    subjectCode: 'GI 312',
    ueId: 'ue33',
    prompt:
      'En quoi consistent l’écoute active, la reformulation et le feedback professionnel constructif ?',
    modelAnswer:
      'L’écoute active consiste à accorder toute son attention à l’interlocuteur sans l’interrompre afin de comprendre le sens et les besoins derrière ses mots. La reformulation reprend l’information avec ses propres mots (de façon neutre) pour vérifier sa bonne compréhension et lever les malentendus. Un feedback constructif s’appuie sur des faits observables (et non des jugements de personnalité), explique l’impact et propose une piste d’amélioration.',
    keyConcepts: [
      { label: 'Écoute active sans interrompre', keywords: ['ecoute active', 'attention', 'interrompre', 'besoin'] },
      { label: 'Reformulation neutre avec ses mots', keywords: ['reformulation', 'propres mots', 'verifier', 'malentendu', 'neutre'] },
      { label: 'Feedback basé sur des faits observables', keywords: ['feedback', 'faits', 'observable', 'jugement', 'amelioration'] },
    ],
  },
  {
    id: 'qro-gi312-5',
    subjectCode: 'GI 312',
    ueId: 'ue33',
    prompt:
      'Que doit contenir un ordre du jour efficace et quelle est la différence entre un compte rendu et un procès-verbal ?',
    modelAnswer:
      'Un ordre du jour efficace précise l’objectif, la date, l’heure, le lieu/lien, les sujets classés par priorité (distinguant information, discussion et décision) et le temps prévu par séquence. Le compte rendu conserve une trace synthétique des points abordés, décisions et actions (avec responsable et échéance). Le procès-verbal a une portée plus formelle et institutionnelle pour attester officiellement des décisions d’une instance.',
    keyConcepts: [
      { label: 'Ordre du jour : objectif, sujets, durées', keywords: ['ordre du jour', 'objectif', 'priorite', 'duree', 'temps'] },
      { label: 'Compte rendu : décisions, responsables, échéances', keywords: ['compte rendu', 'decision', 'responsable', 'echeance', 'action'] },
      { label: 'Procès-verbal : forme officielle/institutionnelle', keywords: ['proces-verbal', 'formel', 'officiel', 'institutionnel'] },
    ],
  },
  {
    id: 'qro-gi312-6',
    subjectCode: 'GI 312',
    ueId: 'ue33',
    prompt:
      'Distinguez les conflits portant sur les tâches, sur les processus et relationnels, puis présentez la méthode DESC.',
    modelAnswer:
      'Un conflit de tâche porte sur ce qui doit être fait, un conflit de processus sur la manière de réaliser le travail, et un conflit relationnel sur les comportements ou relations entre personnes. La méthode DESC est un outil de communication assertive en 4 étapes : Décrire (faits objectifs), Exprimer (ressenti/conséquences centré sur soi), Spécifier (comportement ou solution attendue) et Conclure (bénéfices positifs et accord).',
    keyConcepts: [
      { label: 'Types : tâche, processus, relationnel', keywords: ['tache', 'processus', 'relationnel'] },
      { label: 'DESC : Décrire, Exprimer', keywords: ['decrire', 'exprimer', 'fait', 'ressenti'] },
      { label: 'DESC : Spécifier, Conclure', keywords: ['specifier', 'conclure', 'solution', 'accord', 'benefice'] },
    ],
  },
  {
    id: 'qro-gi312-7',
    subjectCode: 'GI 312',
    ueId: 'ue33',
    prompt:
      'Expliquez l’importance de la gestion des versions, des conventions de nommage et de la traçabilité dans le travail collaboratif numérique.',
    modelAnswer:
      'La gestion des versions (historique intégré ou contrôle de versions) évite les doublons et permet de revenir à un état antérieur en cas d’erreur. Une convention de nommage claire (nom du document, date ou numéro de version, statut) remplace les fichiers ambigus (« final2 », « dernière version »). La traçabilité identifie qui a modifié quoi et assure transparence, continuité et responsabilisation au sein de l’équipe.',
    keyConcepts: [
      { label: 'Éviter noms ambigus / convention', keywords: ['nommage', 'convention', 'final', 'doublon', 'numero de version'] },
      { label: 'Historique et retour arrière', keywords: ['historique', 'version', 'anterieur', 'erreur'] },
      { label: 'Traçabilité et continuité', keywords: ['tracabilite', 'transparence', 'continuite', 'contribution'] },
    ],
  },
  {
    id: 'qro-gi312-8',
    subjectCode: 'GI 312',
    ueId: 'ue33',
    prompt:
      'Expliquez le principe « Less is More » et les règles clés de lisibilité et de hiérarchisation dans la conception de diapositives.',
    modelAnswer:
      '« Less is More » signifie ne conserver que les éléments indispensables à la compréhension du message afin d’éviter la surcharge cognitive et que le public ne lise au lieu d’écouter. La lisibilité repose sur une taille de caractères suffisante, un fort contraste texte/fond, un espacement aéré et un nombre limité de polices et couleurs cohérentes. La hiérarchisation guide le regard du titre/message clé vers les éléments secondaires.',
    keyConcepts: [
      { label: 'Essentiel / pas de surcharge texte', keywords: ['less is more', 'surcharge', 'essentiel', 'simplicite'] },
      { label: 'Lisibilité : contraste, taille, police', keywords: ['lisibilite', 'contraste', 'taille', 'police', 'espacement'] },
      { label: 'Hiérarchisation de l’information', keywords: ['hierarchisation', 'message principal', 'regard', 'secondaire'] },
    ],
  },
  {
    id: 'qro-gi312-9',
    subjectCode: 'GI 312',
    ueId: 'ue33',
    prompt:
      'Comment structurer un récit technique (storytelling) et quelle est la différence entre une caractéristique technique et un bénéfice ?',
    modelAnswer:
      'Un récit technique suit une progression logique factuelle : contexte/situation vécue → problème clairement identifié (et ses conséquences) → solution proposée → bénéfices concrets démontrés (appuyés par des preuves/données). Une caractéristique décrit ce que le produit possède ou fait ; un bénéfice explique la valeur concrète qu’il apporte à l’utilisateur (gain de temps, baisse de coût, réduction de risque).',
    keyConcepts: [
      { label: 'Progression problème → solution → bénéfices', keywords: ['probleme', 'solution', 'benefice', 'storytelling'] },
      { label: 'Caractéristique vs bénéfice', keywords: ['caracteristique', 'valeur', 'gain de temps', 'utilisateur'] },
      { label: 'Vulgariser sans dénaturer', keywords: ['vulgariser', 'analogie', 'faits', 'preuve'] },
    ],
  },
  {
    id: 'qro-gi312-10',
    subjectCode: 'GI 312',
    ueId: 'ue33',
    prompt:
      'Présentez la méthode en 4 étapes pour répondre à une question difficile du public et comment réagir si l’on ne connaît pas la réponse.',
    modelAnswer:
      'Après avoir écouté la question sans interrompre et éventuellement reformulé, on répond avec méthode : 1) réponse directe, 2) justification/argument, 3) illustration/exemple ou donnée, 4) conclusion synthétique. Si l’on ne connaît pas la réponse, on reconnaît honnêtement la limite avec professionnalisme (éviter d’inventer), on précise ce que l’on sait et on indique comment l’information sera vérifiée.',
    keyConcepts: [
      { label: 'Écoute et reformulation préalable', keywords: ['ecouter', 'reformuler', 'calme'] },
      { label: 'Réponse, justification, illustration, conclusion', keywords: ['reponse directe', 'justification', 'exemple', 'illustration', 'conclusion'] },
      { label: 'Honnêteté si donnée inconnue', keywords: ['honnete', 'ne sais pas', 'inventer', 'verifier', 'limite'] },
    ],
  },

  // ======================== GI-GRT 312 — Entrepreneuriat (10) ========================
  {
    id: 'qro-gigrt312-1',
    subjectCode: 'GI-GRT 312',
    ueId: 'ue33',
    prompt:
      'Distinguez les notions de besoin, de problème, d’idée et d’opportunité entrepreneuriale.',
    modelAnswer:
      'Un besoin est une attente ou nécessité ressentie par un utilisateur. Un problème est l’obstacle qui empêche de satisfaire ce besoin. Une idée est une première réponse envisagée à ce problème. Une opportunité entrepreneuriale apparaît lorsque cette idée est pertinente, réalisable et susceptible de créer durablement de la valeur économique ou sociale (tout problème ou idée originale n’est pas automatiquement une opportunité).',
    keyConcepts: [
      { label: 'Besoin vs problème', keywords: ['besoin', 'probleme', 'attente', 'empeche', 'obstacle'] },
      { label: 'Idée = réponse envisagée', keywords: ['idee', 'reponse', 'solution'] },
      { label: 'Opportunité = viable / créatrice de valeur', keywords: ['opportunite', 'valeur', 'viable', 'realisable'] },
    ],
  },
  {
    id: 'qro-gigrt312-2',
    subjectCode: 'GI-GRT 312',
    ueId: 'ue33',
    prompt:
      'Expliquez le principe des « 5 Pourquoi » et citez trois techniques de génération d’idées vues en cours.',
    modelAnswer:
      'La méthode des « 5 Pourquoi » consiste à poser successivement la question « Pourquoi ? » à propos d’un symptôme observé afin de remonter jusqu’à la cause profonde du problème avant d’imaginer une solution. Parmi les techniques de génération d’idées : le brainstorming (production collective sans critique), la carte mentale, la méthode SCAMPER (Substituer, Combiner, Adapter, Modifier, Proposer un autre usage, Éliminer, Réorganiser), l’observation, l’analogie et la co-création.',
    keyConcepts: [
      { label: '5 Pourquoi → cause profonde', keywords: ['5 pourquoi', 'cause profonde', 'symptome', 'origine'] },
      { label: 'Brainstorming / carte mentale / co-création', keywords: ['brainstorming', 'carte mentale', 'co-creation', 'analogie', 'observation'] },
      { label: 'SCAMPER', keywords: ['scamper', 'substituer', 'combiner', 'adapter', 'eliminer'] },
    ],
  },
  {
    id: 'qro-gigrt312-3',
    subjectCode: 'GI-GRT 312',
    ueId: 'ue33',
    prompt:
      'Définissez la proposition de valeur et le modèle économique d’un projet entrepreneurial.',
    modelAnswer:
      'La proposition de valeur est la promesse faite au client sur le bénéfice spécifique qu’il obtiendra grâce à l’offre (pourquoi nous choisir plutôt qu’un concurrent : prix, praticité, qualité, rapidité…). Le modèle économique explique de façon cohérente comment l’entreprise crée, délivre et capte de la valeur de manière durable (clients, sources de revenus, coûts, canaux, partenaires, ressources clés).',
    keyConcepts: [
      { label: 'Proposition de valeur = bénéfice différenciant', keywords: ['proposition de valeur', 'promesse', 'benefice', 'differenciation'] },
      { label: 'Modèle économique : créer, délivrer, capter', keywords: ['modele economique', 'revenu', 'cout', 'durable', 'capter'] },
      { label: 'Composants clés', keywords: ['client', 'canaux', 'partenaire', 'ressource'] },
    ],
  },
  {
    id: 'qro-gigrt312-4',
    subjectCode: 'GI-GRT 312',
    ueId: 'ue33',
    prompt:
      'Citez quatre formes juridiques courantes dans l’espace OHADA / au Cameroun et les principaux critères de choix du statut.',
    modelAnswer:
      'Formes courantes : l’entreprise individuelle (personne physique, projet seul), la SARL (PME / structure sociétaire classique), la SA (grands projets nécessitant d’importants capitaux) et la SAS (organisation statutaire flexible). Les critères de choix incluent : le nombre de fondateurs, les besoins de financement, le niveau de responsabilité/protection juridique recherché, la gouvernance, les perspectives de croissance et le régime fiscal.',
    keyConcepts: [
      { label: 'Formes : EI, SARL, SA, SAS', keywords: ['individuelle', 'sarl', 'sa', 'sas', 'ohada'] },
      { label: 'Critères associés / capitaux / croissance', keywords: ['fondateur', 'financement', 'capital', 'croissance'] },
      { label: 'Responsabilité, gouvernance, fiscalité', keywords: ['responsabilite', 'gouvernance', 'fiscalite'] },
    ],
  },
  {
    id: 'qro-gigrt312-5',
    subjectCode: 'GI-GRT 312',
    ueId: 'ue33',
    prompt:
      'À quoi sert le business plan et quelles grandes parties contient-il ? Pourquoi les prévisions financières doivent-elles reposer sur des hypothèses justifiées ?',
    modelAnswer:
      'Le business plan sert à la fois à convaincre des financeurs/partenaires et à piloter la cohérence du projet. Il comprend : présentation du projet, analyse du marché, stratégie commerciale et marketing, organisation/ressources et prévisions financières (investissements, charges, CA, trésorerie). Chaque chiffre doit être relié à des hypothèses commerciales réalistes (nombre de clients, volume, prix moyen) pour vérifier la vraie viabilité.',
    keyConcepts: [
      { label: 'Outil de formalisation et pilotage', keywords: ['business plan', 'pilotage', 'coherence', 'financeur'] },
      { label: 'Composantes (marché, stratégie, finance)', keywords: ['marche', 'strategie', 'organisation', 'previsions financieres'] },
      { label: 'Hypothèses commerciales justifiées', keywords: ['hypothese', 'realiste', 'justifi', 'prix moyen', 'tresorerie'] },
    ],
  },
  {
    id: 'qro-gigrt312-6',
    subjectCode: 'GI-GRT 312',
    ueId: 'ue33',
    prompt:
      'Expliquez ce qu’on entend par « entreprise comme système ouvert » et distinguez environnement interne, micro-environnement et macro-environnement.',
    modelAnswer:
      'L’entreprise est un système ouvert car elle entretient des échanges permanents avec son extérieur : elle capte des ressources, les transforme en biens/services pour le marché et reçoit des retours (revenus, signaux clients). L’environnement interne regroupe ce qu’elle maîtrise (RH, finances, équipements, culture). Le micro-environnement comprend les acteurs proches (clients, concurrents, fournisseurs, distributeurs). Le macro-environnement rassemble les grandes forces externes globales (économie, politique, droit, technologie, société, écologie).',
    keyConcepts: [
      { label: 'Système ouvert = échanges permanents', keywords: ['systeme ouvert', 'echange', 'ressources', 'retour'] },
      { label: 'Micro-environnement (acteurs proches)', keywords: ['micro', 'client', 'concurrent', 'fournisseur'] },
      { label: 'Macro-environnement (forces globales)', keywords: ['macro', 'economie', 'politique', 'technologie', 'juridique', 'ecologie'] },
    ],
  },
  {
    id: 'qro-gigrt312-7',
    subjectCode: 'GI-GRT 312',
    ueId: 'ue33',
    prompt:
      'Comparez les outils de diagnostic PESTEL et SWOT : à quel niveau agit chacun et comment doit-on exploiter une matrice SWOT ?',
    modelAnswer:
      'La méthode PESTEL analyse exclusivement le macro-environnement selon six dimensions : Politique, Économique, Socioculturelle, Technologique, Écologique et Légale. La matrice SWOT croise l’analyse interne (Forces et Faiblesses) avec l’analyse externe (Opportunités et Menaces). Une force n’est stratégique que si elle permet de saisir une opportunité ou contrer une menace, afin de déboucher sur des décisions.',
    keyConcepts: [
      { label: 'PESTEL = 6 dimensions macro', keywords: ['pestel', 'politique', 'economique', 'socioculturel', 'technologique', 'ecologique', 'legal'] },
      { label: 'SWOT : interne (F/F) vs externe (O/M)', keywords: ['swot', 'force', 'faiblesse', 'opportunite', 'menace', 'interne', 'externe'] },
      { label: 'Passage au diagnostic stratégique', keywords: ['decision', 'croiser', 'saisir', 'reduire'] },
    ],
  },
  {
    id: 'qro-gigrt312-8',
    subjectCode: 'GI-GRT 312',
    ueId: 'ue33',
    prompt:
      'Citez les cinq forces concurrentielles inspirées de Michael Porter et distinguez le risque d’un problème déjà présent.',
    modelAnswer:
      'Les cinq forces concurrentielles sont : 1) la rivalité entre concurrents existants, 2) la menace de nouveaux entrants, 3) le pouvoir de négociation des fournisseurs, 4) le pouvoir de négociation des clients, et 5) la menace de produits/services de substitution. Par ailleurs, un problème est une difficulté déjà présente, alors qu’un risque est un événement incertain susceptible d’arriver et d’impacter négativement le projet.',
    keyConcepts: [
      { label: 'Rivalité / nouveaux entrants / substituts', keywords: ['rivalite', 'entrants', 'substitution', 'substitut'] },
      { label: 'Pouvoir fournisseurs et clients', keywords: ['fournisseur', 'client', 'negociation', 'porter'] },
      { label: 'Risque (incertain futur) vs problème (présent)', keywords: ['risque', 'incertain', 'probabilite', 'deja present'] },
    ],
  },
  {
    id: 'qro-gigrt312-9',
    subjectCode: 'GI-GRT 312',
    ueId: 'ue33',
    prompt:
      'Distinguez préincubation, incubation et accélération dans l’écosystème entrepreneurial, ainsi que coaching et mentorat.',
    modelAnswer:
      'La préincubation aide en amont à transformer une idée en projet structuré. L’incubation accompagne un projet plus mature vers la création et les premiers clients (espaces, réseau, conseils). L’accélération cible des entreprises à fort potentiel visant une croissance rapide. Le coaching aide l’entrepreneur à clarifier ses objectifs et résoudre ses blocages, tandis que le mentorat repose sur la transmission d’expérience par un pair expérimenté.',
    keyConcepts: [
      { label: 'Préincubation → idée vers projet', keywords: ['preincubation', 'amont', 'idee', 'structurer'] },
      { label: 'Incubation vs accélération', keywords: ['incubation', 'acceleration', 'croissance rapide', 'maturite'] },
      { label: 'Coaching vs mentorat (expérience)', keywords: ['coaching', 'mentorat', 'experience', 'objectif'] },
    ],
  },
  {
    id: 'qro-gigrt312-10',
    subjectCode: 'GI-GRT 312',
    ueId: 'ue33',
    prompt:
      'Quelles sont les trois dimensions de la performance durable et en quoi consiste l’économie circulaire ?',
    modelAnswer:
      'La performance durable articule trois dimensions complémentaires : économique (rentabilité, chiffre d’affaires, pérennité), sociale (emplois, conditions de travail, inclusion, impact social) et environnementale (déchets, énergie, ressources, émissions). L’économie circulaire vise à réduire le gaspillage des ressources en privilégiant la réutilisation, la réparation, le recyclage et l’allongement de la durée de vie des produits.',
    keyConcepts: [
      { label: 'Performance économique, sociale, environnementale', keywords: ['economique', 'sociale', 'environnementale', 'rse', 'durable'] },
      { label: 'Économie circulaire : réduire gaspillage', keywords: ['circulaire', 'gaspillage', 'recyclage', 'reutilisation', 'reparation'] },
      { label: 'Entrepreneuriat social / équilibre', keywords: ['equilibre', 'rentabilite', 'impact', 'duree de vie'] },
    ],
  },

  // ======================== GI 315 — Droit et Aspects Juridiques des TIC (10) ========================
  {
    id: 'qro-gi315-1',
    subjectCode: 'GI 315',
    ueId: 'ue33',
    prompt:
      'Définissez le droit des TIC et citez au moins trois textes légaux camerounais majeurs qui l’encadrent.',
    modelAnswer:
      'Le droit des TIC est l’ensemble des règles juridiques encadrant les activités liées à l’informatique, aux réseaux, aux communications électroniques et aux contenus numériques. Au Cameroun, il repose notamment sur la loi n° 2010/012 relative à la cybersécurité et la cybercriminalité, la loi n° 2010/013 régissant les communications électroniques, la loi-cadre n° 2011/012 sur la protection du consommateur et la loi n° 2000/011 sur le droit d’auteur et les droits voisins.',
    keyConcepts: [
      { label: 'Règles juridiques du numérique/TIC', keywords: ['regles', 'juridique', 'numerique', 'tic', 'reseaux', 'informatique'] },
      { label: 'Loi 2010/012 et/ou 2010/013', keywords: ['2010/012', '2010/013', 'cybersecurite', 'cybercriminalite'] },
      { label: 'Lois 2011/012 et/ou 2000/011', keywords: ['2011/012', 'consommateur', '2000/011', 'droit d auteur'] },
    ],
  },
  {
    id: 'qro-gi315-2',
    subjectCode: 'GI 315',
    ueId: 'ue33',
    prompt:
      'Quelle est la différence entre un logiciel protégé par le droit d’auteur et une licence libre (open source) comme GPL ou MIT ?',
    modelAnswer:
      'En droit camerounais (loi n° 2000/011), le logiciel est protégé par le droit d’auteur dès sa création (en tant qu’œuvre originale : code source, objet, documentation). Le droit d’auteur n’est pas supprimé par l’open source : une licence libre (GPL, MIT, Apache) accorde contractuellement les libertés d’utiliser, d’étudier, de modifier et de redistribuer le code, sous conditions (ex. copyleft pour la GPL imposant la même licence aux dérivés).',
    keyConcepts: [
      { label: 'Protection par le droit d’auteur (2000/011)', keywords: ['droit d auteur', '2000/011', 'creation', 'original'] },
      { label: 'Libertés open source', keywords: ['libre', 'open source', 'modifier', 'redistribuer', 'etudier', 'code source'] },
      { label: 'Copyleft (GPL) vs permissive (MIT)', keywords: ['gpl', 'mit', 'copyleft', 'condition', 'licence'] },
    ],
  },
  {
    id: 'qro-gi315-3',
    subjectCode: 'GI 315',
    ueId: 'ue33',
    prompt:
      'Qu’est-ce qu’une donnée à caractère personnel et quels sont les principes fondamentaux qui encadrent son traitement ?',
    modelAnswer:
      'Une donnée à caractère personnel est toute information permettant d’identifier directement ou indirectement une personne physique (nom, numéro de téléphone, adresse IP, photo, matricule). Son traitement doit respecter des principes clés : licéité et loyauté (consentement ou base légale), finalité déterminée et légitime, proportionnalité/minimisation, exactitude, durée de conservation limitée et sécurité/confidentialité.',
    keyConcepts: [
      { label: 'Identification directe ou indirecte', keywords: ['identifier', 'directement', 'indirectement', 'personne physique', 'ip'] },
      { label: 'Licéité, consentement et finalité', keywords: ['consentement', 'finalite', 'licite', 'legitime'] },
      { label: 'Minimisation, conservation, sécurité', keywords: ['minimisation', 'proportionnalite', 'conservation', 'securite', 'confidentialite'] },
    ],
  },
  {
    id: 'qro-gi315-4',
    subjectCode: 'GI 315',
    ueId: 'ue33',
    prompt:
      'Citez quatre droits reconnus aux personnes concernées par la collecte de leurs données personnelles.',
    modelAnswer:
      'Les personnes concernées disposent notamment : du droit à l’information (savoir qui collecte et pourquoi), du droit d’accès (obtenir copie des données détenues), du droit de rectification (corriger des informations inexactes), du droit d’opposition (refuser un traitement légitimement contestable) et du droit de suppression / à l’effacement.',
    keyConcepts: [
      { label: 'Droit d’information / accès', keywords: ['information', 'acces', 'consulter', 'copie'] },
      { label: 'Droit de rectification', keywords: ['rectification', 'corriger', 'modifier'] },
      { label: 'Droit d’opposition / suppression', keywords: ['opposition', 'suppression', 'effacement', 'oubli'] },
    ],
  },
  {
    id: 'qro-gi315-5',
    subjectCode: 'GI 315',
    ueId: 'ue33',
    prompt:
      'Quelles sont les conditions de validité juridique d’une signature électronique et d’un écrit électronique ?',
    modelAnswer:
      'L’écrit électronique a la même force probante que le papier s’il est possible d’identifier dûment la personne dont il émane et qu’il est établi et conservé dans des conditions garantissant son intégrité. Une signature électronique fiable doit identifier le signataire de façon unique, être créée par des moyens sous son contrôle exclusif et garantir son lien avec l’acte afin de détecter toute modification ultérieure (via cryptographie/certificat).',
    keyConcepts: [
      { label: 'Identification du signataire', keywords: ['identifier', 'identite', 'signataire', 'unique'] },
      { label: 'Intégrité du document', keywords: ['integrite', 'non modifie', 'alteration', 'conservation'] },
      { label: 'Contrôle exclusif / valeur probante', keywords: ['controle exclusif', 'force probante', 'certificat', 'preuve'] },
    ],
  },
  {
    id: 'qro-gi315-6',
    subjectCode: 'GI 315',
    ueId: 'ue33',
    prompt:
      'Quelles clauses essentielles doit contenir un contrat informatique (développement, maintenance ou prestation de services) ?',
    modelAnswer:
      'Un contrat informatique doit préciser : l’objet et le cahier des charges (prestations attendues), les obligations respectives (obligation de moyens ou de résultat), les prix et modalités de paiement, les délais et pénalités, les clauses de confidentialité et de propriété intellectuelle (cession ou licence), la recette/validation, les garanties/maintenance (SLA), la responsabilité et les modalités de résiliation/règlement des litiges.',
    keyConcepts: [
      { label: 'Objet / cahier des charges / délais', keywords: ['objet', 'cahier des charges', 'delai', 'prix'] },
      { label: 'Propriété intellectuelle / confidentialité', keywords: ['propriete intellectuelle', 'confidentialite', 'cession', 'licence'] },
      { label: 'Moyens vs résultat / maintenance / résiliation', keywords: ['moyens', 'resultat', 'recette', 'maintenance', 'resiliation', 'litige'] },
    ],
  },
  {
    id: 'qro-gi315-7',
    subjectCode: 'GI 315',
    ueId: 'ue33',
    prompt:
      'Quel délai de rétractation prévoit la loi-cadre camerounaise n° 2011/012 sur la protection du consommateur étudiée en GI 315 ?',
    modelAnswer:
      'La loi-cadre n° 2011/012 portant protection du consommateur au Cameroun (étudiée dans le cours GI 315) prévoit un délai de rétractation de 14 jours permettant au consommateur de revenir sur son engagement, en complément du droit à une information claire, à la sécurité des produits/services et à la réparation en cas de clause abusive.',
    keyConcepts: [
      { label: 'Loi-cadre n° 2011/012', keywords: ['2011/012', '2011', 'protection du consommateur'] },
      { label: 'Délai de 14 jours', keywords: ['14 jours', 'quatorze jours'] },
      { label: 'Droits associés (information / clauses abusives)', keywords: ['retractation', 'information', 'clause abusive', 'securite'] },
    ],
  },
  {
    id: 'qro-gi315-8',
    subjectCode: 'GI 315',
    ueId: 'ue33',
    prompt:
      'Citez quatre infractions relevant de la cybercriminalité réprimées par la loi n° 2010/012 au Cameroun.',
    modelAnswer:
      'La loi n° 2010/012 réprime notamment : l’accès ou maintien frauduleux dans un système informatique (intrusion/piratage), l’atteinte à l’intégrité des données ou du système (suppression, malware), la fraude/escroquerie informatique et le phishing (hameçonnage), l’usurpation d’identité numérique, ainsi que la contrefaçon ou la diffusion de contenus illicites.',
    keyConcepts: [
      { label: 'Accès/maintien frauduleux', keywords: ['acces frauduleux', 'intrusion', 'piratage', 'maintien'] },
      { label: 'Atteinte données / malware', keywords: ['integrite', 'malware', 'virus', 'suppression', 'sabotage'] },
      { label: 'Phishing / usurpation / fraude', keywords: ['phishing', 'hameconnage', 'usurpation', 'escroquerie', 'fraude'] },
    ],
  },
  {
    id: 'qro-gi315-9',
    subjectCode: 'GI 315',
    ueId: 'ue33',
    prompt:
      'Distinguez le rôle de l’ANTIC et de l’ART dans la régulation des TIC au Cameroun.',
    modelAnswer:
      'L’ANTIC (Agence Nationale des Technologies de l’Information et de la Communication) est chargée notamment de la cybersécurité, de la veille/réponse aux incidents (CIRT), de la certification électronique (PKI) et de la gestion du domaine .cm. L’ART (Agence de Régulation des Télécommunications) régule le secteur des télécommunications et communications électroniques (opérateurs, licences, concurrence, tarifs et interconnexion).',
    keyConcepts: [
      { label: 'ANTIC : cybersécurité, certification, .cm', keywords: ['antic', 'cybersecurite', 'certificat', 'cirt', '.cm'] },
      { label: 'ART : régulation télécoms / opérateurs', keywords: ['art', 'telecommunication', 'operateur', 'licence', 'concurrence'] },
      { label: 'Complémentarité des rôles', keywords: ['regulation', 'securite', 'interconnexion', 'tarif'] },
    ],
  },
  {
    id: 'qro-gi315-10',
    subjectCode: 'GI 315',
    ueId: 'ue33',
    prompt:
      'Quelles obligations juridiques et déontologiques pèsent sur un informaticien salarié ou prestataire vis-à-vis de son employeur et des clients ?',
    modelAnswer:
      'L’informaticien est tenu au respect du secret professionnel et de la confidentialité des données, à une obligation de loyauté (ne pas détourner le code ou les bases de données), au respect des licences logicielles et de la propriété intellectuelle, au devoir de conseil et d’information sur les risques techniques, ainsi qu’au respect des règles de sécurité et de la législation sur les données personnelles.',
    keyConcepts: [
      { label: 'Confidentialité / secret professionnel', keywords: ['confidentialite', 'secret professionnel', 'donnees'] },
      { label: 'Loyauté et respect des licences / PI', keywords: ['loyaute', 'licence', 'propriete intellectuelle', 'detourner'] },
      { label: 'Devoir de conseil et sécurité', keywords: ['devoir de conseil', 'information', 'securite', 'ethique', 'deontologie'] },
    ],
  },

  // ======================== GI 333 — Statistique et Probabilité (10) ========================
  {
    id: 'qro-gi333-1',
    subjectCode: 'GI 333',
    ueId: 'ue33',
    prompt:
      'Distinguez la statistique descriptive de la statistique inférentielle, puis définissez population, individu et échantillon.',
    modelAnswer:
      'La statistique descriptive résume l’information contenue dans les données (représentations graphiques, indicateurs de position, de dispersion et de relation, régression) ; les probabilités y jouent un rôle mineur. La statistique inférentielle prévoit et décide à partir des observations (estimation, intervalles de confiance, tests) et exige un modèle probabiliste ainsi que la maîtrise des risques d’erreur. La population est l’ensemble des objets équivalents étudiés, ses éléments sont les individus ; comme elle est trop vaste pour être observée exhaustivement, on étudie un échantillon, sous-ensemble de n individus choisis au hasard.',
    keyConcepts: [
      { label: 'Descriptive : résumer les données', keywords: ['descriptive', 'resumer', 'indicateurs', 'graphiques'] },
      { label: 'Inférentielle : estimer, décider, modèle probabiliste', keywords: ['inferentielle', 'estimation', 'intervalle', 'prevoir', 'decider', 'modele'] },
      { label: 'Population, individus, échantillon', keywords: ['population', 'individu', 'echantillon'] },
    ],
  },
  {
    id: 'qro-gi333-2',
    subjectCode: 'GI 333',
    ueId: 'ue33',
    prompt:
      'Expliquez comment construire un histogramme pour une variable continue : nombre de classes, largeur, hauteur des rectangles et signification de l’aire.',
    modelAnswer:
      'Les valeurs étant presque toutes distinctes, on regroupe les observations en k classes. Le nombre de classes est donné par la règle de Sturges, k ≈ 1 + log₂(n). On choisit les bornes a_0 et a_k légèrement en dehors du minimum et du maximum, puis la largeur h = (a_k − a_0)/k. L’histogramme est formé de rectangles dont la base est la classe et dont l’aire est égale à la fréquence de la classe : la hauteur du i-ème rectangle vaut donc n_i/(n·h_i).',
    keyConcepts: [
      { label: 'Regroupement en classes (variable continue)', keywords: ['classes', 'regroup', 'continue'] },
      { label: 'Règle de Sturges k ≈ 1 + log2 n', keywords: ['sturges', 'log2', 'logarithme'] },
      { label: 'Hauteur n_i/(n h_i)', keywords: ['hauteur', 'n_i/', 'divise par la largeur', 'divisee par la largeur'] },
      { label: 'Aire = fréquence de la classe', keywords: ['aire', 'frequence'] },
    ],
  },
  {
    id: 'qro-gi333-3',
    subjectCode: 'GI 333',
    ueId: 'ue33',
    prompt:
      'Pourquoi la moyenne et la médiane ne suffisent-elles pas à décrire une série ? Citez les indicateurs de dispersion et interprétez l’écart-type.',
    modelAnswer:
      'Des séries très différentes peuvent avoir la même moyenne et la même médiane : {2, 3, 4}, {0, 2, 3, 4, 6} et {3} valent toutes 3 pour les deux. Il faut donc des indicateurs de dispersion : l’étendue (max − min), l’écart moyen, la variance σ² = (1/n)Σ(x_i − x̄)², l’écart-type σ = √σ² et le coefficient de variation CV = σ/x̄ (dispersion relative, sans dimension). Plus l’écart-type est faible, plus les valeurs sont regroupées autour de la moyenne et plus la série est homogène.',
    keyConcepts: [
      { label: 'Même moyenne/médiane, séries différentes', keywords: ['meme moyenne', 'memes', 'ne suffisent', 'ne distinguent', 'meme mediane'] },
      { label: 'Étendue, écart moyen, variance, écart-type', keywords: ['etendue', 'variance', 'ecart-type', 'ecart type', 'ecart moyen'] },
      { label: 'Coefficient de variation σ/x̄', keywords: ['coefficient de variation', 'dispersion relative', 'sans dimension'] },
      { label: 'Écart-type faible = valeurs groupées', keywords: ['homogene', 'regroupe', 'autour de la moyenne', 'faible'] },
    ],
  },
  {
    id: 'qro-gi333-4',
    subjectCode: 'GI 333',
    ueId: 'ue33',
    prompt:
      'Définissez la droite de régression linéaire de y en x : critère, formules des coefficients et lecture du coefficient de corrélation. Pourquoi corrélation ne signifie-t-elle pas causalité ?',
    modelAnswer:
      'La droite de régression ŷ = β₁x + β₀ est celle qui minimise l’erreur quadratique moyenne (1/n)Σ(y_i − ŷ_i)² (moindres carrés), avec β₁ = cov(x, y)/σ_x² et β₀ = ȳ − β₁x̄. Le coefficient de corrélation r = cov(x, y)/(σ_x σ_y) mesure la qualité de l’ajustement linéaire : proche de 1 en valeur absolue, le modèle est satisfaisant. Une corrélation n’implique pas une causalité : Y peut causer X, X et Y peuvent avoir une cause commune Z, ou le lien peut être accidentel.',
    keyConcepts: [
      { label: 'Moindres carrés (erreur quadratique moyenne)', keywords: ['moindres carres', 'quadratique', 'minimise'] },
      { label: 'β₁ = cov/σx² et β₀ = ȳ − β₁x̄', keywords: ['covariance', 'cov(x, y)', 'pente', 'beta', 'variance de x'] },
      { label: 'Coefficient de corrélation r proche de 1', keywords: ['coefficient de correlation', 'proche de 1', 'lineaire'] },
      { label: 'Corrélation ≠ causalité (cause commune, lien accidentel)', keywords: ['causalite', 'cause commune', 'accidentel', 'cause'] },
    ],
  },
  {
    id: 'qro-gi333-5',
    subjectCode: 'GI 333',
    ueId: 'ue33',
    prompt:
      'Énoncez le théorème de Bayes, expliquez ses termes (a priori, vraisemblance, a posteriori) et citez les erreurs de raisonnement à éviter avec un test de dépistage.',
    modelAnswer:
      'Le théorème de Bayes s’écrit P(A|B) = P(B|A)·P(A)/P(B), avec P(B) = P(B|A)P(A) + P(B|Ā)P(Ā) (probabilités totales). P(A) est la probabilité a priori, P(B|A) la vraisemblance des observations et P(A|B) la probabilité a posteriori : la formule révise un degré de confiance à la lumière des observations. Il faut éviter de confondre P(A|B) et P(B|A), de négliger le taux de base (la prévalence), et d’oublier les faux positifs et faux négatifs. Exemple : maladie à 0,1 %, test positif à 90 % chez les malades et négatif à 97 % chez les sains : un patient positif n’est malade qu’avec une probabilité d’environ 2,9 %.',
    keyConcepts: [
      { label: 'Formule P(A|B) = P(B|A)P(A)/P(B)', keywords: ['p(b|a)', 'probabilites totales', 'p(a|b)', 'formule de bayes'] },
      { label: 'A priori, vraisemblance, a posteriori', keywords: ['a priori', 'vraisemblance', 'a posteriori'] },
      { label: 'Ne pas confondre P(A|B) et P(B|A)', keywords: ['confondre', 'confusion', 'inverser'] },
      { label: 'Taux de base et faux positifs', keywords: ['taux de base', 'prevalence', 'faux positif', 'faux negatif'] },
    ],
  },
  {
    id: 'qro-gi333-6',
    subjectCode: 'GI 333',
    ueId: 'ue33',
    prompt:
      'Définissez une probabilité conditionnelle et l’indépendance de deux événements. Donnez un exemple d’événements indépendants et un exemple d’événements non indépendants.',
    modelAnswer:
      'La probabilité conditionnelle de A sachant B est P(A|B) = P(A ∩ B)/P(B), avec P(A ∩ B) = P(A|B)P(B) = P(B|A)P(A). A est indépendant de B si P(A|B) = P(A), ce qui équivaut à P(A ∩ B) = P(A)P(B) : connaître B ne change pas les chances de A. Exemple d’indépendance : deux lancers de dé, A = premier lancer pair, B = second lancer pair, P(A ∩ B) = 1/4 = (1/2)(1/2). Contre-exemple : deux lancers de pièce, A = deux piles et B = au moins un pile : P(A ∩ B) = 1/4 alors que P(A)P(B) = 3/16.',
    keyConcepts: [
      { label: 'P(A|B) = P(A∩B)/P(B)', keywords: ['conditionnelle', 'sachant', 'p(a|b)', 'divise par p(b)'] },
      { label: 'Indépendance : P(A∩B) = P(A)P(B)', keywords: ['independan', 'p(a)p(b)', 'produit', 'ne change pas'] },
      { label: 'Exemple concret (dés ou pièces)', keywords: ['piece', 'pile', 'pair', 'lancer'] },
    ],
  },
  {
    id: 'qro-gi333-7',
    subjectCode: 'GI 333',
    ueId: 'ue33',
    prompt:
      'Distinguez variable aléatoire discrète et continue. Précisez pour chacune ce qui caractérise sa loi, comment on calcule P(a ≤ X ≤ b), l’espérance et la variance.',
    modelAnswer:
      'Une variable aléatoire est une fonction X : Ω → ℝ. Discrète, elle prend des valeurs isolées : sa loi est la suite des P(X = x_k), la fonction de répartition F(x) = P(X ≤ x) est en escalier, et l’espérance vaut E(X) = Σ x_i P(X = x_i). Continue, elle prend ses valeurs dans un intervalle : sa loi est donnée par une densité f ≥ 0 d’aire totale 1, P(a ≤ X ≤ b) = F(b) − F(a) est l’aire sous la courbe entre a et b, et l’espérance vaut E(X) = ∫ x f(x) dx. Dans les deux cas, la variance est V(X) = E(X²) − E(X)².',
    keyConcepts: [
      { label: 'Discrète : valeurs isolées, loi P(X = k)', keywords: ['discrete', 'p(x=k)', 'p(x = k)', 'isolee', 'denombrable'] },
      { label: 'Continue : densité et aire', keywords: ['densite', 'aire', 'integrale', 'continue'] },
      { label: 'Fonction de répartition F(b) − F(a)', keywords: ['repartition', 'f(b)', 'f(a)'] },
      { label: 'Espérance et variance E(X²) − E(X)²', keywords: ['esperance', 'variance', 'moins le carre', 'carre de l esperance'] },
    ],
  },
  {
    id: 'qro-gi333-8',
    subjectCode: 'GI 333',
    ueId: 'ue33',
    prompt:
      'Pour chacune des lois suivantes, indiquez la situation qu’elle modélise et ses paramètres : Bernoulli, binomiale, géométrique, exponentielle, normale.',
    modelAnswer:
      'La loi de Bernoulli B(p) décrit une épreuve à deux issues (succès avec probabilité p, échec avec 1 − p). La loi binomiale B(n, p) compte les succès sur n épreuves de Bernoulli indépendantes : espérance np, variance np(1 − p). La loi géométrique G(p) donne le rang du premier succès (temps d’attente), d’espérance 1/p. La loi exponentielle E(λ), de densité λe^(−λx) sur x ≥ 0, modélise une durée de vie ou un temps entre deux événements, d’espérance 1/λ. La loi normale N(μ, σ²) modélise des phénomènes issus de nombreux événements aléatoires ; μ est un paramètre de position et σ un paramètre de dispersion.',
    keyConcepts: [
      { label: 'Bernoulli : une épreuve, succès/échec', keywords: ['bernoulli', 'succes', 'echec', 'deux issues'] },
      { label: 'Binomiale : n épreuves, np et np(1−p)', keywords: ['binomiale', 'n epreuves', 'independantes'] },
      { label: 'Géométrique : rang du premier succès', keywords: ['geometrique', 'premier succes', 'temps d attente', 'rang'] },
      { label: 'Exponentielle : durée de vie', keywords: ['exponentielle', 'duree de vie', 'lambda'] },
      { label: 'Normale : paramètres μ et σ', keywords: ['normale', 'gaussienne', 'position', 'dispersion', 'ecart-type', 'ecart type'] },
    ],
  },
  {
    id: 'qro-gi333-9',
    subjectCode: 'GI 333',
    ueId: 'ue33',
    prompt:
      'Énoncez la loi faible des grands nombres et le théorème central limite, puis expliquez leur utilité en statistique.',
    modelAnswer:
      'Loi faible des grands nombres : pour des variables non corrélées de même espérance E(X) et de même variance finie, la moyenne empirique converge en probabilité vers E(X), c’est-à-dire P(|X̄_n − E(X)| ≥ ε) tend vers 0 pour tout ε > 0 ; elle se démontre par l’inégalité de Bienaymé-Tchebychev et justifie l’approche fréquentiste. Théorème central limite : Z_n = √n(X̄_n − E(X))/σ converge en loi vers N(0, 1), donc pour n grand X̄_n est approximativement N(μ, σ²/n), quelle que soit la loi de la population. Ces deux résultats fondent l’estimation d’une moyenne et la construction des intervalles de confiance.',
    keyConcepts: [
      { label: 'LGN : la moyenne converge vers E(X)', keywords: ['grands nombres', 'converge', 'en probabilite', 'tend vers'] },
      { label: 'Inégalité de Bienaymé-Tchebychev / Markov', keywords: ['tchebychev', 'bienayme', 'markov'] },
      { label: 'TCL : loi normale centrée réduite', keywords: ['central limite', 'tcl', 'centree reduite', 'normale', 'gaussienne'] },
      { label: 'Moyenne ≈ N(μ, σ²/n) pour n grand', keywords: ['n grand', 'grand echantillon', 'quelle que soit', 'approximativement', 'sigma2/n'] },
    ],
  },
  {
    id: 'qro-gi333-10',
    subjectCode: 'GI 333',
    ueId: 'ue33',
    prompt:
      'Comment construit-on un intervalle de confiance de niveau 1 − α pour la moyenne d’une population ? Précisez les cas (taille de l’échantillon, population gaussienne, écart-type connu ou non) et l’interprétation du niveau de confiance.',
    modelAnswer:
      'On estime μ par x̄. Grand échantillon (n > 30) : x̄ ± q(1 − α/2)·σ/√n si σ est connu, sinon on remplace σ par l’écart-type S de l’échantillon ; q est le quantile de la loi normale standard (1,96 pour 95 %). Petit échantillon gaussien : si σ est connu, même formule ; si σ est inconnu, on utilise l’écart-type corrigé S_c et la loi de Student à n − 1 degrés de liberté : x̄ ± t(n − 1 ; 1 − α/2)·S_c/√n. Le niveau 1 − α signifie qu’il y a une probabilité 1 − α que l’intervalle contienne la vraie moyenne : sur de nombreux échantillons, une proportion α des intervalles ne la contient pas.',
    keyConcepts: [
      { label: 'Estimateur x̄ ± marge', keywords: ['moyenne empirique', 'x barre', 'moyenne de l echantillon', 'on estime', 'estimateur', 'marge'] },
      { label: 'Grand échantillon : quantile gaussien q(1−α/2)', keywords: ['grand echantillon', 'n > 30', 'n>30', '1,96', '1.96', 'quantile', 'normale standard'] },
      { label: 'Petit échantillon gaussien σ inconnu : Student n−1', keywords: ['student', 'n-1', 'n - 1', 'degres de liberte'] },
      { label: 'Interprétation du niveau de confiance 1 − α', keywords: ['probabilite 1', 'niveau de confiance', 'contient', 'contienne'] },
    ],
  },

  // ======================== GI 332 — Comptabilité et méthodes de gestion (10) ========================
  {
    id: 'qro-gi332-1',
    subjectCode: 'GI 332',
    ueId: 'ue33',
    prompt:
      'Définissez la comptabilité financière selon l’article 1 de l’AUDCIF et précisez ses deux utilités principales.',
    modelAnswer:
      'La comptabilité est un système d’organisation de l’information financière permettant de saisir, classer et enregistrer les données de base chiffrées, puis de fournir après traitement approprié un ensemble d’informations conforme aux besoins des utilisateurs intéressés. Ses deux utilités principales sont l’aide à la décision d’investissement (allocation des ressources) et la reddition des comptes des activités commerciales (rôle contractuel et contrôle a posteriori).',
    keyConcepts: [
      { label: 'Saisir, classer et enregistrer les données', keywords: ['saisir', 'classer', 'enregistrer', 'chiffrees'] },
      { label: 'Aide à la décision d’investissement', keywords: ['decision', 'investissement', 'allocation'] },
      { label: 'Reddition des comptes / contrôle', keywords: ['reddition', 'controle', 'contractuel', 'utilisateurs'] },
    ],
  },
  {
    id: 'qro-gi332-2',
    subjectCode: 'GI 332',
    ueId: 'ue33',
    prompt:
      'Citez les dates clés de l’AUDCIF révisé (2017) et ce que comprend le SYSCOHADA révisé.',
    modelAnswer:
      'L’Acte uniforme initial date du 24 mars 2000 (en vigueur en 2001/2002). Il a été révisé le 26 janvier 2017 à Brazzaville et publié au JO le 15 février 2017, pour entrer en vigueur le 1er janvier 2018 (comptes personnels/sociaux) et le 1er janvier 2019 (comptes consolidés, combinés et IFRS). Le SYSCOHADA révisé comprend le Plan Comptable Général OHADA (PCGO), le dispositif des comptes consolidés et combinés, et ses guides d’application.',
    keyConcepts: [
      { label: 'Révision à Brazzaville en janvier 2017', keywords: ['2017', 'brazzaville', '26 janvier', '15 fevrier'] },
      { label: 'Entrée en vigueur 2018 / 2019', keywords: ['2018', '2019', 'comptes personnels', 'consolides'] },
      { label: 'PCGO et guides d’application', keywords: ['pcgo', 'plan comptable', 'syscohada', 'guide'] },
    ],
  },
  {
    id: 'qro-gi332-3',
    subjectCode: 'GI 332',
    ueId: 'ue33',
    prompt:
      'Distinguez les postulats comptables des conventions comptables dans le SYSCOHADA révisé en donnant des exemples de chaque catégorie.',
    modelAnswer:
      'Les postulats définissent le champ du modèle comptable (principes acceptés sans démonstration) : entité, comptabilité d’engagement, spécialisation des exercices, permanence des méthodes et prééminence de la réalité économique sur l’apparence juridique. Les conventions guident l’évaluation et la présentation des états financiers : coût historique, prudence, régularité et transparence, correspondance bilan clôture–bilan ouverture et importance significative.',
    keyConcepts: [
      { label: 'Postulats : champ du modèle comptable', keywords: ['entite', 'engagement', 'specialisation', 'permanence', 'realite economique'] },
      { label: 'Conventions : évaluation et présentation', keywords: ['cout historique', 'prudence', 'regularite', 'transparence', 'importance significative'] },
      { label: 'Distinction de rôle entre postulats et conventions', keywords: ['postulat', 'convention', 'evaluation', 'presentation', 'champ'] },
    ],
  },
  {
    id: 'qro-gi332-4',
    subjectCode: 'GI 332',
    ueId: 'ue33',
    prompt:
      'Qu’est-ce qu’un flux économique ? Classez les trois types de flux selon leur nature et reliez origine/destination aux notions de ressource et d’emploi.',
    modelAnswer:
      'Un flux économique est tout mouvement de biens, de services ou de monnaie entre l’entité et les tiers ou à l’intérieur de l’entité. On distingue les flux réels (biens/marchandises), les flux de services (prestations) et les flux financiers (contrepartie monétaire). Dans le schéma Origine → Destination, l’origine correspond à la ressource (moyen de financement) et la destination à l’emploi (utilisation), avec toujours Ressource = Emploi.',
    keyConcepts: [
      { label: 'Flux réels, de services et financiers', keywords: ['reels', 'services', 'financiers'] },
      { label: 'Origine = ressource', keywords: ['origine', 'ressource', 'financement'] },
      { label: 'Destination = emploi (équilibre)', keywords: ['destination', 'emploi', 'utilisation', 'egale'] },
    ],
  },
  {
    id: 'qro-gi332-5',
    subjectCode: 'GI 332',
    ueId: 'ue33',
    prompt:
      'Définissez le bilan comptable, ses deux grandes masses et son égalité fondamentale.',
    modelAnswer:
      'Le bilan est un tableau représentatif de la situation patrimoniale de l’entité à un moment donné. Il comprend à gauche l’actif (biens et créances, qui représentent l’emploi des ressources) et à droite le passif (capitaux propres et dettes, qui représentent l’origine des fonds ou ressources). Ils expriment deux aspects d’une même réalité économique : Total Actif = Total Passif.',
    keyConcepts: [
      { label: 'Situation patrimoniale à une date donnée', keywords: ['patrimoniale', 'patrimoine', 'moment donne', 'tableau'] },
      { label: 'Actif = biens et créances (emplois)', keywords: ['actif', 'biens', 'creances', 'emplois', 'gauche'] },
      { label: 'Passif = ressources / Total Actif = Total Passif', keywords: ['passif', 'ressources', 'droite', 'total actif', 'total passif'] },
    ],
  },
  {
    id: 'qro-gi332-6',
    subjectCode: 'GI 332',
    ueId: 'ue33',
    prompt:
      'Donnez les formules du résultat de l’exercice et de la situation nette (deux façons de la calculer).',
    modelAnswer:
      'Le résultat de fin d’exercice vaut : Résultat = Total Biens − (Capital + Dettes). La situation nette (patrimoine net évalué) se calcule de deux façons équivalentes : Situation nette = Biens − Dettes (hors capital), ou Situation nette = Capital + Résultat (bénéfice) / Capital − Résultat (perte).',
    keyConcepts: [
      { label: 'Résultat = Biens − (Capital + Dettes)', keywords: ['resultat', 'biens', 'capital', 'dettes'] },
      { label: 'Situation nette = Biens − Dettes', keywords: ['situation nette', 'biens', 'dettes', 'hors capital'] },
      { label: 'Situation nette = Capital ± Résultat', keywords: ['capital', 'benefice', 'perte', 'plus ou moins'] },
    ],
  },
  {
    id: 'qro-gi332-7',
    subjectCode: 'GI 332',
    ueId: 'ue33',
    prompt:
      'Comment détermine-t-on le montant à payer lors de l’acquisition d’un fonds de commerce et quels comptes utilise-t-on pour la partie à crédit ?',
    modelAnswer:
      'La valeur nette du fonds de commerce (montant dû au cédant) est égale à la différence entre le total des éléments d’actif repris (biens et créances) et le total des dettes reprises. La partie réglée au comptant est un paiement non récurrent. La partie à crédit est enregistrée au compte 1682 si elle est matérialisée par des billets de fonds, ou au compte 484 si elle n’est pas matérialisée par des billets de fonds.',
    keyConcepts: [
      { label: 'Actif repris − passif/dettes repris', keywords: ['difference', 'actif', 'passif', 'dettes', 'reprises', 'fonds de commerce'] },
      { label: 'Compte 1682 avec billets de fonds', keywords: ['1682', 'billets de fonds', 'billet'] },
      { label: 'Compte 484 sans billets de fonds', keywords: ['484', 'sans', 'non materialisee'] },
    ],
  },
  {
    id: 'qro-gi332-8',
    subjectCode: 'GI 332',
    ueId: 'ue33',
    prompt:
      'Expliquez les règles de fonctionnement des comptes d’actif et des comptes du passif ainsi que le principe de la partie double.',
    modelAnswer:
      'Par convention, la partie gauche d’un compte est le Débit et la partie droite le Crédit. Les comptes d’actif augmentent au débit (emplois) et diminuent au crédit (ressources). Les comptes du passif augmentent au crédit et diminuent au débit. En vertu du principe de la partie double, chaque opération mouvemente au moins deux comptes de façon équilibrée : Somme des comptes débités = Somme des comptes crédités (Total Débits = Total Crédits).',
    keyConcepts: [
      { label: 'Actif : + au débit, − au crédit', keywords: ['actif', 'debit', 'augmentent', 'diminuent'] },
      { label: 'Passif : + au crédit, − au débit', keywords: ['passif', 'credit', 'ressources'] },
      { label: 'Partie double : Total Débits = Total Crédits', keywords: ['partie double', 'total debits', 'total credits', 'somme', 'egal'] },
    ],
  },
  {
    id: 'qro-gi332-9',
    subjectCode: 'GI 332',
    ueId: 'ue33',
    prompt:
      'Comment calcule-t-on le solde d’un compte et où le place-t-on à l’ouverture puis à la clôture de la période ?',
    modelAnswer:
      'Le solde est la différence entre le total le plus fort et le total le plus faible (Total Débit − Total Crédit). Il est débiteur si Total Débit > Total Crédit, créditeur si Total Crédit > Total Débit et nul en cas d’égalité. À l’ouverture (solde initial), le solde se place de son côté naturel (débiteur au débit, créditeur au crédit). À la clôture, il s’inscrit du côté le plus faible pour équilibrer le compte (solde débiteur au crédit, créditeur au débit).',
    keyConcepts: [
      { label: 'Différence total fort − total faible', keywords: ['difference', 'total fort', 'total faible', 'total debit', 'total credit'] },
      { label: 'Débiteur / créditeur / nul', keywords: ['debiteur', 'crediteur', 'nul'] },
      { label: 'Placement à l’ouverture vs à la clôture', keywords: ['ouverture', 'cloture', 'plus faible', 'initial'] },
    ],
  },
  {
    id: 'qro-gi332-10',
    subjectCode: 'GI 332',
    ueId: 'ue33',
    prompt:
      'Énumérez les quatre livres comptables obligatoires selon l’article 19 de l’AUDCIF révisé (2017) et précisez le rôle du journal, du grand livre et de la balance.',
    modelAnswer:
      'Les quatre livres obligatoires sont le livre journal, le grand livre, la balance générale et le livre d’inventaire. Le livre journal enregistre chronologiquement chaque opération (sans blanc ni surcharge) pour garantir la légalité et la partie double. Le grand livre regroupe l’ensemble des comptes ouverts par report du journal. La balance récapitule tous les comptes, leurs mouvements et leurs soldes (à 4 ou 6 colonnes) afin de vérifier l’exactitude des reports et donner la situation générale de l’entité.',
    keyConcepts: [
      { label: 'Quatre livres : journal, grand livre, balance, inventaire', keywords: ['journal', 'grand livre', 'balance', 'inventaire'] },
      { label: 'Journal : chronologique, sans blanc ni surcharge', keywords: ['chronologique', 'sans blanc', 'surcharge', 'legale'] },
      { label: 'Grand livre (report) et balance (contrôle / soldes)', keywords: ['report', 'comptes ouverts', 'mouvements', 'soldes', 'verifier'] },
    ],
  },
];
