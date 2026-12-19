import type { QuizQuestion } from '../types/revision';

export const QCM_UE3: QuizQuestion[] = [
  // ================= GI 312 — Outils Collaboratifs & Présentation (13 questions) =================
  {
    id: 'qcm-gi312-1',
    subjectCode: 'GI 312',
    ueId: 'ue33',
    session: 'LES DEUX',
    prompt: 'Quel membre prend en charge les comptes rendus formels et la conservation des traces écrites ?',
    options: [
      "Le coordinateur organise le travail et son suivi.",
      "Le leader fixe la direction et mobilise l’équipe.",
      "Le scribe documente les échanges et trace les décisions.",
      "L’expert apporte ses compétences techniques au projet."
    ],
    correctIndex: 2,
    explanation: 'Le cours identifie quatre rôles clés : leader (direction, mobilisation), coordinateur (organisation, suivi), expert (compétences techniques) et scribe (documentation, traçabilité).',
  },
  {
    id: 'qcm-gi312-2',
    subjectCode: 'GI 312',
    ueId: 'ue33',
    session: 'LES DEUX',
    prompt: 'Quelle interprétation convient lorsque des désaccords apparaissent au cours de l’évolution d’un collectif ?',
    options: [
      "Une étape habituelle où le groupe clarifie ses règles de travail.",
      "Un signe que l’équipe doit nécessairement arrêter le projet.",
      "La phase où l’équipe a déjà atteint sa pleine performance.",
      "Une période réservée aux projets menés individuellement."
    ],
    correctIndex: 0,
    explanation: 'Les quatre phases sont : formation, tensions/confrontation, normalisation et performance (puis éventuellement dissolution). La phase de tensions est normale et constructive si elle est accompagnée.',
  },
  {
    id: 'qcm-gi312-3',
    subjectCode: 'GI 312',
    ueId: 'ue33',
    session: 'SN',
    prompt: 'Quelle orientation décrit les messages envoyés depuis les salariés vers leur encadrement ?',
    options: [
      "La communication descendante transmet les consignes aux équipes.",
      "La communication horizontale relie des collègues ou services pairs.",
      "La communication transversale relie plusieurs niveaux et services.",
      "La communication ascendante transmet les retours du terrain aux responsables."
    ],
    correctIndex: 3,
    explanation: 'La communication descendante va de la hiérarchie vers les équipes (consignes, objectifs), l’ascendante remonte du terrain vers les responsables, et l’horizontale relie des pairs ou services.',
  },
  {
    id: 'qcm-gi312-4',
    subjectCode: 'GI 312',
    ueId: 'ue33',
    session: 'LES DEUX',
    prompt: 'Quelle attitude définit correctement la reformulation en communication professionnelle ?',
    options: [
      "Redire exactement les mêmes mots sans vérifier le sens compris.",
      "Restituer le sens avec ses propres mots, sans jugement, puis vérifier.",
      "Donner son avis avant d’avoir clarifié le propos de l’interlocuteur.",
      "Résumer le message en y ajoutant une interprétation personnelle."
    ],
    correctIndex: 1,
    explanation: 'La reformulation restitue fidèlement le sens des propos sans déformation ni jugement afin de prévenir les malentendus et sécuriser les décisions.',
  },
  {
    id: 'qcm-gi312-5',
    subjectCode: 'GI 312',
    ueId: 'ue33',
    session: 'LES DEUX',
    prompt: 'Sur quoi doit s’appuyer un feedback professionnel constructif selon le cours GI 312 ?',
    options: [
      "Des appréciations générales sur le caractère de la personne.",
      "Des impressions rapportées par des collègues non identifiés.",
      "Des faits observables, leurs effets et des pistes d’amélioration.",
      "Des critiques publiques destinées à corriger rapidement le comportement."
    ],
    correctIndex: 2,
    explanation: 'Un feedback utile décrit des faits précis et observables (ex. débit trop rapide sur l’introduction) plutôt que de qualifier la personnalité de l’orateur.',
  },
  {
    id: 'qcm-gi312-6',
    subjectCode: 'GI 312',
    ueId: 'ue33',
    session: 'LES DEUX',
    prompt: 'Dans la méthode DESC utilisée pour gérer un conflit de manière assertive, que signifie l’acronyme ?',
    options: [
      "Décrire, Exprimer, Spécifier, Conclure.",
      "Décider, Évaluer, Sanctionner, Clôturer.",
      "Distinguer, Expliquer, Séparer, Comparer.",
      "Diagnostiquer, Écouter, Soutenir, Céder."
    ],
    correctIndex: 0,
    explanation: 'DESC suit 4 étapes : Décrire objectivement les faits, Exprimer les conséquences/ressenti, Spécifier le changement attendu et Conclure sur les bénéfices communs.',
  },
  {
    id: 'qcm-gi312-7',
    subjectCode: 'GI 312',
    ueId: 'ue33',
    session: 'SN',
    prompt: 'Qu’est-ce qui distingue ces modes de résolution d’un différend ?',
    options: [
      "La médiation impose un verdict ; l’arbitrage facilite un échange.",
      "Les deux démarches suspendent la discussion jusqu’à l’accord spontané.",
      "La médiation et l’arbitrage imposent toujours un compromis identique.",
      "La médiation facilite le dialogue ; l’arbitrage conduit à une décision du tiers."
    ],
    correctIndex: 3,
    explanation: 'La discussion directe, la négociation, la médiation (tiers facilitateur) et l’arbitrage (tiers décideur) répondent à des niveaux différents de blocage.',
  },
  {
    id: 'qcm-gi312-8',
    subjectCode: 'GI 312',
    ueId: 'ue33',
    session: 'LES DEUX',
    prompt: 'Quel procédé rend les fichiers de travail simples à distinguer ?',
    options: [
      "Créer un nom distinct à chaque envoi sans conserver les versions précédentes.",
      "Nommer le document avec une date ou version et un statut convenus.",
      "Remplacer la copie partagée à chaque modification sans garder d’historique.",
      "Confier à chaque membre une convention de nommage indépendante."
    ],
    correctIndex: 1,
    explanation: 'Une convention de nommage claire couplée à l’historique de version évite les doublons, les confusions de version et préserve la traçabilité.',
  },
  {
    id: 'qcm-gi312-9',
    subjectCode: 'GI 312',
    ueId: 'ue33',
    session: 'LES DEUX',
    prompt: 'Quel élément facilite le contrôle des tâches décidées après une séance de travail ?',
    options: [
      "Un relevé détaillé des échanges, y compris les digressions informelles.",
      "Les thèmes proposés pour la prochaine réunion et leur ordre de passage.",
      "Chaque action, son responsable, son échéance et son état d’avancement.",
      "La liste des participants et le rappel de toutes les réunions antérieures."
    ],
    correctIndex: 2,
    explanation: 'Le compte rendu doit rester fidèle et synthétique en associant systématiquement chaque action décidée à un responsable et une échéance précise.',
  },
  {
    id: 'qcm-gi312-10',
    subjectCode: 'GI 312',
    ueId: 'ue33',
    session: 'RAT',
    prompt: 'Dans la conception de slides professionnelles, que signifie le principe « Less is More » ?',
    options: [
      "Garder les éléments essentiels et laisser la présentation orale développer.",
      "Supprimer les repères visuels afin de ne conserver que des pages blanches.",
      "Afficher le texte intégral du discours pour éviter toute explication orale.",
      "Multiplier les polices et les couleurs pour distinguer chaque information."
    ],
    correctIndex: 0,
    explanation: '« Less is More » cherche le meilleur équilibre entre densité d’information et lisibilité : une slide soutient le discours, elle ne remplace pas un rapport écrit.',
  },
  {
    id: 'qcm-gi312-11',
    subjectCode: 'GI 312',
    ueId: 'ue33',
    session: 'LES DEUX',
    prompt: 'Quelle progression narrative recommande le cours pour structurer un récit technique (storytelling professionnel) ?',
    options: [
      "Contexte historique → détails techniques → salutations finales.",
      "Bénéfices → parcours du projet → problème rencontré.",
      "Caractéristiques → biographies → conclusions sans lien entre elles.",
      "Problème → solution proposée → bénéfices concrets."
    ],
    correctIndex: 3,
    explanation: 'Un récit technique efficace donne d’abord du sens au problème et à ses conséquences, présente ensuite la solution adaptée puis démontre les bénéfices concrets.',
  },
  {
    id: 'qcm-gi312-12',
    subjectCode: 'GI 312',
    ueId: 'ue33',
    session: 'SN',
    prompt: 'Comment organiser une intervention orale lorsqu’un auditoire demande une précision ?',
    options: [
      "Illustration → réponse directe → conclusion → justification.",
      "Réponse directe → justification → exemple → conclusion.",
      "Contexte détaillé → réponse différée → nouvelle question au jury.",
      "Conclusion → lecture des diapositives → justification sans réponse."
    ],
    correctIndex: 1,
    explanation: 'La logique « réponse, justification, illustration, conclusion » reste concise, pertinente et rassure le jury ; en cas d’information manquante, il faut le reconnaître honnêtement.',
  },
  {
    id: 'qcm-gi312-13',
    subjectCode: 'GI 312',
    ueId: 'ue33',
    session: 'LES DEUX',
    prompt: 'Quel effet produit un temps d’arrêt volontaire dans un discours ?',
    options: [
      "Un silence remplace les transitions et évite de structurer le propos.",
      "Une pause signale toujours que l’orateur a oublié la suite de son texte.",
      "Une pause aide à respirer, à laisser réfléchir et à souligner une idée.",
      "Un silence prolongé sert à sanctionner les personnes qui ne répondent pas."
    ],
    correctIndex: 2,
    explanation: 'Une pause placée avant un résultat clé ou après une question transmet assurance et contrôle tout en aidant l’auditoire à suivre le raisonnement.',
  },

  // ================= GI-GRT 312 — Entrepreneuriat & Environnement (13 questions) =================
  {
    id: 'qcm-gigrt312-1',
    subjectCode: 'GI-GRT 312',
    ueId: 'ue33',
    session: 'LES DEUX',
    prompt: 'Quelle distinction fondamentale établit le cours entre un « besoin » et un « problème » ?',
    options: [
      "Le besoin est ce que l’utilisateur cherche ; le problème freine sa satisfaction.",
      "Le besoin décrit une difficulté ; le problème désigne le résultat attendu.",
      "Le besoin et le problème sont deux mots pour une même notion.",
      "Le besoin apparaît après la création ; le problème concerne seulement la vente."
    ],
    correctIndex: 0,
    explanation: 'Partir du besoin et du problème réel (plutôt que de sa solution préférée) permet d’identifier une véritable opportunité entrepreneuriale créatrice de valeur.',
  },
  {
    id: 'qcm-gigrt312-2',
    subjectCode: 'GI-GRT 312',
    ueId: 'ue33',
    session: 'LES DEUX',
    prompt: 'À quoi sert la méthode des « 5 Pourquoi » présentée dans l’identification des besoins non satisfaits ?',
    options: [
      "À estimer les ventes en partant du chiffre d’affaires visé.",
      "À rédiger les statuts juridiques avant le lancement d’une activité.",
      "À répartir les tâches d’une équipe selon les compétences disponibles.",
      "À dépasser le symptôme apparent pour rechercher la cause profonde."
    ],
    correctIndex: 3,
    explanation: 'Poser successivement « Pourquoi ? » permet de distinguer un symptôme (ex. retards répétés) de sa cause réelle (ex. offre de transport inadaptée aux horaires).',
  },
  {
    id: 'qcm-gigrt312-3',
    subjectCode: 'GI-GRT 312',
    ueId: 'ue33',
    session: 'SN',
    prompt: 'Quel procédé créatif transforme un produit en lui appliquant sept opérations de génération d’idées ?',
    options: [
      "PESTEL, qui classe les facteurs du macro-environnement.",
      "SCAMPER, qui explore des pistes de transformation d’une solution.",
      "SWOT, qui distingue forces, faiblesses, opportunités et menaces.",
      "DESC, qui structure une communication assertive en situation de conflit."
    ],
    correctIndex: 1,
    explanation: 'SCAMPER stimule la génération d’idées à partir d’un produit ou service existant en explorant 7 pistes de transformation.',
  },
  {
    id: 'qcm-gigrt312-4',
    subjectCode: 'GI-GRT 312',
    ueId: 'ue33',
    session: 'LES DEUX',
    prompt: 'Quels trois critères d’équilibre définissent une idée entrepreneuriale solide ?',
    options: [
      "Originalité, croissance rapide et absence de concurrence.",
      "Rentabilité immédiate, faible coût et risque nul.",
      "Désirabilité, faisabilité et viabilité économique.",
      "Notoriété, ancienneté et maîtrise complète du marché."
    ],
    correctIndex: 2,
    explanation: 'Une opportunité viable équilibre désirabilité (les utilisateurs la veulent), faisabilité (technique, financière, organisationnelle) et viabilité économique.',
  },
  {
    id: 'qcm-gigrt312-5',
    subjectCode: 'GI-GRT 312',
    ueId: 'ue33',
    session: 'LES DEUX',
    prompt: 'Quel cadre juridique se prête le mieux à une organisation interne sur mesure ?',
    options: [
      "La SAS, dont les statuts peuvent organiser la gouvernance avec souplesse.",
      "La SA, forme encadrée souvent adaptée aux capitaux et projets importants.",
      "La SARL, forme courante dont le fonctionnement est davantage encadré.",
      "L’entreprise individuelle, exercée par une personne sans société distincte."
    ],
    correctIndex: 0,
    explanation: 'Le cours présente : Entreprise individuelle (personne physique), SARL (PME / structure sociétaire classique), SA (grands projets, forts capitaux) et SAS (organisation statutaire flexible).',
  },
  {
    id: 'qcm-gigrt312-6',
    subjectCode: 'GI-GRT 312',
    ueId: 'ue33',
    session: 'LES DEUX',
    prompt: 'Quelle différence sépare le micro-environnement du macro-environnement d’une entreprise ?',
    options: [
      "Le micro décrit les tendances mondiales ; le macro décrit les acteurs proches.",
      "Le micro concerne le fonctionnement interne ; le macro, les clients directs.",
      "Le micro s’analyse par PESTEL ; le macro, par les seuls concurrents.",
      "Le micro regroupe les acteurs proches ; le macro, les grandes forces externes."
    ],
    correctIndex: 3,
    explanation: 'L’environnement externe comporte deux niveaux : micro-environnement (acteurs proches) et macro-environnement (grandes forces PESTEL).',
  },
  {
    id: 'qcm-gigrt312-7',
    subjectCode: 'GI-GRT 312',
    ueId: 'ue33',
    session: 'SN',
    prompt: 'Quelle répartition associe chaque catégorie à son origine ?',
    options: [
      "Forces et menaces internes ; faiblesses et opportunités externes.",
      "Forces et faiblesses internes ; opportunités et menaces externes.",
      "Opportunités et faiblesses internes ; forces et menaces externes.",
      "Les quatre dimensions décrivent uniquement les facteurs internes."
    ],
    correctIndex: 1,
    explanation: 'SWOT croise le diagnostic interne (Forces / Faiblesses maîtrisables par l’entreprise) avec le diagnostic externe (Opportunités / Menaces de l’environnement).',
  },
  {
    id: 'qcm-gigrt312-8',
    subjectCode: 'GI-GRT 312',
    ueId: 'ue33',
    session: 'LES DEUX',
    prompt: 'Dans la méthode PESTEL d’analyse du macro-environnement, que représentent les six lettres ?',
    options: [
      "Produit, Emploi, Stock, Tarif, Équipe et Livraison.",
      "Planification, Exécution, Suivi, Test, Évaluation et Lancement.",
      "Politique, Économique, Socioculturel, Technologique, Écologique et Légal.",
      "Partenariat, Export, Subvention, Taxe, Emprunt et Logistique."
    ],
    correctIndex: 2,
    explanation: 'PESTEL structure la veille et l’analyse des six grandes dimensions globales du macro-environnement influençant le secteur.',
  },
  {
    id: 'qcm-gigrt312-9',
    subjectCode: 'GI-GRT 312',
    ueId: 'ue33',
    session: 'LES DEUX',
    prompt: 'En écosystème entrepreneurial, quelle distinction sépare un incubateur d’un accélérateur ?',
    options: [
      "L’incubateur structure les projets en émergence ; l’accélérateur soutient leur croissance.",
      "L’incubateur finance seulement ; l’accélérateur assure uniquement les formalités fiscales.",
      "L’incubateur vise les entreprises établies ; l’accélérateur accompagne les idées initiales.",
      "L’incubateur et l’accélérateur désignent la même étape sans différence de maturité."
    ],
    correctIndex: 0,
    explanation: 'Préincubation (idée en amont), incubation (structuration/démarrage vers la création) et accélération (changement d’échelle et croissance rapide) correspondent à des niveaux de maturité distincts.',
  },
  {
    id: 'qcm-gigrt312-10',
    subjectCode: 'GI-GRT 312',
    ueId: 'ue33',
    session: 'RAT',
    prompt: 'Quelle différence le cours souligne-t-il entre un « problème » et un « risque » entrepreneurial ?',
    options: [
      "Un problème est une hypothèse ; un risque est une difficulté déjà constatée.",
      "Un problème est toujours évitable ; un risque se produit nécessairement.",
      "Un problème concerne le droit ; un risque concerne uniquement la trésorerie.",
      "Un problème est présent ; un risque est un événement incertain à venir."
    ],
    correctIndex: 3,
    explanation: 'Identifier un risque consiste à anticiper les événements incertains (probabilité, impact) pour réduire son exposition ou prévoir une solution alternative.',
  },
  {
    id: 'qcm-gigrt312-11',
    subjectCode: 'GI-GRT 312',
    ueId: 'ue33',
    session: 'LES DEUX',
    prompt: 'Comment construire des projections crédibles dans un plan d’affaires ?',
    options: [
      "Fonder les prévisions sur une croissance arbitraire pour convaincre les financeurs.",
      "Relier chaque estimation à des hypothèses commerciales et opérationnelles explicites.",
      "Reporter les charges fiscales et sociales après les premières années d’activité.",
      "Présenter les ventes sans estimer les besoins de trésorerie ni les coûts."
    ],
    correctIndex: 1,
    explanation: 'Chaque prévision chiffrée doit avoir une justification économique cohérente avec le marché et la stratégie commerciale.',
  },
  {
    id: 'qcm-gigrt312-12',
    subjectCode: 'GI-GRT 312',
    ueId: 'ue33',
    session: 'SN',
    prompt: 'Quelles trois dimensions composent la performance durable d’une entreprise responsable ?',
    options: [
      "Financière, technologique et commerciale.",
      "Locale, nationale et internationale.",
      "Économique, sociale et environnementale.",
      "Juridique, administrative et numérique."
    ],
    correctIndex: 2,
    explanation: 'La performance durable recherche un équilibre entre viabilité économique (rentabilité, pérennité), impact social (emploi, inclusion) et préservation environnementale (déchets, énergie, ressources).',
  },
  {
    id: 'qcm-gigrt312-13',
    subjectCode: 'GI-GRT 312',
    ueId: 'ue33',
    session: 'LES DEUX',
    prompt: 'Dans l’analyse de la viabilité d’un projet, qu’apporte un business angel par rapport à une banque classique ?',
    options: [
      "Un apport en capital, souvent associé à de l’expérience et à un réseau.",
      "Un prêt bancaire remboursable selon une échéance et des garanties fixées.",
      "Une subvention publique attribuée sans participation au capital.",
      "Une assurance qui garantit un niveau minimal de chiffre d’affaires."
    ],
    correctIndex: 0,
    explanation: 'Un business angel est un investisseur privé qui apporte financement en capital, expertise entrepreneuriale et carnet d’adresses.',
  },

  // ================= GI 315 — Droit et Aspects Juridiques des TIC (13 questions) =================
  {
    id: 'qcm-gi315-1',
    subjectCode: 'GI 315',
    ueId: 'ue33',
    session: 'LES DEUX',
    prompt: 'Quel organisme national camerounais est chargé de la régulation du secteur des télécommunications et TIC ?',
    options: [
      "L’ANTIC",
      "La DGI",
      "L’OAPI",
      "L’ART"
    ],
    correctIndex: 3,
    explanation: 'L’ART (Agence de Régulation des Télécommunications) régule le secteur des télécommunications ; l’ANTIC est l’Agence Nationale des Technologies de l’Information et de la Communication (cybersécurité, certification électronique, noms de domaine .cm).',
  },
  {
    id: 'qcm-gi315-2',
    subjectCode: 'GI 315',
    ueId: 'ue33',
    session: 'LES DEUX',
    prompt: 'Quelle mission principale relève de l’ANTIC au Cameroun ?',
    options: [
      "La supervision des tarifs et licences des opérateurs télécoms.",
      "La promotion des TIC, la cybersécurité et la certification électronique.",
      "L’enregistrement des entreprises et la collecte des impôts commerciaux.",
      "La délivrance des brevets et marques dans l’espace OAPI."
    ],
    correctIndex: 1,
    explanation: 'L’ANTIC intervient notamment dans la sécurité des systèmes d’information, la veille/réponse aux incidents (CIRT), la certification électronique et la gestion du domaine national .cm.',
  },
  {
    id: 'qcm-gi315-3',
    subjectCode: 'GI 315',
    ueId: 'ue33',
    session: 'SN',
    prompt: 'Quel numéro de loi encadre les infractions commises au moyen des technologies numériques au Cameroun ?',
    options: [
      "La loi n° 2000/011 relative au droit d’auteur.",
      "La loi-cadre n° 2011/012 relative à la consommation.",
      "La loi n° 2010/012 sur la cybersécurité et la cybercriminalité.",
      "La loi n° 2010/013 relative aux communications électroniques."
    ],
    correctIndex: 2,
    explanation: 'Au Cameroun, la loi n° 2010/012 régit la cybersécurité et la cybercriminalité (avec les volets de protection des systèmes et sanctions pénales des infractions numériques).',
  },
  {
    id: 'qcm-gi315-4',
    subjectCode: 'GI 315',
    ueId: 'ue33',
    session: 'LES DEUX',
    prompt: 'Quel texte camerounais porte sur les droits d’auteur et les droits voisins, y compris pour les logiciels ?',
    options: [
      "La loi n° 2000/011 du 19 décembre 2000.",
      "La loi n° 2010/012 relative à la cybersécurité.",
      "La loi-cadre n° 2011/012 sur la protection du consommateur.",
      "La loi n° 2010/013 relative aux communications électroniques."
    ],
    correctIndex: 0,
    explanation: 'La loi n° 2000/011 protège les œuvres de l’esprit, incluant les programmes d’ordinateur (code source et structure) au titre du droit d’auteur.',
  },
  {
    id: 'qcm-gi315-5',
    subjectCode: 'GI 315',
    ueId: 'ue33',
    session: 'LES DEUX',
    prompt: 'Dans le droit d’auteur appliqué aux logiciels, quelle affirmation est exacte ?',
    options: [
      "Il protège l’idée générale d’un algorithme, mais jamais son code écrit.",
      "Il exige un brevet avant toute protection du logiciel ou de sa documentation.",
      "Il fait perdre automatiquement les droits moraux dès la première vente.",
      "Il protège l’expression originale, non les idées ou fonctionnalités seules."
    ],
    correctIndex: 3,
    explanation: 'Le droit d’auteur protège la mise en forme originale (code source, code objet, interfaces graphiques originales) et non les idées ou concepts mathématiques sous-jacents.',
  },
  {
    id: 'qcm-gi315-6',
    subjectCode: 'GI 315',
    ueId: 'ue33',
    session: 'LES DEUX',
    prompt: 'Selon le cours GI 315, que prévoit la loi-cadre n° 2011/012 portant protection du consommateur concernant le délai de rétractation ?',
    options: [
      "24 heures",
      "14 jours",
      "7 jours ouvrables",
      "6 mois"
    ],
    correctIndex: 1,
    explanation: 'Attention à ne pas confondre les deux textes du programme : la loi-cadre n° 2011/012 sur la protection du consommateur (GI 315) prévoit 14 jours, tandis que l’article 30 de la loi n° 2010/012 sur le commerce électronique (GI 343) fixe 7 jours ouvrables à réception physique.',
  },
  {
    id: 'qcm-gi315-7',
    subjectCode: 'GI 315',
    ueId: 'ue33',
    session: 'SN',
    prompt: 'À quelle condition un écrit électronique et une signature électronique ont-ils une valeur probante équivalente à l’écrit papier ?',
    options: [
      "Un fichier enregistré suffit, même sans pouvoir identifier son auteur.",
      "Une impression signée à la main est nécessaire pour toute preuve numérique.",
      "L’identité de l’émetteur doit être fiable et l’intégrité du document préservée.",
      "Un certificat garantit la preuve même si le contenu peut être modifié."
    ],
    correctIndex: 2,
    explanation: 'L’équivalence probante exige deux garanties fondamentales : identification fiable du signataire et préservation de l’intégrité du contenu.',
  },
  {
    id: 'qcm-gi315-8',
    subjectCode: 'GI 315',
    ueId: 'ue33',
    session: 'LES DEUX',
    prompt: 'Que signifie le principe de finalité en matière de vie privée ?',
    options: [
      "Collecter les données pour des buts déterminés et éviter les usages incompatibles.",
      "Conserver les données sans limite afin de répondre à tout besoin futur.",
      "Réutiliser les données pour tout objectif dès lors qu’elles sont exactes.",
      "Permettre les transferts à des tiers sans définir de but de collecte."
    ],
    correctIndex: 0,
    explanation: 'Le principe de finalité impose un but précis et licite déclaré lors de la collecte ; il s’accompagne des principes de proportionnalité, d’exactitude, de durée limitée et de sécurité.',
  },
  {
    id: 'qcm-gi315-9',
    subjectCode: 'GI 315',
    ueId: 'ue33',
    session: 'LES DEUX',
    prompt: 'Quel nom porte l’escroquerie pratiquée par courriel ou SMS pour soutirer des données de connexion en se faisant passer pour une organisation connue ?',
    options: [
      "Le pharming, qui redirige une victime vers un faux site.",
      "Le spam, qui diffuse des messages non sollicités à grande échelle.",
      "Le spoofing, qui falsifie une adresse ou une identité numérique.",
      "Le phishing, qui usurpe une source fiable pour obtenir des identifiants."
    ],
    correctIndex: 3,
    explanation: 'Le phishing (hameçonnage) exploite l’ingénierie sociale et l’usurpation d’identité numérique pour obtenir frauduleusement des données confidentielles.',
  },
  {
    id: 'qcm-gi315-10',
    subjectCode: 'GI 315',
    ueId: 'ue33',
    session: 'RAT',
    prompt: 'Dans quel cas la modification d’un programme doit-elle rester diffusée sous les mêmes conditions ?',
    options: [
      "La licence MIT interdit la redistribution des versions modifiées.",
      "Le copyleft conserve la même licence sur les dérivés ; MIT permet plus de réutilisations.",
      "La GPL empêche la consultation du code source par les utilisateurs.",
      "Les deux licences interdisent l’usage commercial des logiciels concernés."
    ],
    correctIndex: 1,
    explanation: 'Une licence copyleft (GPL) protège la pérennité du caractère libre sur les travaux dérivés ; une licence permissive (MIT, BSD, Apache) offre plus de souplesse de redistribution.',
  },
  {
    id: 'qcm-gi315-11',
    subjectCode: 'GI 315',
    ueId: 'ue33',
    session: 'LES DEUX',
    prompt: 'Quel effet cette distinction produit-elle sur les engagements et leur exécution en cas de litige ?',
    options: [
      "Moyens : garantir l’objectif ; résultat : fournir des diligences raisonnables.",
      "Moyens : rompre librement ; résultat : maintenir le contrat sans recours.",
      "Moyens : agir avec diligence ; résultat : atteindre l’objectif convenu.",
      "Les deux obligations garantissent le même résultat et la même preuve."
    ],
    correctIndex: 2,
    explanation: 'La qualification d’obligation de moyens (ex. conseil, assistance) ou de résultat (ex. disponibilité SLA mesurable, livraison conforme) détermine la charge de la preuve en cas d’inexécution.',
  },
  {
    id: 'qcm-gi315-12',
    subjectCode: 'GI 315',
    ueId: 'ue33',
    session: 'SN',
    prompt: 'Quel sigle désigne l’accord qui précise des seuils vérifiables de qualité d’hébergement ?',
    options: [
      "SLA (Service Level Agreement)",
      "KPI (Key Performance Indicator)",
      "SLO (Service Level Objective)",
      "SLI (Service Level Indicator)"
    ],
    correctIndex: 0,
    explanation: 'Le SLA fixe les indicateurs de qualité de service (taux de disponibilité, délai de réponse incident, pénalités éventuelles).',
  },
  {
    id: 'qcm-gi315-13',
    subjectCode: 'GI 315',
    ueId: 'ue33',
    session: 'LES DEUX',
    prompt: 'Quelle distinction juridique principale est correcte ?',
    options: [
      "La propriété industrielle protège les œuvres ; le droit d’auteur protège les marques.",
      "Les deux branches couvrent les mêmes créations et exigent un dépôt identique.",
      "La propriété industrielle relève des contrats ; le droit d’auteur relève de l’ART.",
      "La propriété industrielle couvre notamment brevets et marques ; le droit d’auteur protège les œuvres."
    ],
    correctIndex: 3,
    explanation: 'Dans l’espace africain OAPI, les titres de propriété industrielle (marques, brevets, modèles) font l’objet d’un enregistrement, tandis que le droit d’auteur naît dès la création de l’œuvre originale.',
  },
];
