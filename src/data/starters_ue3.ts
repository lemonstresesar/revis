import type { StarterExercise, StarterQuestion } from '../types/revision';

// ── Fabriques de questions (évitent toute incohérence choices / expectedChoice) ──

function numQ(
  id: string,
  label: string,
  prompt: string,
  expectedNumeric: number,
  numericTolerance: number,
  explanation: string,
  opts: { unit?: string; placeholder?: string } = {}
): StarterQuestion {
  return {
    id,
    label,
    prompt,
    answerType: 'number',
    expectedNumeric,
    numericTolerance,
    explanation,
    ...opts,
  };
}

function choiceQ(
  id: string,
  label: string,
  prompt: string,
  choices: [string, string, string, string],
  correctIndex: 0 | 1 | 2 | 3,
  explanation: string
): StarterQuestion {
  return {
    id,
    label,
    prompt,
    answerType: 'choice',
    choices,
    expectedChoice: choices[correctIndex],
    explanation,
  };
}

function textQ(
  id: string,
  label: string,
  prompt: string,
  acceptedTexts: string[],
  explanation: string,
  placeholder?: string
): StarterQuestion {
  return { id, label, prompt, answerType: 'text', acceptedTexts, explanation, placeholder };
}

export const STARTERS_UE3: StarterExercise[] = [
  // ══════════════════════════════════════════════════════════════════════════
  // GI 312 — Outils collaboratifs et techniques de présentation
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'st-gi312-1',
    subjectCode: 'GI 312',
    ueId: 'ue33',
    title: 'Préparer et conduire une réunion de projet',
    topic: 'Chapitres 2 et 3 : ordre du jour, décision collective, compte rendu',
    statement:
      'L’équipe projet de 5 étudiants réserve une salle pour une réunion de 90 minutes. Le coordinateur prépare l’ordre du jour (ODJ) ci-dessous. À la fin de la réunion, le scribe rédige le compte rendu.',
    context:
      'ODJ de la réunion\n' +
      '───────────────────────────────────────────────\n' +
      'Point 1  Avancement du sprint          (informer)   15 min\n' +
      'Point 2  Organisation de la démo client (discuter)   25 min\n' +
      'Point 3  Choix de l’hébergeur du site   (?)          20 min\n' +
      'Point 4  Questions diverses                          10 min\n' +
      '\n' +
      'Extrait du compte rendu\n' +
      '« Rédiger le cahier des charges — responsable : Awa — échéance : 12/03 »',
    questions: [
      numQ(
        'st-gi312-1-q1',
        'a)',
        'Calculer la durée totale (en minutes) des points prévus à l’ordre du jour.',
        70,
        0,
        '1. La durée totale de l’ODJ est la somme des durées des quatre points.\n2. Calcul : 15 + 25 + 20 + 10 = 70.\nRésultat : l’ODJ occupe 70 minutes.',
        { unit: 'min', placeholder: 'Ex. 60' }
      ),
      numQ(
        'st-gi312-1-q2',
        'b)',
        'La salle est réservée 90 minutes. Quelle marge de sécurité (en minutes) reste-t-il entre la durée prévue de l’ODJ et la durée de réservation ?',
        20,
        0,
        '1. Marge = durée réservée − durée de l’ODJ.\n2. Calcul : 90 − 70 = 20 (la durée de l’ODJ est celle trouvée en a).\nRésultat : 20 minutes de marge, utiles pour absorber un point qui déborde ou un retard.',
        { unit: 'min' }
      ),
      numQ(
        'st-gi312-1-q3',
        'c)',
        'Quel pourcentage de la durée de l’ODJ (70 min) est consacré au point 3, dédié à la prise de décision ? Arrondir au dixième de pour cent.',
        28.6,
        0.1,
        '1. Pourcentage = durée du point / durée totale × 100.\n2. Calcul : 20 / 70 × 100 = 28,571…\n3. Arrondi au dixième : 28,6 %.\nRésultat : environ 28,6 % du temps de la réunion sert à décider.',
        { unit: '%' }
      ),
      choiceQ(
        'st-gi312-1-q4',
        'd)',
        'Dans l’ODJ, le point 3 (« Choix de l’hébergeur du site ») est précédé d’un « ? » dans la colonne de la nature du point. Il s’agit d’un point destiné à…',
        [
          'informer les participants sans débat',
          'discuter librement sans aboutir à un choix',
          'décider : la réunion doit sortir avec un choix arrêté',
          'consigner les remarques de chacun dans le compte rendu uniquement',
        ],
        2,
        '1. Le cours distingue trois natures de points dans un ODJ : informer, discuter et décider.\n2. Choisir un hébergeur impose d’aboutir à une décision (choix d’une option), pas seulement de transmettre une information ni d’échanger.\nRésultat : c’est un point « décider ».'
      ),
      choiceQ(
        'st-gi312-1-q5',
        'e)',
        'L’action consignée dans l’extrait du compte rendu est incomplète. Quel élément exigé par le cours manque-t-il ?',
        [
          'Le responsable de l’action',
          'Le statut de l’action (à faire, en cours, terminée)',
          'L’échéance de l’action',
          'Le nom du président de séance',
        ],
        1,
        '1. Le cours demande que chaque action du compte rendu soit consignée avec un responsable, une échéance et un statut.\n2. Dans l’extrait : responsable = Awa ✔, échéance = 12/03 ✔, statut = absent ✘.\nRésultat : il manque le statut. Sans lui, personne ne sait si l’action est à faire, en cours ou terminée.'
      ),
      choiceQ(
        'st-gi312-1-q6',
        'f)',
        'Les avis divergent sur le choix de l’hébergeur. Après avoir écouté tout le monde, le chef de projet tranche seul. Quel mode de décision a été utilisé ?',
        [
          'Le consensus',
          'Le vote à la majorité',
          'L’arbitrage d’un responsable',
          'L’accord négocié entre sous-groupes',
        ],
        2,
        '1. Le cours cite quatre modes de décision collective : consensus (tous d’accord), accord négocié, vote, arbitrage d’un responsable.\n2. Ici, la décision est prise par une seule personne investie de l’autorité après consultation : c’est un arbitrage.\n3. Un vote aurait compté les voix, un consensus aurait exigé l’adhésion de tous.\nRésultat : arbitrage d’un responsable.',
      ),
    ],
    takeaway:
      'Un bon ODJ précise la nature de chaque point (informer, discuter, décider) et sa durée, avec une marge. Un bon compte rendu note pour chaque action : responsable, échéance, statut.',
  },
  {
    id: 'st-gi312-2',
    subjectCode: 'GI 312',
    ueId: 'ue33',
    title: 'Rôles, cycle de vie et dysfonctionnements d’une équipe',
    topic: 'Chapitre 1 : travail en équipe et dynamique de groupe',
    statement:
      'Quatre étudiants forment une équipe pour développer une application de gestion de stock. Observation après trois semaines de travail :\n• Brice note chaque décision prise en réunion et tient le journal du projet.\n• Carine répartit les tâches et rappelle les échéances à chacun.\n• Dieudonné maîtrise Docker et Git et règle les problèmes techniques de l’équipe.\n• Estelle fait toute la programmation de nuit : elle réalise environ 80 % du code pendant que les autres attendent ses livraisons.',
    questions: [
      choiceQ(
        'st-gi312-2-q1',
        'a)',
        'Quel rôle d’équipe projet Brice occupe-t-il ?',
        ['Expert', 'Leader', 'Scribe', 'Coordinateur'],
        2,
        '1. Le cours définit le scribe comme celui qui documente et trace les décisions.\n2. Brice note chaque décision et tient le journal du projet : c’est exactement la mission du scribe.\nRésultat : scribe.'
      ),
      choiceQ(
        'st-gi312-2-q2',
        'b)',
        'Quel rôle Carine occupe-t-elle ?',
        ['Coordinateur', 'Scribe', 'Expert', 'Leader'],
        0,
        '1. Le coordinateur organise et suit : répartition des tâches, articulation des contributions, suivi des échéances.\n2. Carine répartit les tâches et rappelle les échéances.\nRésultat : coordinateur. Le leader, lui, oriente et mobilise (influencer, donner une direction).'
      ),
      choiceQ(
        'st-gi312-2-q3',
        'c)',
        'Quel rôle Dieudonné occupe-t-il ?',
        ['Scribe', 'Coordinateur', 'Leader', 'Expert'],
        3,
        '1. L’expert apporte la maîtrise technique à l’équipe.\n2. Dieudonné maîtrise Docker et Git et dépanne l’équipe sur le plan technique.\nRésultat : expert.'
      ),
      choiceQ(
        'st-gi312-2-q4',
        'd)',
        'Parmi les dysfonctionnements fréquents cités dans le cours, lequel illustre le mieux la situation d’Estelle (80 % du code, les autres attendent) ?',
        [
          'Un faux consensus',
          'La concentration excessive du travail sur un seul membre',
          'Des tensions personnelles entre deux membres',
          'Un excès de coordination',
        ],
        1,
        '1. Les dysfonctionnements fréquents du cours sont : passivité, concentration excessive du travail, tensions personnelles, faux consensus.\n2. Un seul membre porte l’essentiel du travail (80 %) : c’est la concentration excessive du travail, souvent accompagnée de passivité chez les autres.\nRésultat : concentration excessive du travail sur un seul membre.'
      ),
      choiceQ(
        'st-gi312-2-q5',
        'e)',
        'Après une semaine de désaccords vifs sur l’architecture, l’équipe se met d’accord sur des règles de fonctionnement (horaires, outils, répartition) et retrouve un rythme commun. Dans quelle phase du cycle de vie d’une équipe se trouve-t-elle ?',
        ['Formation', 'Tensions / confrontations', 'Normalisation', 'Dissolution'],
        2,
        '1. Cycle de vie du cours : formation → tensions/confrontations → normalisation → performance → transformation/dissolution.\n2. Les désaccords vifs correspondent à la phase de tensions ; l’adoption de règles communes marque le passage à la normalisation.\nRésultat : normalisation (la prochaine étape est la performance).'
      ),
      numQ(
        'st-gi312-2-q6',
        'f)',
        'Combien de phases comporte le cycle de vie d’une équipe tel qu’il est présenté dans le cours ?',
        5,
        0,
        '1. On énumère les phases : (1) formation, (2) tensions/confrontations, (3) normalisation, (4) performance, (5) transformation/dissolution.\nRésultat : 5 phases.',
        { placeholder: 'Entier' }
      ),
    ],
    takeaway:
      'Leader (oriente, mobilise) et coordinateur (organise, suit) sont complémentaires ; l’expert apporte la technique et le scribe trace les décisions. Une équipe n’est pas performante dès le départ : elle traverse des tensions avant de se normaliser.',
  },
  {
    id: 'st-gi312-3',
    subjectCode: 'GI 312',
    ueId: 'ue33',
    title: 'Désaccord dans l’équipe : appliquer la méthode DESC',
    topic: 'Chapitre 4 : gestion des conflits et communication assertive',
    statement:
      'Nadia est responsable de la livraison. Son collègue Paul arrive régulièrement en retard aux points d’équipe, fixés à 9 h 00. Pour lui en parler, elle prépare quatre phrases numérotées selon la méthode DESC.\n\nLes 4 autres membres de l’équipe ne peuvent pas démarrer le point sans Paul.',
    context:
      'Arrivées de Paul aux 3 derniers points (début prévu : 9 h 00)\n' +
      '  Lundi     9 h 40\n' +
      '  Mercredi  9 h 55\n' +
      '  Vendredi 10 h 10\n' +
      '\n' +
      'Phrases préparées par Nadia\n' +
      '  (1) « Lors des trois derniers points, tu es arrivé à 9 h 40, 9 h 55 puis 10 h 10. »\n' +
      '  (2) « Je me sens frustrée, car l’équipe doit attendre et reprendre des sujets déjà traités. »\n' +
      '  (3) « Je te propose d’arriver pour 9 h 00 ou de nous prévenir la veille. »\n' +
      '  (4) « Ainsi nous finirons la livraison à temps et l’ambiance restera sereine. »',
    questions: [
      choiceQ(
        'st-gi312-3-q1',
        'a)',
        'À quelle étape de la méthode DESC correspond la phrase (2) ?',
        ['Décrire', 'Exprimer', 'Spécifier', 'Conclure'],
        1,
        '1. DESC = Décrire (faits observables), Exprimer (impact ou ressenti centré sur soi), Spécifier (solution attendue), Conclure (bénéfices et adhésion).\n2. La phrase (2) formule le ressenti de Nadia (« je me sens frustrée ») et l’impact sur l’équipe.\nRésultat : Exprimer.'
      ),
      choiceQ(
        'st-gi312-3-q2',
        'b)',
        'À quelle étape de la méthode DESC correspond la phrase (3) ?',
        ['Conclure', 'Décrire', 'Exprimer', 'Spécifier'],
        3,
        '1. La phrase (3) indique clairement le comportement attendu : arriver à 9 h 00 ou prévenir la veille.\n2. Proposer un ajustement précis est l’objectif de l’étape « Spécifier ».\nRésultat : Spécifier.'
      ),
      choiceQ(
        'st-gi312-3-q3',
        'c)',
        'À quelle étape de la méthode DESC correspond la phrase (4) ?',
        ['Exprimer', 'Conclure', 'Spécifier', 'Décrire'],
        1,
        '1. La phrase (4) présente les bénéfices positifs attendus (livrer à temps, ambiance sereine) et cherche l’adhésion de Paul.\nRésultat : Conclure.'
      ),
      numQ(
        'st-gi312-3-q4',
        'd)',
        'Paul est arrivé avec 40, 55 puis 70 minutes de retard. Les 4 autres membres ont attendu chaque fois. Calculer le temps de travail cumulé perdu par ces 4 membres, en heures.',
        11,
        0,
        '1. Retards de Paul : 9 h 40 → 40 min ; 9 h 55 → 55 min ; 10 h 10 → 70 min.\n2. Retard total : 40 + 55 + 70 = 165 min.\n3. Les 4 autres membres attendent chaque fois : 4 × 165 = 660 min.\n4. Conversion : 660 / 60 = 11 h.\nRésultat : 11 heures de travail cumulé perdues. Un fait chiffré de ce type renforce l’étape « Décrire ».',
        { unit: 'h' }
      ),
      choiceQ(
        'st-gi312-3-q5',
        'e)',
        'Nadia hésite sur la première phrase. Laquelle respecte le principe de l’étape « Décrire » ?',
        [
          'Tu es toujours en retard, tu ne respectes personne.',
          'Tu n’es manifestement pas motivé par ce projet.',
          'Lors des trois derniers points, tu es arrivé avec 40, 55 puis 70 minutes de retard.',
          'Tout le monde pense que tu es irresponsable.',
        ],
        2,
        '1. Le cours demande de s’appuyer sur des faits observables et précis, sans accusation et sans jugement sur la personnalité.\n2. Les phrases « toujours en retard », « pas motivé », « irresponsable » sont des jugements ou des généralisations ; la phrase chiffrée rapporte des faits vérifiables.\nRésultat : la phrase factuelle avec les trois retards.'
      ),
      choiceQ(
        'st-gi312-3-q6',
        'f)',
        'La discussion directe échoue : Paul et Nadia restent bloqués. L’équipe fait appel à un tiers neutre qui aide les deux parties à trouver un accord sans imposer de décision. Quel mode de résolution est utilisé ?',
        ['L’arbitrage', 'La médiation', 'La négociation directe', 'Le vote à la majorité'],
        1,
        '1. Modes de résolution du cours : discussion directe, négociation (centrée sur les intérêts), médiation (tiers neutre), arbitrage (autorité qui tranche).\n2. Un tiers neutre qui facilite l’accord sans trancher = médiation. L’arbitre, lui, impose une décision.\nRésultat : médiation.'
      ),
    ],
    takeaway:
      'DESC : Décrire des faits précis, Exprimer l’impact, Spécifier la solution, Conclure sur les bénéfices. Le feedback porte sur des faits observables, jamais sur la personnalité.',
  },
  {
    id: 'st-gi312-4',
    subjectCode: 'GI 312',
    ueId: 'ue33',
    title: 'Versionnage des documents et soutenance d’un projet',
    topic: 'Chapitres 5 à 9 : travail collaboratif numérique, slides, storytelling et questions',
    statement:
      'Une équipe rédige le rapport de projet dans un espace partagé. L’historique des fichiers est donné ci-dessous. Elle prépare ensuite la soutenance : elle présente l’optimisation d’une API par un cache en mémoire, qui fait passer le temps de réponse moyen de 800 ms à 200 ms.',
    context:
      'Historique de l’espace partagé\n' +
      '──────────────────────────────────────────────────────\n' +
      'Rapport_projet_v0.3_2025-02-10_brouillon\n' +
      'Rapport_projet_v1.0_2025-02-17_valide\n' +
      'Rapport_projet_v1.1_2025-02-24_brouillon\n' +
      'Rapport_projet_v1.2_2025-03-03_valide\n' +
      'Rapport_projet_v1.3_2025-03-10_brouillon',
    questions: [
      choiceQ(
        'st-gi312-4-q1',
        'a)',
        'Quel nom de fichier est à proscrire selon les conventions de versionnage du cours ?',
        [
          'Rapport_projet_v1.4_2025-03-12_brouillon',
          'Rapport_projet_v2.0_2025-03-20_valide',
          'Rapport_projet_final2_derniere_version',
          'Rapport_projet_v1.5_2025-03-14_relecture',
        ],
        2,
        '1. Le cours proscrit les noms ambigus (« final », « final2 », « dernière version », « version définitive ») au profit d’une convention : nom + numéro de version ou date + statut.\n2. Seul « Rapport_projet_final2_derniere_version » est ambigu : on ne sait pas quelle est sa place dans la chronologie ni son statut.\nRésultat : Rapport_projet_final2_derniere_version.'
      ),
      numQ(
        'st-gi312-4-q2',
        'b)',
        'Dans l’historique donné, combien de versions portent le statut « valide » ?',
        2,
        0,
        '1. On lit le statut de chaque fichier : v0.3 brouillon, v1.0 valide, v1.1 brouillon, v1.2 valide, v1.3 brouillon.\n2. Les versions validées sont v1.0 et v1.2.\nRésultat : 2 versions validées.',
        { placeholder: 'Entier' }
      ),
      textQ(
        'st-gi312-4-q3',
        'c)',
        'Quelle est la version de référence du rapport (la plus récente version validée) ? Répondre par le numéro de version, par exemple « v1.0 ».',
        ['v1.2', '1.2', 'version 1.2', 'Rapport_projet_v1.2_2025-03-03_valide'],
        '1. La version de référence est la plus récente version portant le statut « valide ».\n2. Versions validées : v1.0 (17/02) et v1.2 (03/03). La plus récente est v1.2.\n3. La v1.3 (10/03) est plus récente, mais c’est un brouillon : elle ne remplace pas la référence.\nRésultat : v1.2.',
        'Ex. v1.0'
      ),
      numQ(
        'st-gi312-4-q4',
        'd)',
        'Le temps de réponse passe de 800 ms à 200 ms. Quel est le pourcentage de réduction du temps de réponse ?',
        75,
        0,
        '1. Variation relative = (nouvelle valeur − ancienne valeur) / ancienne valeur.\n2. Calcul : (200 − 800) / 800 = −600 / 800 = −0,75.\n3. Soit une réduction de 75 %. Ce chiffre clé est celui à placer sur la slide.\nRésultat : 75 %.',
        { unit: '%' }
      ),
      choiceQ(
        'st-gi312-4-q5',
        'e)',
        'Dans le récit technique « Problème → Solution → Bénéfices », quelle phrase exprime un bénéfice concret pour l’utilisateur plutôt qu’une caractéristique technique ?',
        [
          'Les résultats sont stockés dans un cache en mémoire vive.',
          'Les pages s’affichent quatre fois plus vite pour chaque utilisateur.',
          'Le cache est configuré avec une durée d’expiration de 10 minutes.',
          'L’API utilise une clé unique par requête.',
        ],
        1,
        '1. Le cours demande de distinguer la caractéristique technique (ce qu’est ou fait la solution) du bénéfice concret (ce que l’utilisateur y gagne).\n2. Les phrases « cache en mémoire », « expiration de 10 minutes » et « clé unique » décrivent la technique.\n3. « Quatre fois plus vite » (800 / 200 = 4) est un gain perçu par l’utilisateur.\nRésultat : « Les pages s’affichent quatre fois plus vite pour chaque utilisateur. »'
      ),
      choiceQ(
        'st-gi312-4-q6',
        'f)',
        'Un membre du jury demande si le cache tient une charge de 100 000 utilisateurs simultanés. L’équipe n’a pas testé ce cas. Quelle réponse est conforme aux consignes du cours ?',
        [
          'Affirmer que oui, pour rester crédible devant le jury.',
          'Reconnaître honnêtement la limite : ce test n’a pas été réalisé, et indiquer comment le mener.',
          'Éviter la question en passant directement à la slide suivante.',
          'Répondre par une longue démonstration technique pour masquer l’absence de test.',
        ],
        1,
        '1. Face à une question inconnue ou à une objection, le cours demande de reconnaître honnêtement la limite sans inventer, en restant calme et orienté faits.\n2. Inventer une réponse (a), l’éviter (c) ou noyer le jury (d) nuit à la crédibilité.\nRésultat : reconnaître la limite et proposer un test de charge, ce qui montre rigueur et professionnalisme.'
      ),
    ],
    takeaway:
      'Nommer les fichiers avec nom, version ou date et statut, et identifier la version de référence validée. En soutenance : un chiffre clé, un bénéfice concret, et l’honnêteté face aux questions sans réponse.',
  },

  // ══════════════════════════════════════════════════════════════════════════
  // GI-GRT 312 — Entrepreneuriat et environnement de l’entreprise
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'st-gi-grt-312-1',
    subjectCode: 'GI-GRT 312',
    ueId: 'ue33',
    title: 'Choisir une idée avec la matrice de sélection /30',
    topic: 'Module 1 : opportunité, SCAMPER et matrice de sélection',
    statement:
      'Une équipe d’étudiants de l’IUT de Douala hésite entre trois idées de projet : (A) une application de covoiturage universitaire, (B) une plateforme de location de matériel agricole, (C) une boutique en ligne de pièces automobiles. Elle les note de 0 à 5 sur les 6 critères de la matrice de sélection du cours (total sur 30).',
    context:
      'Critère                       A    B    C\n' +
      '──────────────────────────────────────────\n' +
      'Importance du problème        4    5    3\n' +
      'Potentiel de clientèle        3    4    5\n' +
      'Valeur apportée               4    4    3\n' +
      'Faisabilité                   5    3    4\n' +
      'Différenciation               2    4    2\n' +
      'Potentiel économique          3    4    5',
    questions: [
      numQ(
        'st-gi-grt-312-1-q1',
        'a)',
        'Calculer le total sur 30 de l’idée A.',
        21,
        0,
        '1. Le total est la somme des 6 notes de la colonne A.\n2. Calcul : 4 + 3 + 4 + 5 + 2 + 3 = 21.\nRésultat : A obtient 21/30.',
        { unit: '/30' }
      ),
      numQ(
        'st-gi-grt-312-1-q2',
        'b)',
        'Calculer le total sur 30 de l’idée B.',
        24,
        0,
        '1. Notes de B : 5, 4, 4, 3, 4, 4.\n2. Calcul : 5 + 4 = 9 ; 9 + 4 = 13 ; 13 + 3 = 16 ; 16 + 4 = 20 ; 20 + 4 = 24.\nRésultat : B obtient 24/30.',
        { unit: '/30' }
      ),
      numQ(
        'st-gi-grt-312-1-q3',
        'c)',
        'Calculer le total sur 30 de l’idée C.',
        22,
        0,
        '1. Principe de la matrice de sélection : le total d’une idée est la somme de ses notes sur les 6 critères (chaque note est sur 5, donc le maximum est 30).\n2. On lit la colonne C : Importance 3, Clientèle 5, Valeur 3, Faisabilité 4, Différenciation 2, Potentiel économique 5.\n3. Calcul : 3 + 5 = 8 ; 8 + 3 = 11 ; 11 + 4 = 15 ; 15 + 2 = 17 ; 17 + 5 = 22.\nRésultat : C obtient 22/30.',
        { unit: '/30' }
      ),
      choiceQ(
        'st-gi-grt-312-1-q4',
        'd)',
        'Selon la matrice de sélection, quelle idée l’équipe doit-elle retenir en priorité ?',
        [
          'A — covoiturage universitaire',
          'C — boutique de pièces automobiles',
          'A et C, à égalité',
          'B — location de matériel agricole',
        ],
        3,
        '1. Totaux : A = 21, B = 24, C = 22.\n2. L’idée au total le plus élevé est retenue : B (24/30), devant C (22) et A (21).\n3. B domine surtout par la différenciation (4/5) et l’importance du problème (5/5), là où A et C obtiennent 2/5 en différenciation.\nRésultat : B — location de matériel agricole.'
      ),
      numQ(
        'st-gi-grt-312-1-q5',
        'e)',
        'Grâce à un atelier de créativité, l’équipe améliore la différenciation de l’idée A, qui passe de 2 à 5 (les autres notes de A ne changent pas). Quel est le nouveau total de A sur 30 ?',
        24,
        0,
        '1. Ancien total de A : 21, avec une différenciation de 2.\n2. Le critère passe à 5 : gain de 5 − 2 = +3.\n3. Nouveau total : 21 + 3 = 24.\nRésultat : A atteint 24/30 et rejoint B. Il faudra alors départager par d’autres éléments (faisabilité, viabilité).',
        { unit: '/30' }
      ),
      choiceQ(
        'st-gi-grt-312-1-q6',
        'f)',
        'Pour améliorer l’idée A, l’équipe remplace le paiement en espèces à bord par un paiement via Mobile Money. Quelle opération de la méthode SCAMPER cette modification illustre-t-elle ?',
        ['Combiner', 'Éliminer', 'Substituer', 'Réorganiser'],
        2,
        '1. SCAMPER = Substituer, Combiner, Adapter, Modifier, Proposer un autre usage, Éliminer, Réorganiser.\n2. Ici, un élément existant (paiement en espèces) est remplacé par un autre (Mobile Money) : c’est une substitution.\nRésultat : Substituer.'
      ),
    ],
    takeaway:
      'Matrice /30 : 6 critères notés sur 5, on additionne et on retient le plus haut total. SCAMPER permet ensuite de transformer l’existant et d’améliorer les critères faibles.',
  },
  {
    id: 'st-gi-grt-312-2',
    subjectCode: 'GI-GRT 312',
    ueId: 'ue33',
    title: 'Structurer le projet AgriLink : valeur, modèle économique et statut',
    topic: 'Module 1 : proposition de valeur, modèle économique, formes OHADA, création au Cameroun',
    statement:
      'Trois étudiants lancent « AgriLink », une application qui met en relation les coopératives cacaoyères de la région du Centre avec des acheteurs, en affichant les prix du jour. Ils sont trois associés, avec un capital modeste, et visent une PME structurée. Le revenu de l’application est une commission de 5 % sur chaque vente réalisée via la plateforme.',
    questions: [
      choiceQ(
        'st-gi-grt-312-2-q1',
        'a)',
        'Dans la proposition de valeur (Client, Problème, Solution, Bénéfice, Différenciation), à quel élément correspond la phrase « les coopératives cacaoyères de la région du Centre » ?',
        ['Problème', 'Client', 'Différenciation', 'Bénéfice'],
        1,
        '1. Les 5 éléments de la proposition de valeur sont : Client, Problème, Solution, Bénéfice, Différenciation.\n2. « Les coopératives cacaoyères de la région du Centre » désigne à qui s’adresse l’offre : le client cible (ou persona).\nRésultat : Client.'
      ),
      choiceQ(
        'st-gi-grt-312-2-q2',
        'b)',
        'Dans le modèle économique à 7 éléments, la commission de 5 % sur chaque vente relève de quel élément ?',
        ['Coûts', 'Canaux', 'Sources de revenus', 'Partenaires'],
        2,
        '1. Les 7 éléments : clients, proposition de valeur, sources de revenus, coûts, canaux, partenaires, ressources.\n2. Une commission prélevée sur chaque vente est un revenu généré par l’activité.\nRésultat : sources de revenus. (La commission figure d’ailleurs parmi les modèles économiques cités : abonnement, plateforme, location, commission, freemium.)'
      ),
      choiceQ(
        'st-gi-grt-312-2-q3',
        'c)',
        'Au vu de la situation (trois associés, capital modeste, PME structurée), quelle forme juridique OHADA les étudiants choisiront-ils le plus logiquement ?',
        [
          'Entreprise individuelle',
          'Société anonyme (SA)',
          'Société à responsabilité limitée (SARL)',
          'Aucune forme : l’activité reste informelle',
        ],
        2,
        '1. Entreprise individuelle : une seule personne physique, donc exclue (3 associés).\n2. SA : prévue pour de grands capitaux et fortement formalisée, donc peu adaptée à un capital modeste.\n3. SARL : plusieurs associés et PME structurée, ce qui correspond à la situation.\nRésultat : SARL.'
      ),
      numQ(
        'st-gi-grt-312-2-q4',
        'd)',
        'La création d’entreprise au Cameroun suit 7 étapes : (1) formaliser le projet, (2) choisir la forme juridique, (3) préparer les documents, (4) effectuer les formalités, (5) obtenir les documents légaux, (6) organiser le démarrage, (7) lancer l’activité. Quel est le numéro de l’étape où les associés choisissent la SARL ?',
        2,
        0,
        '1. On lit la séquence : 1 formaliser le projet → 2 choisir la forme juridique → 3 préparer les documents → …\n2. Choisir la SARL, c’est choisir la forme juridique.\nRésultat : étape numéro 2. Elle précède la préparation des documents, qui dépendent de la forme choisie.',
        { placeholder: 'Numéro d’étape' }
      ),
      numQ(
        'st-gi-grt-312-2-q5',
        'e)',
        'Un pitch suit la progression : Problème → Solution → Client → Valeur → Modèle économique → Différenciation → Besoin / prochaine étape. À quelle position (de 1 à 7) se place la différenciation ?',
        6,
        0,
        '1. Numérotation : 1 Problème, 2 Solution, 3 Client, 4 Valeur, 5 Modèle économique, 6 Différenciation, 7 Besoin / prochaine étape.\nRésultat : la différenciation est en 6e position, juste avant la demande finale.',
        { placeholder: 'Entre 1 et 7' }
      ),
      choiceQ(
        'st-gi-grt-312-2-q6',
        'f)',
        'En préparant le business plan, l’équipe vérifie la conformité des statuts de la société et les licences nécessaires. À quelle dimension de la viabilité cette vérification appartient-elle ?',
        ['Viabilité commerciale', 'Viabilité financière', 'Viabilité juridique', 'Viabilité technique'],
        2,
        '1. Les 7 dimensions de viabilité du business plan : commerciale, marketing, technique, financière, organisationnelle, juridique, stratégique.\n2. Statuts, licences et conformité relèvent du cadre légal : dimension juridique.\nRésultat : viabilité juridique.'
      ),
    ],
    takeaway:
      'Proposition de valeur : Client, Problème, Solution, Bénéfice, Différenciation. Le statut se choisit selon le nombre d’associés et le capital : EI (une personne), SARL (PME à plusieurs), SA (grands capitaux), SAS (statuts flexibles).',
  },
  {
    id: 'st-gi-grt-312-3',
    subjectCode: 'GI-GRT 312',
    ueId: 'ue33',
    title: 'Diagnostic de l’environnement d’une fintech de paiement mobile',
    topic: 'Module 2 : micro et macro-environnement, PESTEL, SWOT, 5 forces de Porter',
    statement:
      'Une jeune entreprise de paiement mobile au Cameroun dresse la liste des faits qui influencent son activité. Elle veut les classer avec les outils de diagnostic du cours.',
    context:
      '1. Adoption massive du paiement mobile par les 18-35 ans.\n' +
      '2. Entrée en vigueur d’une loi sur la protection des données personnelles.\n' +
      '3. Un opérateur télécom unique fournit la connexion de la startup.\n' +
      '4. Une grande banque, jusque-là absente du paiement mobile, lance son propre portefeuille électronique.\n' +
      '5. Les commerçants partenaires exigent des commissions plus faibles.\n' +
      '6. Baisse du prix des smartphones d’entrée de gamme.\n' +
      '7. L’équipe compte trois développeurs expérimentés en sécurité.',
    questions: [
      choiceQ(
        'st-gi-grt-312-3-q1',
        'a)',
        'Le fait n° 2 (loi sur la protection des données personnelles) relève de quelle dimension du PESTEL ?',
        ['Politique', 'Économique', 'Légal', 'Technologique'],
        2,
        '1. PESTEL = Politique, Économique, Socioculturel, Technologique, Écologique, Légal.\n2. Une loi qui encadre les données personnelles est une contrainte réglementaire : dimension Légale.\nRésultat : Légal.'
      ),
      choiceQ(
        'st-gi-grt-312-3-q2',
        'b)',
        'Le fait n° 6 (baisse du prix des smartphones d’entrée de gamme) relève de quelle dimension du PESTEL ?',
        ['Technologique', 'Socioculturel', 'Écologique', 'Politique'],
        0,
        '1. La baisse du coût des smartphones est liée à l’évolution des équipements et des technologies, ce qui élargit l’accès aux services mobiles.\nRésultat : dimension Technologique du macro-environnement.'
      ),
      choiceQ(
        'st-gi-grt-312-3-q3',
        'c)',
        'Le fait n° 1 (adoption du paiement mobile par les 18-35 ans) relève de quelle dimension du PESTEL ?',
        ['Économique', 'Légal', 'Écologique', 'Socioculturel'],
        3,
        '1. Un changement dans les habitudes et comportements de consommation d’une tranche de la population est un fait de société.\nRésultat : dimension Socioculturelle.'
      ),
      choiceQ(
        'st-gi-grt-312-3-q4',
        'd)',
        'Dans une analyse SWOT, comment classer le fait n° 7 (trois développeurs expérimentés en sécurité) ?',
        ['Une force', 'Une faiblesse', 'Une opportunité', 'Une menace'],
        0,
        '1. Le SWOT croise l’interne (Forces, Faiblesses) et l’externe (Opportunités, Menaces).\n2. Les compétences de l’équipe sont internes à l’entreprise et avantageuses : c’est une force.\nRésultat : force.'
      ),
      choiceQ(
        'st-gi-grt-312-3-q5',
        'e)',
        'Selon les 5 forces de Porter, à quelle force correspond le fait n° 4 (une grande banque lance son propre portefeuille électronique) ?',
        [
          'Le pouvoir de négociation des fournisseurs',
          'La menace des produits de substitution uniquement',
          'Le pouvoir de négociation des clients',
          'La menace de nouveaux entrants',
        ],
        3,
        '1. Les 5 forces : rivalité entre concurrents, menace de nouveaux entrants, pouvoir des fournisseurs, pouvoir des clients, menace des produits de substitution.\n2. Un acteur puissant qui arrive sur le marché du paiement mobile est un nouvel entrant potentiel.\nRésultat : la menace de nouveaux entrants.'
      ),
      numQ(
        'st-gi-grt-312-3-q6',
        'f)',
        'Parmi les faits numérotés de 1 à 6, combien relèvent du microenvironnement (acteurs en relation directe ou proche avec l’entreprise) ?',
        3,
        0,
        '1. Microenvironnement : clients, concurrents, fournisseurs, distributeurs, partenaires.\n2. Macro-environnement : grandes forces externes (économie, politique, droit, technologie, société, environnement).\n3. Classement : n° 1 société (macro) ; n° 2 droit (macro) ; n° 3 fournisseur télécom (micro) ; n° 4 concurrent (micro) ; n° 5 partenaires/clients (micro) ; n° 6 technologie (macro).\n4. Faits micro : 3, 4 et 5, soit 3.\nRésultat : 3.',
        { placeholder: 'Entier' }
      ),
    ],
    takeaway:
      'Macro-environnement : PESTEL (forces externes générales). Microenvironnement : acteurs directs (clients, concurrents, fournisseurs…). SWOT : interne (F/f) contre externe (O/M).',
  },
  {
    id: 'st-gi-grt-312-4',
    subjectCode: 'GI-GRT 312',
    ueId: 'ue33',
    title: 'Viabilité financière d’un atelier de recyclage et plan d’action',
    topic: 'Module 2 : viabilité financière, triple performance, plan d’action en 7 éléments',
    statement:
      'Une jeune entreprise de Douala transforme des déchets plastiques en pavés. Elle prépare la dimension financière de son business plan.\n• Prix de vente : 2 500 FCFA par pavé\n• Coût variable : 1 500 FCFA par pavé\n• Charges fixes : 600 000 FCFA par mois\n\n(Rappel de méthode : la marge sur coût variable est la différence entre prix de vente et coût variable ; le seuil de rentabilité est la quantité pour laquelle le résultat est nul.)',
    questions: [
      numQ(
        'st-gi-grt-312-4-q1',
        'a)',
        'Calculer la marge sur coût variable par pavé.',
        1000,
        0,
        '1. Marge unitaire = prix de vente − coût variable.\n2. Calcul : 2 500 − 1 500 = 1 000.\nRésultat : chaque pavé vendu apporte 1 000 FCFA pour couvrir les charges fixes.',
        { unit: 'FCFA' }
      ),
      numQ(
        'st-gi-grt-312-4-q2',
        'b)',
        'Calculer le seuil de rentabilité mensuel en nombre de pavés.',
        600,
        0,
        '1. Au seuil, le résultat est nul : marge unitaire × quantité = charges fixes.\n2. Quantité = charges fixes / marge unitaire = 600 000 / 1 000 = 600.\n3. Vérification : 600 × 1 000 = 600 000 = charges fixes ✔.\nRésultat : 600 pavés par mois.',
        { unit: 'pavés' }
      ),
      numQ(
        'st-gi-grt-312-4-q3',
        'c)',
        'Calculer le chiffre d’affaires mensuel (en FCFA) au seuil de rentabilité.',
        1500000,
        0,
        '1. Chiffre d’affaires = quantité × prix de vente (avec la quantité trouvée en b).\n2. Calcul : 600 × 2 500 = 1 500 000.\n3. Contrôle : coûts totaux = 600 000 + 600 × 1 500 = 1 500 000 = chiffre d’affaires, donc résultat nul ✔.\nRésultat : 1 500 000 FCFA.',
        { unit: 'FCFA' }
      ),
      numQ(
        'st-gi-grt-312-4-q4',
        'd)',
        'Calculer le résultat mensuel (en FCFA) si l’entreprise vend 900 pavés.',
        300000,
        0,
        '1. Résultat = marge sur coût variable totale − charges fixes.\n2. Marge totale : 900 × 1 000 = 900 000.\n3. Résultat : 900 000 − 600 000 = 300 000.\nRésultat : bénéfice de 300 000 FCFA. (Vérification : 300 pavés au-delà du seuil × 1 000 = 300 000.)',
        { unit: 'FCFA' }
      ),
      choiceQ(
        'st-gi-grt-312-4-q5',
        'e)',
        'L’entreprise embauche cinq jeunes sans emploi pour trier les déchets. À quelle dimension de la triple performance durable cette décision contribue-t-elle surtout ?',
        ['Économique', 'Environnementale', 'Juridique', 'Sociale'],
        3,
        '1. Triple performance : économique (rentabilité, pérennité), sociale (emploi, inclusion), environnementale (déchets, énergie, ressources).\n2. Créer des emplois pour des personnes sans emploi relève de l’emploi et de l’inclusion.\nRésultat : performance sociale. (Le recyclage des plastiques contribue, lui, à la performance environnementale.)'
      ),
      choiceQ(
        'st-gi-grt-312-4-q6',
        'f)',
        'Dans le plan d’action en 7 éléments (Constat, Objectif, Action, Responsable, Ressources, Échéance, Indicateur), l’énoncé « suivre chaque mois le tonnage de plastique collecté » correspond à quel élément ?',
        ['Constat', 'Indicateur', 'Ressources', 'Objectif'],
        1,
        '1. L’indicateur est la mesure qui permet de suivre l’avancement et de vérifier l’atteinte de l’objectif.\n2. Un tonnage mensuel collecté est une mesure chiffrée et suivie dans le temps.\nRésultat : indicateur. (L’objectif serait par exemple « collecter 10 tonnes par mois ».)'
      ),
    ],
    takeaway:
      'Seuil de rentabilité = charges fixes / marge unitaire. Un plan d’action complet comprend 7 éléments : constat, objectif, action, responsable, ressources, échéance, indicateur. La triple performance combine économique, social et environnemental.',
  },

  // ══════════════════════════════════════════════════════════════════════════
  // GI 315 — Droit et aspects juridiques des TIC
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'st-gi315-1',
    subjectCode: 'GI 315',
    ueId: 'ue33',
    title: 'Dossier institutionnel : à qui s’adresser ?',
    topic: 'Chapitre 1 et 2 : historique des TIC au Cameroun et acteurs institutionnels',
    statement:
      'Un cabinet de conseil prépare un dossier sur le secteur des TIC au Cameroun. Il doit orienter plusieurs demandes vers l’institution compétente et reconstituer quelques repères chronologiques.',
    questions: [
      choiceQ(
        'st-gi315-1-q1',
        'a)',
        'Un opérateur privé se plaint du refus d’interconnexion opposé par un autre opérateur. Quelle institution régule la concurrence, les fréquences, l’interconnexion et les litiges entre opérateurs ?',
        ['MINFI', 'ANTIC', 'ART', 'CAMTEL'],
        2,
        '1. L’ART (Agence de Régulation des Télécommunications) est chargée de la concurrence, des fréquences, de l’interconnexion et des litiges.\n2. Le MINFI s’occupe de la tutelle financière et de la fiscalité sectorielle ; l’ANTIC de la cybersécurité et de la certification électronique ; CAMTEL est un opérateur public.\nRésultat : ART.'
      ),
      choiceQ(
        'st-gi315-1-q2',
        'b)',
        'Une entreprise veut enregistrer un nom de domaine en .cm et obtenir un certificat électronique. Quelle agence est compétente ?',
        ['ANTIC', 'ART', 'MINPOSTEL', 'MINFI'],
        0,
        '1. L’ANTIC (Agence Nationale des TIC) est compétente pour la cybersécurité, la certification électronique, les noms de domaine .cm et la veille.\nRésultat : ANTIC.'
      ),
      choiceQ(
        'st-gi315-1-q3',
        'c)',
        'Quelle institution assure la tutelle financière du secteur, sa fiscalité sectorielle et le suivi des recettes ?',
        ['ART', 'CAMTEL', 'MINFI', 'MINPOSTEL'],
        2,
        '1. Le MINFI exerce la tutelle financière, la fiscalité sectorielle et le suivi des recettes.\n2. Le MINPOSTEL élabore et met en œuvre la politique gouvernementale des postes et télécommunications.\nRésultat : MINFI.'
      ),
      choiceQ(
        'st-gi315-1-q4',
        'd)',
        'Quel acteur est l’opérateur historique public qui gère les infrastructures de transport national et les câbles sous-marins ?',
        ['CAMTEL', 'ANTIC', 'MINPOSTEL', 'ART'],
        0,
        '1. CAMTEL est l’opérateur historique public. Il gère les infrastructures de transport national et les câbles sous-marins.\nRésultat : CAMTEL. Les trois autres sont des organes de politique, de régulation ou de sécurité, pas des opérateurs.'
      ),
      numQ(
        'st-gi315-1-q5',
        'e)',
        'L’ENSPT a été créée en 1969 et la réforme de libéralisation (séparation régulateur/opérateur) date de 1998. Combien d’années séparent ces deux repères ?',
        29,
        0,
        '1. Écart = 1998 − 1969.\n2. Calcul : 1998 − 1969 = 29.\nRésultat : 29 ans entre la création de l’ENSPT et la libéralisation du secteur.',
        { unit: 'ans' }
      ),
      numQ(
        'st-gi315-1-q6',
        'f)',
        'En quelle année a été créé le MINPTT ?',
        1987,
        0,
        '1. Repères du cours : ENSPT en 1969, MINPTT en 1987, réforme de libéralisation en 1998.\n2. Contrôle de cohérence : 1969 < 1987 < 1998, ce qui respecte l’ordre chronologique du secteur.\nRésultat : 1987.',
        { placeholder: 'Année' }
      ),
    ],
    takeaway:
      'MINPOSTEL = politique ; MINFI = finances ; ART = régulation (concurrence, fréquences, interconnexion) ; ANTIC = cybersécurité, certification, .cm ; CAMTEL = opérateur public. Repères : 1969, 1987, 1998.',
  },
  {
    id: 'st-gi315-2',
    subjectCode: 'GI 315',
    ueId: 'ue33',
    title: 'Régimes d’accès aux réseaux et service universel',
    topic: 'Chapitre 2 : autorisation, déclaration, FST et FSDA',
    statement:
      'Trois projets sont soumis à un avocat spécialisé en droit des communications électroniques :\n• Projet 1 : un opérateur privé veut déployer un réseau mobile ouvert au public sur l’ensemble du pays.\n• Projet 2 : une PME veut installer un réseau interne indépendant de 120 m, avec un débit de 5 Mbps.\n• Projet 3 : une entreprise de 410 m de réseau indépendant sur un campus demande quel régime appliquer.\n\nOn applique les seuils présentés dans le cours.',
    questions: [
      choiceQ(
        'st-gi315-2-q1',
        'a)',
        'Quel régime s’applique au projet 1 ?',
        [
          'Une déclaration simple',
          'Une absence totale de formalité',
          'Une concession ou autorisation avec cahier des charges',
          'Une simple information du MINFI',
        ],
        2,
        '1. Pour les réseaux ouverts au public ou à grande échelle, le cours impose une concession / autorisation, avec des exigences strictes et un cahier des charges.\n2. Un réseau mobile national ouvert au public entre dans cette catégorie.\nRésultat : concession ou autorisation avec cahier des charges.'
      ),
      choiceQ(
        'st-gi315-2-q2',
        'b)',
        'Quel régime s’applique au projet 2 (réseau indépendant de 120 m, débit de 5 Mbps) ?',
        [
          'La déclaration simple',
          'La concession',
          'L’autorisation avec cahier des charges',
          'Le régime du FST',
        ],
        0,
        '1. La déclaration simple vise les réseaux indépendants de petite taille qui respectent les seuils (moins de 300 m ou débit inférieur à 10 Mbps, selon les cas réglementaires).\n2. Ici 120 m < 300 m et 5 Mbps < 10 Mbps : les deux seuils sont respectés.\nRésultat : déclaration simple.'
      ),
      numQ(
        'st-gi315-2-q3',
        'c)',
        'Quel est le seuil de longueur, en mètres, cité dans le cours pour la déclaration simple d’un réseau indépendant ?',
        300,
        0,
        '1. Le cours indique, pour la déclaration simple, un seuil de moins de 300 m (ou un débit inférieur à 10 Mbps selon les cas réglementaires).\nRésultat : 300 m.',
        { unit: 'm' }
      ),
      numQ(
        'st-gi315-2-q4',
        'd)',
        'Le réseau indépendant du projet 3 mesure 410 m. De combien de mètres dépasse-t-il le seuil de longueur de la déclaration simple ?',
        110,
        0,
        '1. Dépassement = longueur du réseau − seuil.\n2. Calcul : 410 − 300 = 110.\nRésultat : 110 m au-dessus du seuil de 300 m. Le critère de longueur n’est donc pas respecté : la déclaration simple ne peut pas s’appliquer sur cette base.',
        { unit: 'm' }
      ),
      choiceQ(
        'st-gi315-2-q5',
        'e)',
        'Que signifie le sigle FST, fonds destiné à financer l’accès universel en zones défavorisées ?',
        [
          'Fonds Spécial des Télécommunications',
          'Fonds de Sécurité des Transmissions',
          'Fonds de Soutien aux Technologies',
          'Fonds Social des Télécentres',
        ],
        0,
        '1. FST = Fonds Spécial des Télécommunications.\n2. Avec le FSDA, il finance l’accès universel et le développement des activités électroniques dans les zones défavorisées.\nRésultat : Fonds Spécial des Télécommunications.'
      ),
      choiceQ(
        'st-gi315-2-q6',
        'f)',
        'Un opérateur conteste le tarif d’interconnexion facturé par un concurrent. Quelle autorité règle ce type de litige ?',
        ['ANTIC', 'ART', 'CAMTEL', 'MINFI'],
        1,
        '1. Les litiges d’interconnexion relèvent de la régulation du secteur, c’est-à-dire de l’ART.\n2. L’ANTIC traite la cybersécurité et la certification électronique ; le MINFI la fiscalité.\nRésultat : ART.'
      ),
    ],
    takeaway:
      'Réseau ouvert au public ou à grande échelle : concession / autorisation. Petit réseau indépendant dans les seuils : déclaration simple. FST et FSDA financent l’accès universel en zones défavorisées.',
  },
  {
    id: 'st-gi315-3',
    subjectCode: 'GI 315',
    ueId: 'ue33',
    title: 'Rétractation du consommateur et recours contentieux',
    topic: 'Chapitre 3 : loi-cadre 2011/012, article 30 de la loi 2010/012, recours gracieux préalable',
    statement:
      'Deux consommateurs veulent renoncer à leur achat.\n• Situation 1 : Mme Ngo a commandé un téléphone en ligne. Elle invoque l’article 30 de la loi n° 2010/012 sur le commerce électronique. Elle a reçu le colis il y a 5 jours ouvrables.\n• Situation 2 : M. Fotso invoque la loi-cadre n° 2011/012 portant protection du consommateur au Cameroun. Il a reçu son produit il y a 10 jours.\n\nPar ailleurs, un opérateur souhaite contester une décision du régulateur devant le juge administratif.',
    questions: [
      choiceQ(
        'st-gi315-3-q1',
        'a)',
        'Quel texte prévoit un délai de rétractation de 14 jours ?',
        [
          'L’article 30 de la loi n° 2010/012 sur le commerce électronique',
          'La loi-cadre n° 2011/012 portant protection du consommateur',
          'Le recours gracieux préalable',
          'Une directive CEMAC sur les noms de domaine',
        ],
        1,
        '1. Le cours rappelle que la loi-cadre n° 2011/012 portant protection du consommateur prévoit un délai de rétractation de 14 jours.\n2. L’article 30 de la loi 2010/012 sur le commerce électronique prévoit un autre délai (7 jours ouvrables à réception physique).\nRésultat : la loi-cadre n° 2011/012.'
      ),
      numQ(
        'st-gi315-3-q2',
        'b)',
        'Quel est le délai de rétractation, en jours ouvrables, prévu par l’article 30 de la loi n° 2010/012 sur le commerce électronique à réception physique du produit ?',
        7,
        0,
        '1. L’article 30 de la loi n° 2010/012 prévoit 7 jours ouvrables à compter de la réception physique.\nRésultat : 7 jours ouvrables. À ne pas confondre avec les 14 jours de la loi-cadre sur la protection du consommateur.',
        { unit: 'jours ouvrables' }
      ),
      numQ(
        'st-gi315-3-q3',
        'c)',
        'Situation 1 : Mme Ngo a reçu son colis il y a 5 jours ouvrables. Combien de jours ouvrables lui reste-t-il pour se rétracter ?',
        2,
        0,
        '1. Délai de l’article 30 : 7 jours ouvrables.\n2. Jours déjà écoulés : 5.\n3. Calcul : 7 − 5 = 2.\nRésultat : il lui reste 2 jours ouvrables.',
        { unit: 'jours ouvrables' }
      ),
      numQ(
        'st-gi315-3-q4',
        'd)',
        'Situation 2 : M. Fotso a reçu son produit il y a 10 jours. Combien de jours lui reste-t-il pour se rétracter selon la loi-cadre ?',
        4,
        0,
        '1. Délai de la loi-cadre n° 2011/012 : 14 jours.\n2. Jours déjà écoulés : 10.\n3. Calcul : 14 − 10 = 4.\nRésultat : il lui reste 4 jours. Il est encore dans le délai.',
        { unit: 'jours' }
      ),
      choiceQ(
        'st-gi315-3-q5',
        'e)',
        'Avant de saisir le juge administratif contre la décision du régulateur, quelle étape préalable est obligatoire ?',
        [
          'Une médiation devant le MINFI',
          'Un arbitrage devant l’ANTIC',
          'Le recours gracieux préalable (RGP)',
          'Une déclaration simple auprès de CAMTEL',
        ],
        2,
        '1. Avant tout recours contentieux devant le juge administratif contre une décision de l’administration ou du régulateur, le recours gracieux préalable est obligatoire.\n2. Il consiste à demander d’abord à l’auteur de la décision de la revoir.\nRésultat : le recours gracieux préalable (RGP).'
      ),
      choiceQ(
        'st-gi315-3-q6',
        'f)',
        'Un commerçant affiche « rétractation sous 14 jours » en citant l’article 30 de la loi n° 2010/012. Quelle est la bonne analyse ?',
        [
          'C’est exact : l’article 30 prévoit bien 14 jours pour toute vente.',
          'C’est inexact : l’article 30 prévoit 7 jours ouvrables ; les 14 jours viennent de la loi-cadre 2011/012.',
          'C’est exact, car 7 jours ouvrables équivalent à 14 jours calendaires dans tous les cas.',
          'C’est inexact : aucun délai de rétractation n’existe au Cameroun.',
        ],
        1,
        '1. Article 30 de la loi n° 2010/012 (commerce électronique) : 7 jours ouvrables à réception physique.\n2. Loi-cadre n° 2011/012 (protection du consommateur) : 14 jours.\n3. Le commerçant attribue donc le mauvais délai au mauvais texte ; il faut distinguer les deux sources.\nRésultat : l’affirmation est inexacte (confusion entre les deux textes).'
      ),
    ],
    takeaway:
      'Loi-cadre 2011/012 : 14 jours. Article 30 de la loi 2010/012 (commerce électronique) : 7 jours ouvrables à réception physique. Contester une décision administrative impose d’abord le recours gracieux préalable.',
  },
  {
    id: 'st-gi315-4',
    subjectCode: 'GI 315',
    ueId: 'ue33',
    title: 'Logiciel créé par un salarié, éthique et sources du droit',
    topic: 'Chapitres 1 et 3 : droit d’auteur, créations des salariés, éthique et droit, sources internes et externes',
    statement:
      'Ismaël, développeur salarié d’une société de services informatiques, crée un logiciel de gestion de stock dans l’exercice de ses fonctions et sur instructions de son employeur. Le logiciel comprend un code source, un code objet et une documentation. Un client demande par ailleurs si l’algorithme de tri utilisé, présenté comme simple idée de méthode, peut être protégé.',
    questions: [
      numQ(
        'st-gi315-4-q1',
        'a)',
        'Le cours indique que les droits d’auteur protègent la forme originale d’un logiciel. Combien d’éléments sont cités (code source, code objet, …) ?',
        3,
        0,
        '1. Le cours cite : (1) le code source, (2) le code objet, (3) la documentation.\nRésultat : 3 éléments protégés par le droit d’auteur.',
        { placeholder: 'Entier' }
      ),
      choiceQ(
        'st-gi315-4-q2',
        'b)',
        'Le client demande si l’algorithme de tri, simple idée de méthode, est protégé par le droit d’auteur. Quelle est la bonne réponse ?',
        [
          'Oui, toute idée de programmation est protégée automatiquement.',
          'Oui, mais seulement si l’algorithme est publié en ligne.',
          'Non : le droit d’auteur protège la forme originale, pas les idées ou algorithmes nus.',
          'Non, car seul le code objet est protégé.',
        ],
        2,
        '1. Le droit d’auteur protège la forme originale du logiciel (code source, code objet, documentation).\n2. Il ne protège pas les idées ni les algorithmes nus.\nRésultat : l’algorithme présenté comme simple idée n’est pas protégé en tant que tel. Seule son expression sous forme de code l’est.'
      ),
      choiceQ(
        'st-gi315-4-q3',
        'c)',
        'Ismaël a créé le logiciel dans l’exercice de ses fonctions. À qui reviennent en principe les droits patrimoniaux ?',
        [
          'À Ismaël seul',
          'Au client final uniquement',
          'À l’employeur',
          'À l’État',
        ],
        2,
        '1. Pour une création réalisée par un salarié dans l’exercice de ses fonctions ou sur instructions de l’employeur, les droits patrimoniaux reviennent en principe à l’employeur.\nRésultat : l’employeur.'
      ),
      choiceQ(
        'st-gi315-4-q4',
        'd)',
        'Dans cette même situation, qui conserve les droits moraux sur le logiciel ?',
        [
          'Le salarié, Ismaël',
          'L’employeur',
          'Le client final',
          'Personne : les droits moraux disparaissent',
        ],
        0,
        '1. Dans le régime des créations de salarié, l’employeur reçoit les droits patrimoniaux, mais le salarié conserve ses droits moraux.\nRésultat : Ismaël, le salarié.'
      ),
      choiceQ(
        'st-gi315-4-q5',
        'e)',
        'Le cabinet cite la Convention de Malabo dans son analyse. De quel type de source du droit des TIC s’agit-il ?',
        [
          'Une source interne : une loi nationale',
          'Une source interne : la jurisprudence',
          'Une source interne : un arrêté ministériel',
          'Une source externe ou internationale',
        ],
        3,
        '1. Sources internes : Constitution, lois, décrets, arrêtés, jurisprudence.\n2. Sources externes ou internationales : CADHP, Convention de Malabo (Union africaine), directives CEMAC, règlements UIT.\nRésultat : la Convention de Malabo est une source externe ou internationale.'
      ),
      choiceQ(
        'st-gi315-4-q6',
        'f)',
        'Une entreprise respecte toutes les obligations légales mais utilise les données de ses clients d’une façon que beaucoup jugent contraire aux valeurs morales. Quelle phrase distingue correctement éthique et droit ?',
        [
          'Le droit relève de la conscience volontaire ; l’éthique est sanctionnée par la puissance publique.',
          'L’éthique et le droit sont identiques : ce qui est légal est toujours éthique.',
          'L’éthique relève de valeurs morales et de la conscience ; le droit repose sur des règles obligatoires sanctionnées par la puissance publique.',
          'Seul le droit comporte des valeurs ; l’éthique ne concerne que les entreprises.',
        ],
        2,
        '1. Éthique : valeurs morales et conscience volontaire, sans sanction publique obligatoire.\n2. Droit : règles obligatoires sanctionnées par la puissance publique.\n3. Un comportement peut être légal mais contestable sur le plan éthique, ce qui montre que les deux notions ne se confondent pas.\nRésultat : la définition correcte est la troisième.'
      ),
    ],
    takeaway:
      'Le droit d’auteur protège la forme (code source, code objet, documentation), pas l’idée nue. Création de salarié en mission : droits patrimoniaux à l’employeur, droits moraux au salarié.',
  },

  // ══════════════════════════════════════════════════════════════════════════
  // GI 333 — Statistique et probabilité
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'st-gi333-1',
    subjectCode: 'GI 333',
    ueId: 'ue33',
    title: 'Série statistique groupée en classes : position et dispersion',
    topic: 'Chapitres 2 et 4 : fréquences, cumuls, moyenne, médiane, variance, coefficient de variation',
    statement:
      'Un administrateur réseau relève le temps de connexion quotidien (en minutes) de N = 40 étudiants. Les résultats sont regroupés en classes. Pour les calculs, on utilise le centre de chaque classe.',
    context:
      'Classe (min)    Effectif nᵢ    Centre cᵢ\n' +
      '───────────────────────────────────────\n' +
      '[ 0 ; 20 [         4            10\n' +
      '[20 ; 40 [        10            30\n' +
      '[40 ; 60 [        14            50\n' +
      '[60 ; 80 [         8            70\n' +
      '[80 ; 100[         4            90\n' +
      '───────────────────────────────────────\n' +
      'Total             40',
    questions: [
      numQ(
        'st-gi333-1-q1',
        'a)',
        'Calculer la fréquence fᵢ de la classe [40 ; 60[ (écrire la valeur décimale).',
        0.35,
        0.001,
        '1. Définition : la fréquence d’une classe est la part de l’effectif total qu’elle représente, fᵢ = nᵢ / N.\n2. Lecture du tableau : pour la classe [40 ; 60[, nᵢ = 14 ; l’effectif total est N = 40.\n3. Calcul : f = 14 / 40 = 0,35.\n4. Contrôle : la somme des fréquences de toutes les classes doit valoir 1 (4 + 10 + 14 + 8 + 4 = 40 et 40 / 40 = 1).\nRésultat : 0,35, soit 35 % des étudiants.',
        { placeholder: 'Ex. 0,25' }
      ),
      numQ(
        'st-gi333-1-q2',
        'b)',
        'Calculer l’effectif cumulé croissant de la classe [40 ; 60[ (nombre d’étudiants dont le temps est inférieur à 60 min).',
        28,
        0,
        '1. L’effectif cumulé croissant additionne les effectifs des classes jusqu’à celle considérée.\n2. Calcul : 4 + 10 + 14 = 28.\nRésultat : 28 étudiants se connectent moins de 60 minutes par jour.',
        { unit: 'étudiants' }
      ),
      numQ(
        'st-gi333-1-q3',
        'c)',
        'Calculer la moyenne x̄ du temps de connexion, en minutes.',
        49,
        0.01,
        '1. Formule : x̄ = (1/N) Σ nᵢ cᵢ.\n2. Produits : 4 × 10 = 40 ; 10 × 30 = 300 ; 14 × 50 = 700 ; 8 × 70 = 560 ; 4 × 90 = 360.\n3. Somme : 40 + 300 + 700 + 560 + 360 = 1 960.\n4. Division : 1 960 / 40 = 49.\nRésultat : x̄ = 49 min.',
        { unit: 'min' }
      ),
      numQ(
        'st-gi333-1-q4',
        'd)',
        'Calculer la variance σ² (en min²) avec la formule σ² = (1/N) Σ nᵢ cᵢ² − x̄², avec x̄ = 49.',
        499,
        0.01,
        '1. Carrés des centres : 10² = 100 ; 30² = 900 ; 50² = 2 500 ; 70² = 4 900 ; 90² = 8 100.\n2. Produits nᵢ cᵢ² : 4 × 100 = 400 ; 10 × 900 = 9 000 ; 14 × 2 500 = 35 000 ; 8 × 4 900 = 39 200 ; 4 × 8 100 = 32 400.\n3. Somme : 400 + 9 000 + 35 000 + 39 200 + 32 400 = 116 000.\n4. Moyenne des carrés : 116 000 / 40 = 2 900.\n5. Variance : 2 900 − 49² = 2 900 − 2 401 = 499.\nRésultat : σ² = 499 min².',
        { unit: 'min²' }
      ),
      numQ(
        'st-gi333-1-q5',
        'e)',
        'Déterminer la médiane par interpolation linéaire. Arrondir à 0,01 min.',
        48.57,
        0.01,
        '1. N/2 = 20 : la médiane est la valeur qui laisse 20 individus de chaque côté.\n2. Effectifs cumulés croissants : 4 ([0 ; 20[), 14 ([20 ; 40[), 28 ([40 ; 60[). Le seuil 20 est atteint dans [40 ; 60[.\n3. Interpolation : Me = 40 + (20 − 14) / (28 − 14) × 20 = 40 + (6 / 14) × 20.\n4. Calcul : (6 / 14) × 20 = 8,5714 ; Me = 48,5714.\nRésultat : Me ≈ 48,57 min (proche de la moyenne 49, signe d’une distribution presque symétrique).',
        { unit: 'min' }
      ),
      numQ(
        'st-gi333-1-q6',
        'f)',
        'Calculer le coefficient de variation CV = σ / x̄ en pourcentage, arrondi au dixième (on utilise σ² = 499 et x̄ = 49).',
        45.6,
        0.1,
        '1. Écart-type : σ = √499 ≈ 22,338.\n2. Coefficient de variation : CV = σ / x̄ = 22,338 / 49 ≈ 0,4559.\n3. En pourcentage : 45,59 %, soit 45,6 % au dixième.\nRésultat : CV ≈ 45,6 %. La dispersion est forte : l’écart-type vaut près de la moitié de la moyenne.',
        { unit: '%' }
      ),
    ],
    takeaway:
      'Série en classes : on travaille avec les centres. Moyenne = Σ nᵢ cᵢ / N ; variance = moyenne des carrés − carré de la moyenne ; médiane par interpolation dans la classe où l’effectif cumulé atteint N/2.',
  },
  {
    id: 'st-gi333-2',
    subjectCode: 'GI 333',
    ueId: 'ue33',
    title: 'Régression linéaire : révisions et notes',
    topic: 'Chapitre 5 : covariance, corrélation, droite des moindres carrés',
    statement:
      'Pour cinq étudiants, on relève le nombre d’heures de révision par semaine (x) et la note obtenue à l’examen sur 20 (y). On cherche la droite de régression de y en x : ŷ = β₁ x + β₀.',
    context:
      'Étudiant      1    2    3    4    5\n' +
      'x (heures)    1    2    3    4    5\n' +
      'y (note)      6    9   10   13   17',
    questions: [
      numQ(
        'st-gi333-2-q1',
        'a)',
        'Calculer la moyenne ȳ des notes.',
        11,
        0.001,
        '1. Somme des notes : 6 + 9 + 10 + 13 + 17 = 55.\n2. Moyenne : ȳ = 55 / 5 = 11.\nRésultat : ȳ = 11. (La moyenne des heures vaut x̄ = (1 + 2 + 3 + 4 + 5)/5 = 3.)',
        { placeholder: 'Ex. 12' }
      ),
      numQ(
        'st-gi333-2-q2',
        'b)',
        'Calculer la covariance cov(x, y) = (1/n) Σ xᵢ yᵢ − x̄ · ȳ.',
        5.2,
        0.001,
        '1. Produits xᵢ yᵢ : 1×6 = 6 ; 2×9 = 18 ; 3×10 = 30 ; 4×13 = 52 ; 5×17 = 85.\n2. Somme : 6 + 18 + 30 + 52 + 85 = 191.\n3. (1/5) × 191 = 38,2.\n4. x̄ · ȳ = 3 × 11 = 33.\n5. cov(x, y) = 38,2 − 33 = 5,2.\nRésultat : cov(x, y) = 5,2 (positive : x et y varient dans le même sens).'
      ),
      numQ(
        'st-gi333-2-q3',
        'c)',
        'Calculer le coefficient directeur β₁ = cov(x, y) / σₓ² de la droite de régression.',
        2.6,
        0.001,
        '1. Variance de x : (1/5) Σ xᵢ² − x̄² = (1 + 4 + 9 + 16 + 25)/5 − 3² = 55/5 − 9 = 11 − 9 = 2.\n2. Coefficient directeur : β₁ = 5,2 / 2 = 2,6.\nRésultat : β₁ = 2,6 : une heure de révision supplémentaire fait gagner en moyenne 2,6 points sur la droite ajustée.'
      ),
      numQ(
        'st-gi333-2-q4',
        'd)',
        'Calculer l’ordonnée à l’origine β₀ = ȳ − β₁ · x̄ (avec β₁ = 2,6).',
        3.2,
        0.001,
        '1. Formule : β₀ = ȳ − β₁ x̄.\n2. Calcul : β₀ = 11 − 2,6 × 3 = 11 − 7,8 = 3,2.\nRésultat : β₀ = 3,2. La droite est ŷ = 2,6 x + 3,2 ; elle passe par le point moyen (3 ; 11) : 2,6 × 3 + 3,2 = 11 ✔.'
      ),
      numQ(
        'st-gi333-2-q5',
        'e)',
        'Avec la droite ŷ = 2,6 x + 3,2, quelle note prévoit-on pour un étudiant qui révise 6 heures par semaine ?',
        18.8,
        0.01,
        '1. Substitution : ŷ(6) = 2,6 × 6 + 3,2.\n2. 2,6 × 6 = 15,6 ; 15,6 + 3,2 = 18,8.\nRésultat : note prévue de 18,8/20. Attention : 6 h sort de l’intervalle observé (1 à 5 h), c’est une extrapolation à prendre avec prudence.',
        { unit: '/20' }
      ),
      numQ(
        'st-gi333-2-q6',
        'f)',
        'Calculer le coefficient de corrélation r = cov(x, y) / (σₓ σ_y), arrondi à 3 décimales.',
        0.983,
        0.001,
        '1. Variance de x : σₓ² = 2, donc σₓ = √2 ≈ 1,4142.\n2. Variance de y : (1/5) Σ yᵢ² − ȳ² avec Σ yᵢ² = 36 + 81 + 100 + 169 + 289 = 675, donc 675/5 − 11² = 135 − 121 = 14 ; σ_y = √14 ≈ 3,7417.\n3. Produit : σₓ σ_y = √28 ≈ 5,2915.\n4. r = 5,2 / 5,2915 ≈ 0,9827, soit 0,983.\nRésultat : r ≈ 0,983, très proche de 1 : lien linéaire fort. Corrélation n’est pas causalité : ce chiffre ne prouve pas que les révisions causent la note.',
      ),
    ],
    takeaway:
      'β₁ = cov(x, y) / σₓ² puis β₀ = ȳ − β₁ x̄ ; la droite passe par le point moyen (x̄ ; ȳ). Un r proche de ±1 indique un lien linéaire fort, mais jamais une causalité.',
  },
  {
    id: 'st-gi333-3',
    subjectCode: 'GI 333',
    ueId: 'ue33',
    title: 'Filtre anti-spam : conditionnement, Bayes et loi binomiale',
    topic: 'Chapitres 6 à 8 : probabilités conditionnelles, théorème de Bayes, indépendance, loi binomiale',
    statement:
      'Dans une messagerie, 20 % des courriels reçus sont des spams (événement S). Un filtre (événement F : « le courriel est classé comme spam ») détecte 95 % des spams et classe à tort 4 % des courriels légitimes comme spams. On a donc P(S) = 0,2 ; P(F | S) = 0,95 ; P(F | S̄) = 0,04.',
    questions: [
      numQ(
        'st-gi333-3-q1',
        'a)',
        'Calculer P(S ∩ F), la probabilité qu’un courriel soit un spam classé comme spam.',
        0.19,
        0.0005,
        '1. Formule des probabilités composées : P(S ∩ F) = P(F | S) × P(S) (on commence par « être un spam », puis « être détecté »).\n2. Données de l’énoncé : P(S) = 0,2 et P(F | S) = 0,95.\n3. Calcul : 0,95 × 0,2 = 0,19.\nRésultat : P(S ∩ F) = 0,19, soit 19 % de tous les courriels reçus (spams correctement détectés).',
        { placeholder: 'Valeur décimale' }
      ),
      numQ(
        'st-gi333-3-q2',
        'b)',
        'Calculer P(F), la probabilité qu’un courriel soit classé comme spam par le filtre.',
        0.222,
        0.0005,
        '1. Formule des probabilités totales : P(F) = P(F | S) P(S) + P(F | S̄) P(S̄).\n2. P(S̄) = 1 − 0,2 = 0,8.\n3. Calcul : 0,95 × 0,2 + 0,04 × 0,8 = 0,19 + 0,032 = 0,222.\nRésultat : P(F) = 0,222.',
        { placeholder: 'Valeur décimale' }
      ),
      numQ(
        'st-gi333-3-q3',
        'c)',
        'Un courriel est classé comme spam. Quelle est la probabilité qu’il en soit réellement un, P(S | F) ? Arrondir à 3 décimales.',
        0.856,
        0.001,
        '1. Théorème de Bayes : P(S | F) = P(F | S) P(S) / P(F).\n2. Numérateur : 0,95 × 0,2 = 0,19. Dénominateur : P(F) = 0,222 (question b).\n3. Calcul : 0,19 / 0,222 = 0,85586…\nRésultat : P(S | F) ≈ 0,856. Environ 14,4 % des courriels classés spam sont en réalité légitimes. Piège : ne pas confondre P(S | F) avec P(F | S) = 0,95.',
        { placeholder: 'Valeur décimale' }
      ),
      choiceQ(
        'st-gi333-3-q4',
        'd)',
        'Les événements S et F sont-ils indépendants ?',
        [
          'Indépendants, car P(F | S) = 0,95 est proche de 1.',
          'Non indépendants : P(S ∩ F) = 0,19 diffère de P(S) × P(F) = 0,0444.',
          'Indépendants, car P(S) + P(F) < 1.',
          'Non indépendants, car S et F sont incompatibles.',
        ],
        1,
        '1. Critère du cours : A et B sont indépendants si P(A ∩ B) = P(A) × P(B).\n2. Ici P(S) × P(F) = 0,2 × 0,222 = 0,0444, alors que P(S ∩ F) = 0,19.\n3. Les deux valeurs diffèrent : S et F ne sont pas indépendants (heureusement, sinon le filtre ne servirait à rien).\n4. Ils ne sont pas incompatibles non plus : P(S ∩ F) = 0,19 ≠ 0.\nRésultat : non indépendants.'
      ),
      numQ(
        'st-gi333-3-q5',
        'e)',
        'On reçoit 4 courriels, supposés indépendants, chacun ayant la probabilité 0,222 d’être classé spam. Soit X le nombre de courriels classés spam, X ~ B(4 ; 0,222). Calculer P(X = 0), arrondi à 3 décimales.',
        0.366,
        0.001,
        '1. Loi binomiale : P(X = k) = C(n, k) pᵏ (1 − p)ⁿ⁻ᵏ.\n2. Pour k = 0 : C(4, 0) = 1 et p⁰ = 1, donc P(X = 0) = (1 − 0,222)⁴ = 0,778⁴.\n3. 0,778² = 0,605284 ; 0,605284² = 0,36637.\nRésultat : P(X = 0) ≈ 0,366.',
        { placeholder: 'Valeur décimale' }
      ),
      numQ(
        'st-gi333-3-q6',
        'f)',
        'Calculer la variance de X ~ B(4 ; 0,222), arrondie à 3 décimales.',
        0.691,
        0.001,
        '1. Pour une loi binomiale B(n, p) : V(X) = n p (1 − p).\n2. Calcul : 4 × 0,222 × 0,778 = 0,888 × 0,778.\n3. 0,888 × 0,778 = 0,690864.\nRésultat : V(X) ≈ 0,691 (et E(X) = n p = 0,888).',
        { placeholder: 'Valeur décimale' }
      ),
    ],
    takeaway:
      'Probabilités totales pour calculer P(F), puis Bayes : P(S | F) = P(F | S) P(S) / P(F). Deux événements sont indépendants si P(A ∩ B) = P(A) P(B). Binomiale : E = np, V = np(1 − p).',
  },
  {
    id: 'st-gi333-4',
    subjectCode: 'GI 333',
    ueId: 'ue33',
    title: 'Loi normale et intervalle de confiance : temps de chargement d’une page',
    topic: 'Chapitres 8 et 10 : loi normale, table, théorème central limite, intervalle de confiance',
    statement:
      'Le temps de chargement Y (en secondes) d’une page web suit une loi normale N(μ = 2,4 ; σ² = 0,5²) : μ = 2,4 s et σ = 0,5 s. On utilise la table de la loi normale centrée réduite, avec Φ(0,5) = 0,6915 ; Φ(1) = 0,8413 ; Φ(1,2) = 0,8849 ; Φ(1,96) = 0,975.',
    questions: [
      numQ(
        'st-gi333-4-q1',
        'a)',
        'Calculer P(Y < 3). Arrondir à 4 décimales.',
        0.8849,
        0.001,
        '1. On centre et on réduit : Z = (Y − μ)/σ ~ N(0, 1).\n2. Pour Y = 3 : z = (3 − 2,4)/0,5 = 0,6/0,5 = 1,2.\n3. P(Y < 3) = Φ(1,2) = 0,8849 (lecture de table).\nRésultat : P(Y < 3) ≈ 0,8849, soit près de 88,5 % des chargements en moins de 3 s.',
        { placeholder: 'Valeur décimale' }
      ),
      numQ(
        'st-gi333-4-q2',
        'b)',
        'Calculer P(Y > 2,15). Arrondir à 4 décimales.',
        0.6915,
        0.001,
        '1. Pour Y = 2,15 : z = (2,15 − 2,4)/0,5 = −0,25/0,5 = −0,5.\n2. P(Y > 2,15) = P(Z > −0,5) = 1 − Φ(−0,5).\n3. Symétrie : Φ(−0,5) = 1 − Φ(0,5) = 1 − 0,6915 = 0,3085.\n4. Donc P(Y > 2,15) = 1 − 0,3085 = 0,6915 = Φ(0,5).\nRésultat : 0,6915.',
        { placeholder: 'Valeur décimale' }
      ),
      numQ(
        'st-gi333-4-q3',
        'c)',
        'Calculer P(1,9 < Y < 2,9). Arrondir à 4 décimales (une tolérance de 0,001 est acceptée).',
        0.6827,
        0.001,
        '1. Bornes réduites : z₁ = (1,9 − 2,4)/0,5 = −1 ; z₂ = (2,9 − 2,4)/0,5 = 1.\n2. P(−1 < Z < 1) = 2Φ(1) − 1 (symétrie du cours).\n3. Calcul : 2 × 0,8413 − 1 = 1,6826 − 1 = 0,6826.\n4. La valeur exacte vaut 0,6827 ; la lecture de table arrondie donne 0,6826.\nRésultat : environ 68,3 % des chargements sont à moins d’un écart-type de la moyenne.',
        { placeholder: 'Valeur décimale' }
      ),
      numQ(
        'st-gi333-4-q4',
        'd)',
        'On mesure n = 25 chargements indépendants : x̄ = 2,52 s, avec σ = 0,5 s connu et population gaussienne. Calculer la borne inférieure de l’intervalle de confiance à 95 % de la moyenne μ. Arrondir à 3 décimales.',
        2.324,
        0.001,
        '1. Population gaussienne, σ connu : IC = x̄ ± q(1 − α/2) × σ/√n, avec q(0,975) = 1,96.\n2. Écart-type de la moyenne : σ/√n = 0,5/√25 = 0,5/5 = 0,1.\n3. Demi-largeur : 1,96 × 0,1 = 0,196.\n4. Borne inférieure : 2,52 − 0,196 = 2,324.\nRésultat : borne inférieure = 2,324 s.',
        { unit: 's' }
      ),
      numQ(
        'st-gi333-4-q5',
        'e)',
        'Calculer la borne supérieure du même intervalle de confiance à 95 %. Arrondir à 3 décimales.',
        2.716,
        0.001,
        '1. Même demi-largeur : 0,196 (voir question précédente).\n2. Borne supérieure : x̄ + 0,196 = 2,52 + 0,196 = 2,716.\nRésultat : IC à 95 % = [2,324 ; 2,716] s. Interprétation : la méthode fournit un intervalle contenant la vraie moyenne μ dans 95 % des échantillons possibles (μ est fixe, c’est l’intervalle qui varie).',
        { unit: 's' }
      ),
      numQ(
        'st-gi333-4-q6',
        'f)',
        'Quelle taille minimale n de l’échantillon garantit une erreur absolue inférieure ou égale à 0,1 s au niveau 95 % (σ = 0,5 s) ? Répondre par un entier.',
        97,
        0,
        '1. L’erreur maximale (demi-largeur) vaut 1,96 × σ/√n. On veut 1,96 × 0,5/√n ≤ 0,1.\n2. Cela donne √n ≥ 1,96 × 0,5/0,1 = 9,8, donc n ≥ 9,8² = 96,04.\n3. n doit être un entier : on arrondit à l’entier supérieur, soit 97.\nRésultat : n = 97. Piège : arrondir à 96 donnerait une erreur de 1,96 × 0,5/√96 ≈ 0,1000 mais légèrement supérieure à 0,1, donc insuffisante.',
        { placeholder: 'Entier' }
      ),
    ],
    takeaway:
      'Loi normale : on réduit z = (y − μ)/σ puis on lit la table (symétrie Φ(−z) = 1 − Φ(z)). Intervalle de confiance de la moyenne (σ connu) : x̄ ± 1,96 σ/√n à 95 % ; la taille de l’échantillon croît comme le carré de la précision voulue.',
  },

  // GI 332 — Comptabilité et méthodes de gestion (OHADA)
  {
    id: 'st-gi332-1',
    subjectCode: 'GI 332',
    ueId: 'ue33',
    title: 'Bilan d’ouverture et détermination du capital (OHADA)',
    topic: 'Chapitre 3 : actif, passif et égalité fondamentale du bilan',
    statement:
      'Au 01/01/N, la SARL DIGI-PLUS est créée avec les éléments patrimoniaux ci-dessous (en FCFA). Le capital social reste à déterminer afin d’équilibrer le bilan d’ouverture.',
    context:
      'Terrain                      : 3 000 000\nBâtiments                    : 4 500 000\nMatériel de transport        : 2 400 000\nMatériel informatique        : 1 600 000\nMarchandises                 : 1 800 000\nClients                      :   900 000\nBanque                       : 1 500 000\nCaisse                       :   300 000\nEmprunt à long terme         : 3 200 000\nFournisseurs                 : 1 400 000\nDettes organismes sociaux    :   400 000\nCapital                      : ?',
    questions: [
      choiceQ(
        'st-gi332-1-q1',
        'a)',
        'Quelle est la nature de ce bilan établi au jour de la création ?',
        [
          'Bilan de clôture',
          'Bilan d’ouverture',
          'Balance à 6 colonnes',
          'Grand livre général',
        ],
        1,
        '1. Ce tableau présente la situation patrimoniale au 01/01/N, date de création de la SARL DIGI-PLUS.\n2. Il s’agit donc d’un bilan d’ouverture (et non d’un bilan de clôture ni d’une balance).\n3. À cette date, l’entité n’a encore réalisé aucune opération d’exploitation.\n4. Retenir : création = bilan d’ouverture ; fin d’exercice = bilan de clôture.'
      ),
      numQ(
        'st-gi332-1-q2',
        'b)',
        'Calculer le total des immobilisations (Terrain, Bâtiments, Matériel de transport, Matériel informatique).',
        11500000,
        0,
        '1. Les immobilisations regroupent les biens durables destinés à rester dans l’entité.\n2. Somme : 3 000 000 + 4 500 000 + 2 400 000 + 1 600 000.\n3. Calcul intermédiaire : 7 500 000 + 4 000 000 = 11 500 000.\nRésultat : 11 500 000 FCFA. Piège : ne pas inclure les marchandises (actif circulant) ni la caisse/banque (trésorerie).',
        { unit: 'FCFA' }
      ),
      numQ(
        'st-gi332-1-q3',
        'c)',
        'Calculer le Total Actif (total des biens et créances).',
        16000000,
        0,
        '1. Total Actif = Immobilisations + Actif circulant + Trésorerie.\n2. Actif circulant et trésorerie : 1 800 000 + 900 000 + 1 500 000 + 300 000 = 4 500 000.\n3. Total Actif = 11 500 000 + 4 500 000 = 16 000 000.\nRésultat : 16 000 000 FCFA. Piège : les clients sont une créance (actif), à ne pas confondre avec les fournisseurs (dettes au passif).',
        { unit: 'FCFA' }
      ),
      numQ(
        'st-gi332-1-q4',
        'd)',
        'Calculer le total des dettes envers les tiers (Emprunt, Fournisseurs, Organismes sociaux).',
        5000000,
        0,
        '1. Les dettes figurent au passif et constituent des ressources externes.\n2. Somme : 3 200 000 + 1 400 000 + 400 000.\n3. Calcul intermédiaire : 4 600 000 + 400 000 = 5 000 000.\nRésultat : 5 000 000 FCFA. Vérification : chaque poste représente une obligation de payer envers un tiers.',
        { unit: 'FCFA' }
      ),
      numQ(
        'st-gi332-1-q5',
        'e)',
        'Déterminer le montant du Capital social qui équilibre le bilan d’ouverture.',
        11000000,
        0,
        '1. Égalité fondamentale du bilan : Total Actif = Total Passif.\n2. À l’ouverture, Total Passif = Capital + Dettes (sans résultat).\n3. Donc Capital = Total Actif − Total Dettes = 16 000 000 − 5 000 000 = 11 000 000.\nRésultat : 11 000 000 FCFA. Contrôle : 11 000 000 + 5 000 000 = 16 000 000 = Total Actif.',
        { unit: 'FCFA' }
      ),
      numQ(
        'st-gi332-1-q6',
        'f)',
        'Quel est le montant du résultat dans un bilan d’ouverture ?',
        0,
        0,
        '1. Le résultat traduit le profit ou la perte généré par les opérations d’un exercice écoulé.\n2. À la création de l’entité (bilan d’ouverture), aucune activité n’a encore eu lieu.\n3. Le résultat est donc obligatoirement nul (0 FCFA) ; il n’apparaîtra qu’au premier bilan de clôture.\nRésultat : 0 FCFA.',
        { unit: 'FCFA' }
      ),
    ],
    takeaway:
      'Pour tout bilan d’ouverture : Total Actif = Total Passif, résultat = 0 et Capital = Total Biens (Actif) − Total Dettes.',
  },
  {
    id: 'st-gi332-2',
    subjectCode: 'GI 332',
    ueId: 'ue33',
    title: 'Résultat et situation nette par deux méthodes',
    topic: 'Chapitre 3 : variation des postes du bilan et patrimoine net',
    statement:
      'À la fin de l’exercice, les Éts HORIZON communiquent les postes suivants (en FCFA) afin d’établir leur bilan de clôture et d’évaluer leur situation nette.',
    context:
      'Construction  :  8 000 000      Capital       : 10 500 000\nMatériel      :  2 500 000      Emprunt       :  4 000 000\nMarchandises  :  3 100 000      Fournisseurs  :  1 200 000\nClients       :  1 150 000\nBanque        :  1 800 000\nCaisse        :    450 000',
    questions: [
      numQ(
        'st-gi332-2-q1',
        'a)',
        'Calculer le Total des biens et créances (Total Actif).',
        17000000,
        0,
        '1. Postes d’actif : Construction, Matériel, Marchandises, Clients, Banque et Caisse.\n2. Calcul : 8 000 000 + 2 500 000 + 3 100 000 + 1 150 000 + 1 800 000 + 450 000.\n3. Regroupement : (8 000 000 + 2 500 000 = 10 500 000) + (3 100 000 + 1 150 000 = 4 250 000) + (1 800 000 + 450 000 = 2 250 000) = 17 000 000.\nRésultat : 17 000 000 FCFA.',
        { unit: 'FCFA' }
      ),
      numQ(
        'st-gi332-2-q2',
        'b)',
        'Calculer le total des dettes (hors capital).',
        5200000,
        0,
        '1. Les dettes envers les tiers comprennent l’Emprunt et les Fournisseurs.\n2. Calcul : 4 000 000 + 1 200 000 = 5 200 000.\n3. Le capital (10 500 000) relève des capitaux propres, jamais des dettes envers les tiers.\nRésultat : 5 200 000 FCFA.',
        { unit: 'FCFA' }
      ),
      numQ(
        'st-gi332-2-q3',
        'c)',
        'Calculer le résultat de l’exercice avec la formule Résultat = Total Biens − (Capital + Dettes).',
        1300000,
        0,
        '1. Capital + Dettes = 10 500 000 + 5 200 000 = 15 700 000.\n2. Résultat = Total Biens − (Capital + Dettes) = 17 000 000 − 15 700 000.\n3. On obtient +1 300 000 FCFA.\nRésultat : 1 300 000 FCFA. Contrôle : au passif, 10 500 000 + 1 300 000 + 5 200 000 = 17 000 000 = Total Actif.',
        { unit: 'FCFA' }
      ),
      choiceQ(
        'st-gi332-2-q4',
        'd)',
        'Comment interpréter et inscrire ce résultat au bilan ?',
        [
          'Perte au débit de la caisse',
          'Bénéfice au passif avec +',
          'Perte au passif avec −',
          'Bénéfice à l’actif immobilisé',
        ],
        1,
        '1. Le résultat vaut +1 300 000 FCFA (> 0) : il s’agit donc d’un bénéfice (profit).\n2. En comptabilité OHADA, le résultat s’inscrit au passif dans les capitaux propres.\n3. Un bénéfice s’y ajoute avec le signe +, alors qu’une perte s’y retranche avec le signe −.\nRésultat : bénéfice inscrit au passif avec un signe +.'
      ),
      numQ(
        'st-gi332-2-q5',
        'e)',
        'Calculer la situation nette par la méthode patrimoniale : S.N. = Biens − Dettes.',
        11800000,
        0,
        '1. Formule du cours : Situation Nette (S.N.) = Biens − Dettes (en dehors du capital).\n2. Substitution : 17 000 000 − 5 200 000.\n3. Calcul : 11 800 000 FCFA.\nRésultat : 11 800 000 FCFA. Cette somme mesure la valeur nette appartenant aux propriétaires.',
        { unit: 'FCFA' }
      ),
      choiceQ(
        'st-gi332-2-q6',
        'f)',
        'Quelle seconde formule confirme exactement la situation nette ?',
        [
          'Capital − Dettes = 5 300 000',
          'Biens + Dettes = 22 200 000',
          'Capital + Résultat = 11 800 000',
          'Dettes + Résultat = 6 500 000',
        ],
        2,
        '1. Seconde formule du cours : Situation Nette = Capital ± Résultat.\n2. Comme le résultat est un bénéfice (+1 300 000), on additionne : 10 500 000 + 1 300 000 = 11 800 000 FCFA.\n3. Les deux méthodes donnent strictement le même montant (11 800 000 FCFA), ce qui valide la justesse du bilan.'
      ),
    ],
    takeaway:
      'Toujours vérifier la situation nette par les deux méthodes : Biens − Dettes (hors capital) = Capital ± Résultat.',
  },
  {
    id: 'st-gi332-3',
    subjectCode: 'GI 332',
    ueId: 'ue33',
    title: 'Acquisition d’un fonds de commerce et règlement mixte',
    topic: 'Chapitre 3 : reprise d’actif/passif et comptes 1682 / 484',
    statement:
      'Le 01/01/N, la société ALPHA acquiert le fonds de commerce de l’entité BETA (valeurs en FCFA). ALPHA remet le jour même un chèque bancaire représentant les 3/4 de la valeur nette du fonds et s’engage à payer le reste à crédit sans billets de fonds.',
    context:
      'Terrain                  : 1 200 000\nMatériel de transport    : 2 800 000\nMobilier de bureau       :   900 000\nMarchandises             : 1 500 000\nCréances clients reprises:   800 000\nDettes fournisseurs      : 1 600 000\nDettes fiscales          :   400 000',
    questions: [
      numQ(
        'st-gi332-3-q1',
        'a)',
        'Calculer le total des éléments d’actif repris (biens et créances).',
        7200000,
        0,
        '1. Actifs repris : Terrain, Matériel de transport, Mobilier, Marchandises et Créances clients.\n2. Somme : 1 200 000 + 2 800 000 + 900 000 + 1 500 000 + 800 000.\n3. Regroupement : 4 000 000 + 2 400 000 + 800 000 = 7 200 000.\nRésultat : 7 200 000 FCFA.',
        { unit: 'FCFA' }
      ),
      numQ(
        'st-gi332-3-q2',
        'b)',
        'Calculer le total des dettes reprises par la société ALPHA.',
        2000000,
        0,
        '1. Dettes reprises : dettes fournisseurs et dettes fiscales.\n2. Somme : 1 600 000 + 400 000 = 2 000 000.\n3. Piège : les créances clients (800 000) sont un droit à encaisser (actif), jamais une dette.',
        { unit: 'FCFA' }
      ),
      numQ(
        'st-gi332-3-q3',
        'c)',
        'Déterminer la valeur nette du fonds de commerce (montant dû au cédant BETA).',
        5200000,
        0,
        '1. Formule du cours : Valeur nette du fonds = Total Actif repris − Total Passif (dettes) repris.\n2. Substitution : 7 200 000 − 2 000 000 = 5 200 000.\n3. ALPHA ne paie pas les actifs bruts puisqu’elle reprend aussi la charge des dettes de BETA.\nRésultat : 5 200 000 FCFA.',
        { unit: 'FCFA' }
      ),
      numQ(
        'st-gi332-3-q4',
        'd)',
        'Calculer le montant du chèque bancaire remis au comptant (3/4 de la valeur nette).',
        3900000,
        0,
        '1. Fraction réglée immédiatement : 3/4 de 5 200 000.\n2. Un quart : 5 200 000 / 4 = 1 300 000.\n3. Trois quarts : 1 300 000 × 3 = 3 900 000.\nRésultat : 3 900 000 FCFA. Ce décaissement constitue une opération non récurrente.',
        { unit: 'FCFA' }
      ),
      numQ(
        'st-gi332-3-q5',
        'e)',
        'Calculer le montant restant dû à crédit à l’entité BETA.',
        1300000,
        0,
        '1. Solde restant dû = Valeur nette − Paiement au comptant.\n2. Substitution : 5 200 000 − 3 900 000 = 1 300 000.\n3. Contrôle : cela correspond bien à 1/4 × 5 200 000 = 1 300 000.\nRésultat : 1 300 000 FCFA.',
        { unit: 'FCFA' }
      ),
      choiceQ(
        'st-gi332-3-q6',
        'f)',
        'La partie à crédit n’étant pas matérialisée par des billets de fonds, quel compte utilise-t-on ?',
        [
          '1682',
          '4452',
          '601',
          '484',
        ],
        3,
        '1. Le chapitre 3 distingue deux cas pour la dette née d’une acquisition de fonds de commerce.\n2. Si elle est matérialisée par des billets de fonds, on utilise le compte 1682.\n3. Si elle n’est pas matérialisée par des billets de fonds, on utilise le compte 484.\nRésultat : compte 484.'
      ),
    ],
    takeaway:
      'Reprise de fonds de commerce : Valeur nette = Actifs repris − Dettes reprises ; dette à crédit = 1682 (avec billets de fonds) ou 484 (sans billets).',
  },
  {
    id: 'st-gi332-4',
    subjectCode: 'GI 332',
    ueId: 'ue33',
    title: 'Solde d’un compte Caisse et écriture d’achat avec TVA',
    topic: 'Chapitres 4 & 5 : débit/crédit, solde et livre journal (TVA 19,25 %)',
    statement:
      'On étudie deux opérations de l’entité DELTA en mars N (valeurs en FCFA) : d’abord le suivi du compte Caisse (actif), puis un achat de marchandises à crédit soumis à la TVA au taux de 19,25 %.',
    context:
      'A. Compte Caisse (mars N)\n   Solde initial débiteur        :   500 000\n   Apport en espèces             : 1 200 000\n   Vente au comptant en espèces  :   450 000\n   Achat marchandises en espèces :   700 000\n   Facture électricité (espèces) :    85 000\n   Retrait besoins personnels    :   165 000\n\nB. Le 20/03/N : achat de marchandises à crédit\n   Montant HT : 800 000 FCFA   |   TVA : 19,25 %',
    questions: [
      numQ(
        'st-gi332-4-q1',
        'a)',
        'Calculer le total des sommes portées au Débit du compte Caisse (solde initial + entrées).',
        2150000,
        0,
        '1. La Caisse est un compte d’actif : son solde initial débiteur et toutes les entrées d’espèces vont au Débit.\n2. Somme : 500 000 + 1 200 000 + 450 000.\n3. Calcul : 1 700 000 + 450 000 = 2 150 000.\nRésultat : 2 150 000 FCFA. Piège : ne pas oublier le solde initial débiteur.',
        { unit: 'FCFA' }
      ),
      numQ(
        'st-gi332-4-q2',
        'b)',
        'Calculer le total des sommes portées au Crédit du compte Caisse (sorties d’espèces).',
        950000,
        0,
        '1. Toutes les sorties d’espèces diminuent l’actif Caisse et s’inscrivent donc au Crédit.\n2. Somme : 700 000 + 85 000 + 165 000.\n3. Calcul : 85 000 + 165 000 = 250 000 ; 700 000 + 250 000 = 950 000.\nRésultat : 950 000 FCFA.',
        { unit: 'FCFA' }
      ),
      numQ(
        'st-gi332-4-q3',
        'c)',
        'Calculer le solde de clôture du compte Caisse.',
        1200000,
        0,
        '1. Formule du cours : Solde = Total fort − Total faible = Total Débit − Total Crédit.\n2. Substitution : 2 150 000 − 950 000.\n3. Calcul : 1 200 000 FCFA.\nRésultat : 1 200 000 FCFA (positif en débit, ce qui est normal pour une caisse).',
        { unit: 'FCFA' }
      ),
      choiceQ(
        'st-gi332-4-q4',
        'd)',
        'Quelle est la nature de ce solde et de quel côté s’inscrit-il à la clôture ?',
        [
          'Débiteur, inscrit au crédit',
          'Débiteur, inscrit au débit',
          'Créditeur, inscrit au débit',
          'Créditeur, inscrit au crédit',
        ],
        0,
        '1. Total Débit (2 150 000) > Total Crédit (950 000) : le solde est débiteur.\n2. À la clôture, pour égaliser les deux colonnes (Total Débit = Total Crédit = 2 150 000), on inscrit le solde du côté le plus faible.\n3. Le solde débiteur s’inscrit donc au Crédit à la clôture, puis sera repris au Débit à l’ouverture suivante.'
      ),
      numQ(
        'st-gi332-4-q5',
        'e)',
        'Pour l’achat du 20/03/N, calculer le montant de la TVA à 19,25 % débitée au compte 4452.',
        154000,
        0,
        '1. Formule : TVA = Montant HT × taux.\n2. Substitution : 800 000 × 0,1925.\n3. Calcul : 800 000 × 19,25 / 100 = 8 000 × 19,25 = 154 000.\nRésultat : 154 000 FCFA au débit du compte 4452 (État, TVA récupérable).',
        { unit: 'FCFA' }
      ),
      numQ(
        'st-gi332-4-q6',
        'f)',
        'Calculer le Net à Payer (TTC) crédité au compte fournisseur 4011.',
        954000,
        0,
        '1. Formule : Net à Payer (NAP) = Montant HT + TVA.\n2. Substitution : 800 000 + 154 000 = 954 000.\n3. Vérification partie double : Débit (601 : 800 000 + 4452 : 154 000 = 954 000) = Crédit (4011 : 954 000).\nRésultat : 954 000 FCFA.',
        { unit: 'FCFA' }
      ),
    ],
    takeaway:
      'Caisse (actif) : entrées au Débit, sorties au Crédit, solde débiteur placé au Crédit à la clôture. Journal avec TVA : 601 (HT) + 4452 (TVA 19,25 %) au Débit = 4011 (TTC) au Crédit.',
  },
];
