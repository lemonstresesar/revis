import { StarterExercise } from '../types/revision';

export const STARTERS_UE3: StarterExercise[] = [
  // ── GI 312 : Outils collaboratifs et techniques de présentation ────────────
  {
    id: 'start-gi312-1',
    subjectCode: 'GI 312',
    ueId: 'ue33',
    title: 'Formuler un désaccord avec la méthode DESC',
    context: 'Communication assertive en situation de conflit (Chap. 4, section 8).',
    prompt:
      'Un étudiant veut dire à un coéquipier qui remet ses tâches en retard : « Tu es irresponsable, tu sabotes le projet ! ». Quelle formulation respecte rigoureusement les 4 étapes de la méthode DESC (Décrire, Exprimer, Spécifier, Conclure) ?',
    placeholder: 'Sélectionnez une réponse',
    answerType: 'choice',
    choices: [
      '« Deux livrables ont été remis avec 24 h de retard cette semaine ; je suis inquiet car cela bloque l’intégration ; peux-tu nous prévenir 48 h avant l’échéance afin que l’équipe tienne la date du jury ? »',
      '« Je trouve que tu manques de sérieux ; tu devrais travailler plus vite ; sinon on te retire de l’équipe ; merci de faire attention. »',
      '« On doit éviter les conflits ; je propose un vote rapide ; respectons l’ordre du jour ; passons au point suivant. »',
      '« Ton travail est insuffisant ; je suis stressé ; il faut changer de sujet ; la réunion s’arrête ici. »',
    ],
    expectedChoice:
      '« Deux livrables ont été remis avec 24 h de retard cette semaine ; je suis inquiet car cela bloque l’intégration ; peux-tu nous prévenir 48 h avant l’échéance afin que l’équipe tienne la date du jury ? »',
    explanation:
      '1. Décrire (D) : des faits observables et neutres (« deux livrables remis avec 24 h de retard »), sans accusation sur la personne.\n2. Exprimer (E) : le ressenti et les conséquences en « je » (« je suis inquiet car cela bloque l’intégration »).\n3. Spécifier (S) : une action concrète attendue (« prévenir 48 h avant l’échéance »).\n4. Conclure (C) : le bénéfice positif pour le collectif (« tenir la date du jury »).',
  },
  {
    id: 'start-gi312-2',
    subjectCode: 'GI 312',
    ueId: 'ue33',
    title: 'Principe de sobriété d’une diapositive professionnelle',
    context: 'Conception de supports visuels efficaces (Chap. 6).',
    prompt:
      'Quelle règle centrale (formule de trois mots anglais présentée dans le chapitre 6 du cours) recommande de ne conserver sur une slide que les éléments strictement nécessaires à la compréhension du message ?',
    placeholder: 'Expression en 3 mots',
    answerType: 'text',
    acceptedTexts: ['less is more'],
    explanation:
      'Le principe « Less is More » signifie que la simplicité renforce l’efficacité : une diapositive ne doit pas être une page de rapport surchargée, mais un support visuel épuré, lisible et hiérarchisé qui met en avant l’idée essentielle tout en laissant à l’orateur le soin de développer oralement.',
  },

  // ── GI-GRT 312 : Entrepreneuriat et environnement de l’entreprise ──────────
  {
    id: 'start-gi-grt-312-1',
    subjectCode: 'GI-GRT 312',
    ueId: 'ue33',
    title: 'Estimer le chiffre d’affaires mensuel prévisionnel',
    context: 'Prévisions financières d’un projet entrepreneurial (Module 1, VII.7.5).',
    prompt:
      'Un jeune entrepreneur lance un service de livraison de repas autour du campus de Douala. Ses hypothèses commerciales sont : prix moyen de vente = 1 500 FCFA, nombre moyen de ventes par jour = 20, nombre de jours d’activité par mois = 22. Calculer à la main le chiffre d’affaires mensuel estimé en FCFA.',
    placeholder: 'Montant en FCFA',
    answerType: 'number',
    unit: 'FCFA',
    expectedNumeric: 660000,
    numericTolerance: 0,
    explanation:
      '1. Formule : CA mensuel estimé = Prix moyen de vente × Nombre de ventes/jour × Nombre de jours d’activité.\n2. Calcul intermédiaire : recettes journalières = 1 500 × 20 = 30 000 FCFA.\n3. Calcul mensuel : 30 000 × 22 = 660 000 FCFA.\nToute prévision financière d’un business plan doit ainsi découler d’hypothèses commerciales et opérationnelles explicites.',
  },
  {
    id: 'start-gi-grt-312-2',
    subjectCode: 'GI-GRT 312',
    ueId: 'ue33',
    title: 'Classer des facteurs dans la matrice SWOT',
    context: 'Diagnostic stratégique interne et externe (Module 2, IV.4.2).',
    prompt:
      'Pour une jeune entreprise de services numériques à Douala, on relève deux faits :\n(1) L’équipe fondatrice maîtrise parfaitement l’architecture logicielle Java.\n(2) Les paiements mobiles sont de plus en plus adoptés par les étudiants sur le marché.\nComment classer exactement (1) et (2) dans la matrice SWOT ?',
    placeholder: 'Sélectionnez une réponse',
    answerType: 'choice',
    choices: [
      '(1) Force (interne) et (2) Opportunité (externe).',
      '(1) Opportunité (externe) et (2) Force (interne).',
      '(1) Force (interne) et (2) Faiblesse (interne).',
      '(1) Opportunité (externe) et (2) Menace (externe).',
    ],
    expectedChoice: '(1) Force (interne) et (2) Opportunité (externe).',
    explanation:
      '1. La maîtrise technique de l’équipe fait partie de l’environnement interne (ressources et compétences contrôlées par l’entreprise) : c’est une Force.\n2. L’évolution des usages de paiement chez les clients appartient à l’environnement externe et crée un contexte favorable : c’est une Opportunité.\nUne analyse SWOT pertinente relie les forces internes aux opportunités externes.',
  },

  // ── GI 315 : Droit et aspects juridiques des TIC ───────────────────────────
  {
    id: 'start-gi315-1',
    subjectCode: 'GI 315',
    ueId: 'ue33',
    title: 'Délai légal de rétractation (Loi-cadre n° 2011/012)',
    context: 'Protection du consommateur dans le cadre juridique des TIC au Cameroun.',
    prompt:
      'Conformément à la Loi-cadre n° 2011/012 portant protection du consommateur étudiée en droit des TIC (GI 315), de combien de jours dispose le consommateur pour exercer son droit de rétractation ?',
    placeholder: 'Nombre de jours',
    answerType: 'number',
    unit: 'jours',
    expectedNumeric: 14,
    numericTolerance: 0,
    explanation:
      '1. La Loi-cadre n° 2011/012 portant protection du consommateur prévoit un délai de rétractation de 14 jours.\n2. À distinguer du régime spécifique du commerce électronique (Loi n° 2010/012, article 30, étudié en GI 343), qui fixe un délai de 7 jours ouvrables à compter de la réception physique du bien.',
  },
  {
    id: 'start-gi315-2',
    subjectCode: 'GI 315',
    ueId: 'ue33',
    title: 'Référence de la loi camerounaise sur la cybersécurité',
    context: 'Cadre législatif camerounais des TIC (textes de 2000 et 2010).',
    prompt:
      'Indiquer le numéro (format AAAA/NNN) de la loi camerounaise relative à la cybersécurité et à la cybercriminalité.',
    placeholder: 'Ex. 2010/013',
    answerType: 'text',
    acceptedTexts: ['2010/012', 'loi 2010/012', 'loi n 2010/012', '2010-012'],
    explanation:
      'La loi relative à la cybersécurité et à la cybercriminalité au Cameroun est la Loi n° 2010/012 du 21 décembre 2010.\nPour ne pas confondre les textes du cours :\n• Loi n° 2000/011 : droit d’auteur et droits voisins (protection des logiciels).\n• Loi n° 2010/012 : cybersécurité, cybercriminalité et commerce électronique.\n• Loi n° 2010/013 : communications électroniques.',
  },

  // ── GI 333 : Statistique et probabilité ────────────────────────────────────
  {
    id: 'start-gi333-1',
    subjectCode: 'GI 333',
    ueId: 'ue33',
    title: 'Probabilité d’être malade après un test positif',
    context: 'Théorème de Bayes et taux de base (Partie II).',
    prompt:
      'Une maladie touche 0,1 % de la population. Un test est positif dans 90 % des cas chez les malades et négatif dans 97 % des cas chez les personnes saines. Une personne testée positive est réellement malade avec quelle probabilité ? Répondre en pourcentage, arrondi au dixième.',
    placeholder: 'Pourcentage (ex. 12,3)',
    answerType: 'number',
    unit: '%',
    expectedNumeric: 2.9,
    numericTolerance: 0.05,
    explanation:
      '1. Hypothèses : P(H) = 0,001 (malade), P(O | H) = 0,9 et P(O | non H) = 1 − 0,97 = 0,03 (O = test positif).\n2. Probabilités totales : P(O) = 0,9 × 0,001 + 0,03 × 0,999 = 0,0009 + 0,02997 = 0,03087.\n3. Bayes : P(H | O) = 0,0009 / 0,03087 ≈ 0,0292, soit environ 2,9 %.\nLa faible prévalence (taux de base) rend la plupart des tests positifs faux : ne pas confondre P(H | O) et P(O | H).',
  },
  {
    id: 'start-gi333-2',
    subjectCode: 'GI 333',
    ueId: 'ue33',
    title: 'Variance empirique d’une série brute',
    context: 'Indicateurs de dispersion (Partie I).',
    prompt:
      'Calculer la variance empirique (division par n) de la série S = {2, 0, 6, 3, −1}.',
    placeholder: 'Valeur de la variance',
    answerType: 'number',
    expectedNumeric: 6,
    numericTolerance: 0,
    explanation:
      '1. Moyenne : x̄ = (2 + 0 + 6 + 3 − 1)/5 = 10/5 = 2.\n2. Écarts au carré : (2 − 2)² = 0, (0 − 2)² = 4, (6 − 2)² = 16, (3 − 2)² = 1, (−1 − 2)² = 9, soit une somme de 30.\n3. Variance : σ² = 30/5 = 6 (et σ = √6 ≈ 2,45).\nVérification avec σ² = moyenne des carrés − carré de la moyenne : (4 + 0 + 36 + 9 + 1)/5 − 2² = 10 − 4 = 6.',
  },
];
