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
];
