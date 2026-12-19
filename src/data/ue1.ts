import type { Subject } from '../types/revision';

export const UE1_SUBJECTS: Subject[] = [
  {
    id: 'gi-321',
    code: 'GI 321',
    title: 'Programmation Orientée Objet (Java)',
    shortTitle: 'POO Java',
    ueId: 'ue31',
    ueCode: 'UE 1',
    credits: 6,
    tagline: 'JVM, types primitifs, encapsulation, héritage, polymorphisme, exceptions, généricité, collections et JDBC.',
    objectives: [
      'Comprendre la compilation Java en bytecode et son exécution par la JVM (portabilité WORA).',
      'Concevoir des classes encapsulées, distinguer == et equals(), et manipuler tableaux et packages.',
      'Appliquer héritage, polymorphisme dynamique, classes abstraites, interfaces, enum et record.',
      'Sécuriser le code avec les exceptions, les types génériques, le framework Collections, JUnit 5 et JDBC.',
    ],
    sections: [
      {
        id: 'gi321-s1',
        title: '1. Introduction à Java, JVM et cycle de développement',
        kind: 'cours',
        summary: 'Du code source .java au bytecode .class exécuté par la JVM, avec les outils du JDK et les versions LTS.',
        blocks: [
          {
            kind: 'text',
            title: 'Principe WORA (Write Once, Run Anywhere)',
            body: 'Java est un langage orienté objet fortement typé. Le compilateur javac traduit un fichier source .java en bytecode indépendant de la plateforme (.class). Ce bytecode est ensuite interprété ou compilé à la volée (JIT) par la machine virtuelle Java (JVM) propre à chaque système d’exploitation.',
          },
          {
            kind: 'table',
            title: 'Composants de l’écosystème Java',
            table: {
              headers: ['Composant', 'Rôle principal', 'Contenu clé'],
              rows: [
                ['JVM (Java Virtual Machine)', 'Exécute le bytecode .class et gère la mémoire (ramasse-miettes)', 'Interpréteur, compilateur JIT, Garbage Collector'],
                ['JRE (Java Runtime Environment)', 'Environnement minimal pour exécuter une application Java', 'JVM + bibliothèques standard'],
                ['JDK (Java Development Kit)', 'Kit complet pour développer, compiler et exécuter', 'JRE + javac, jar, javadoc, débogueur'],
                ['Versions LTS', 'Versions à support long terme recommandées en production', 'Java 8, 11, 17, 21'],
              ],
            },
          },
          {
            kind: 'code',
            title: 'Structure minimale et point d’entrée d’une application Java',
            code: `public class Bonjour {
    public static void main(String[] args) {
        System.out.println("Bienvenue en POO Java");
    }
}`,
          },
          {
            kind: 'callout',
            callout: {
              tone: 'info',
              text: 'Le nom du fichier source doit correspondre exactement au nom de la classe public (en respectant la casse) avec l’extension .java.',
            },
          },
        ],
      },
      {
        id: 'gi321-s2',
        title: '2. Types primitifs, opérateurs, entrées-sorties et méthodes statiques',
        kind: 'cours',
        summary: 'Les 8 types primitifs, les conversions, la classe Scanner, le passage par valeur et la documentation Javadoc.',
        blocks: [
          {
            kind: 'table',
            title: 'Les 8 types primitifs de Java',
            table: {
              headers: ['Type', 'Catégorie', 'Taille', 'Plage / Valeurs'],
              rows: [
                ['boolean', 'Logique', '1 bit (logique)', 'true ou false'],
                ['byte', 'Entier signé', '8 bits', '-128 à 127'],
                ['short', 'Entier signé', '16 bits', '-32 768 à 32 767'],
                ['int', 'Entier signé', '32 bits', '≈ -2,14 × 10⁹ à 2,14 × 10⁹'],
                ['long', 'Entier signé', '64 bits', 'Suffixe L (ex. 100000L)'],
                ['float', 'Flottant IEEE 754', '32 bits', 'Suffixe f (ex. 3.14f)'],
                ['double', 'Flottant IEEE 754', '64 bits', 'Précision double par défaut'],
                ['char', 'Caractère Unicode', '16 bits non signé', 'Simple quote (ex. \'A\')'],
              ],
            },
          },
          {
            kind: 'list',
            title: 'Conversions, Scanner et méthodes statiques',
            items: [
              'Promotion implicite (widening) sans perte possible : byte → short → int → long → float → double.',
              'Cast explicite (narrowing) obligatoire dès qu’un risque de perte existe : int n = (int) 3.9; (tronque à 3).',
              'Lecture clavier avec java.util.Scanner : nextInt(), nextDouble(), next(), nextLine() (penser à vider le retour chariot après nextInt()).',
              'En Java, le passage de paramètres est toujours effectué par valeur (copie de la valeur primitive ou copie de la référence d’objet).',
              'Javadoc (/** ... */) documente classes et méthodes avec @param, @return et @throws pour générer la documentation HTML.',
            ],
          },
          {
            kind: 'callout',
            callout: {
              tone: 'warning',
              text: 'La division entre deux int produit un int (5 / 2 donne 2). Pour obtenir 2.5, au moins un opérande doit être flottant (5.0 / 2).',
            },
          },
        ],
      },
      {
        id: 'gi321-s3',
        title: '3. Archives JAR et variable CLASSPATH',
        kind: 'cours',
        summary: 'Empaquetage des fichiers .class en archives JAR exécutables, fichier MANIFEST.MF et résolution de classes.',
        blocks: [
          {
            kind: 'list',
            title: 'Empaquetage et exécution avec JAR',
            items: [
              'Un fichier JAR (Java Archive) est une archive au format ZIP regroupant des fichiers .class, des ressources et un dossier META-INF/.',
              'Le fichier META-INF/MANIFEST.MF peut préciser la classe principale via Main-Class: mon.package.Main pour permettre java -jar app.jar.',
              'Le CLASSPATH (option -cp ou variable d’environnement) indique à javac et java les dossiers et fichiers JAR où rechercher les classes dépendantes.',
              'Sous Linux/macOS le séparateur du classpath est « : » ; sous Windows c’est « ; ».',
            ],
          },
          {
            kind: 'code',
            title: 'Commandes courantes de compilation et d’empaquetage',
            code: `javac -d bin src/App.java
jar cfe app.jar App -C bin .
java -jar app.jar
java -cp "bin:lib/driver.jar" App`,
          },
        ],
      },
      {
        id: 'gi321-s4',
        title: '4. Classes, objets, encapsulation, tableaux et packages',
        kind: 'cours',
        summary: 'Constructeurs, mot-clé this, static vs instance, comparaison == vs equals(), tableaux, packages et modules JPMS.',
        blocks: [
          {
            kind: 'list',
            title: 'Fondamentaux des classes et objets',
            items: [
              'Une classe définit la structure (attributs) et le comportement (méthodes) ; un objet est une instance créée avec new et stockée sur le tas (heap).',
              'Une référence non initialisée d’objet vaut null ; invoquer une méthode dessus lève NullPointerException.',
              'L’encapsulation déclare les attributs private et expose des accesseurs/mutateurs contrôlés (getters/setters).',
              'Le mot-clé this désigne l’instance courante (lever l’ambiguïté attribut/paramètre ou chaîner un constructeur via this(...)).',
              'La surcharge (overloading) autorise plusieurs méthodes ou constructeurs de même nom avec des listes de paramètres différentes.',
              'Un membre static appartient à la classe (partagé par toutes les instances) ; static final définit une constante de classe.',
              'Les classes imbriquées peuvent être statiques (static class) ou internes liées à une instance externe.',
            ],
          },
          {
            kind: 'callout',
            callout: {
              tone: 'tip',
              text: 'L’opérateur == compare les valeurs pour les types primitifs mais les adresses mémoire (références) pour les objets. Pour comparer le contenu logique de deux objets (ex. String), utilisez toujours equals().',
            },
          },
          {
            kind: 'list',
            title: 'Tableaux, packages et modules (JPMS)',
            items: [
              'Un tableau Java (int[] t = new int[5];) a une taille fixe accessible via la propriété finale t.length.',
              'La classe utilitaire java.util.Arrays fournit sort(), binarySearch(), equals(), copyOf() et toString().',
              'Les packages organisent les classes en espaces de noms (arborescence de dossiers identique) et évitent les collisions grâce au FQN (nom pleinement qualifié).',
              'Visibilité : private (classe) < défaut/package-private (package) < protected (package + sous-classes) < public (partout).',
              'Depuis Java 9, JPMS (Java Platform Module System) structure les applications en modules décrits par module-info.java (exports, requires).',
            ],
          },
        ],
      },
      {
        id: 'gi321-s5',
        title: '5. Tests unitaires avec JUnit 5, TDD et couverture',
        kind: 'cours',
        summary: 'Écriture de tests automatisés, cycle de vie JUnit 5, assertions, démarche TDD et mesure JaCoCo.',
        blocks: [
          {
            kind: 'list',
            title: 'Anatomie d’une classe de test JUnit 5',
            items: [
              '@Test marque une méthode de test unitaire ; elle ne doit pas être private ni static.',
              '@BeforeEach / @AfterEach s’exécutent avant/après chaque test ; @BeforeAll / @AfterAll une seule fois pour toute la classe.',
              'Assertions principales (org.junit.jupiter.api.Assertions) : assertEquals(), assertTrue(), assertFalse(), assertNull(), assertThrows().',
              'TDD (Test-Driven Development) suit le cycle Rouge (écrire un test qui échoue) → Vert (coder le minimum pour passer) → Refactorer.',
              'JaCoCo mesure la couverture du code par les tests (lignes et branches exécutées) afin de repérer les zones non vérifiées.',
            ],
          },
        ],
      },
      {
        id: 'gi321-s6',
        title: '6. Héritage, polymorphisme, abstraction, enum et record',
        kind: 'cours',
        summary: 'Relations extends/super, redéfinition @Override, liaison dynamique, classes abstraites, interfaces, enum et record.',
        blocks: [
          {
            kind: 'list',
            title: 'Héritage simple et redéfinition',
            items: [
              'Java impose l’héritage simple de classes (extends) : toute classe hérite directement ou indirectement de java.lang.Object.',
              'super(...) invoque le constructeur de la super-classe en première instruction ; super.methode() appelle la version héritée.',
              'La redéfinition (@Override) remplace une méthode héritée avec la même signature et un type de retour identique ou covariant (sous-type).',
              'Une classe final ne peut être sous-classée ; une méthode final ne peut être redéfinie.',
              'Les classes sealed (Java 17) restreignent explicitement la liste des sous-classes autorisées via permits.',
            ],
          },
          {
            kind: 'list',
            title: 'Polymorphisme, abstraction et interfaces',
            items: [
              'Le upcasting (affecter un objet sous-classe à une référence super-classe) est implicite et sûr.',
              'La liaison dynamique (dynamic dispatch) choisit à l’exécution la version redéfinie correspondant au type réel de l’objet.',
              'Le downcasting explicite nécessite une vérification instanceof (avec pattern matching depuis Java 16) pour éviter ClassCastException.',
              'Une classe abstract ne peut pas être instanciée et peut combiner attributs, constructeurs et méthodes abstraites ou concrètes.',
              'Une interface définit un contrat purement comportemental (une classe peut en implémenter plusieurs avec implements) et peut contenir des méthodes default et static.',
            ],
          },
          {
            kind: 'table',
            title: 'Types spécialisés modernes : enum et record',
            table: {
              headers: ['Construction', 'Usage principal', 'Caractéristiques clés'],
              rows: [
                ['enum', 'Ensemble fini de constantes typées', 'Peut contenir attributs, constructeurs privés et méthodes ; values(), valueOf()'],
                ['record (Java 16+)', 'Porteur de données immuable (DTO)', 'Génère automatiquement attributs final, constructeur canonique, accesseurs, equals(), hashCode() et toString()'],
              ],
            },
          },
          {
            kind: 'text',
            title: 'Illustration par délégation et stratégie (FormesAnimees)',
            body: 'Dans une animation graphique de formes géométriques (cercle, rectangle, polygone), séparer la forme de son comportement d’animation via une interface dédiée (patron Stratégie / délégation) évite la multiplication rigide de sous-classes et permet de changer dynamiquement le déplacement à l’exécution.',
          },
        ],
      },
      {
        id: 'gi321-s7',
        title: '7. Exceptions, généricité, collections et JDBC',
        kind: 'cours',
        summary: 'Hiérarchie Throwable, try-with-resources, types génériques et bornes, Collections/Map et accès base de données JDBC.',
        blocks: [
          {
            kind: 'list',
            title: 'Gestion des exceptions',
            items: [
              'Hiérarchie : Throwable se divise en Error (problèmes graves JVM non récupérables) et Exception.',
              'Les exceptions vérifiées (checked, hors RuntimeException) doivent être capturées (try/catch) ou déclarées (throws).',
              'Les exceptions non vérifiées (unchecked, héritant de RuntimeException) traduisent souvent des erreurs de logique (ex. NullPointerException, IllegalArgumentException).',
              'Le bloc finally s’exécute dans tous les cas. Pour fermer automatiquement une ressource (AutoCloseable), on privilégie try-with-resources.',
            ],
          },
          {
            kind: 'list',
            title: 'Généricité (<T>) et effacement de type',
            items: [
              'La généricité garantit la sûreté de typage à la compilation et élimine les casts manuels.',
              'Par effacement de type (type erasure), la JVM remplace les paramètres de type par Object ou leur borne supérieure à l’exécution.',
              'Les jokers bornés expriment la variance (principe PECS) : ? extends T pour lire (Producer Extends) et ? super T pour écrire (Consumer Super).',
            ],
          },
          {
            kind: 'table',
            title: 'Interfaces clés du framework Java Collections',
            table: {
              headers: ['Interface', 'Propriétés', 'Implémentations courantes'],
              rows: [
                ['List<E>', 'Ordonnée, indexée, autorise les doublons', 'ArrayList, LinkedList'],
                ['Set<E>', 'Sans doublons (repose sur equals/hashCode)', 'HashSet, TreeSet (trié), LinkedHashSet'],
                ['Queue<E> / Deque<E>', 'File FIFO ou double file', 'ArrayDeque, PriorityQueue'],
                ['Map<K, V>', 'Associations clé unique → valeur', 'HashMap, TreeMap, LinkedHashMap'],
              ],
            },
          },
          {
            kind: 'list',
            title: 'Contrôle d’égalité, parcours et tri',
            items: [
              'Toute classe redéfinissant equals() doit impérativement redéfinir hashCode() de façon cohérente (deux objets égaux doivent avoir le même hashCode).',
              'Pour supprimer des éléments pendant un parcours, utiliser Iterator.remove() afin d’éviter ConcurrentModificationException.',
              'Comparable<T> définit l’ordre naturel (compareTo) ; Comparator<T> fournit des critères de tri externes et multiples.',
            ],
          },
          {
            kind: 'code',
            title: 'Requête sécurisée JDBC avec PreparedStatement et try-with-resources',
            code: `String sql = "SELECT nom, note FROM etudiants WHERE filiere = ?";
try (Connection cn = dataSource.getConnection();
     PreparedStatement ps = cn.prepareStatement(sql)) {
    ps.setString(1, "GI");
    try (ResultSet rs = ps.executeQuery()) {
        while (rs.next()) {
            System.out.println(rs.getString("nom") + " : " + rs.getDouble("note"));
        }
    }
}`,
          },
          {
            kind: 'callout',
            callout: {
              tone: 'warning',
              text: 'Utilisez toujours PreparedStatement (et jamais la concaténation de chaînes SQL) pour prévenir les injections SQL. Pour les transactions ACID, désactivez autoCommit, validez avec commit() et annulez avec rollback() en cas d’erreur.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'gi-322a',
    code: 'GI 322A',
    title: 'Méthodes de Génie Logiciel et Modélisation UML',
    shortTitle: 'Génie Logiciel & UML',
    ueId: 'ue31',
    ueCode: 'UE 1',
    credits: 4,
    tagline: 'Qualité logicielle, cycles de vie, Scrum/XP, gestion de projet PERT/Gantt et modélisation UML 4+1.',
    objectives: [
      'Distinguer les rôles MOA, MOE et MOAD et maîtriser le triangle qualité-coût-délai.',
      'Comparer les cycles de vie classiques (Cascade, V, Y, Spirale) et agiles (Scrum, XP, Kanban).',
      'Spécifier les besoins (IEEE 830, MoSCoW, User Stories 3C/INVEST) et planifier avec WBS, PERT et Gantt.',
      'Modéliser un système avec les diagrammes UML essentiels (cas d’utilisation, séquences, classes, états).',
    ],
    sections: [
      {
        id: 'gi322a-s1',
        title: '1. Enjeux du génie logiciel, acteurs et maturité CMMI',
        kind: 'cours',
        summary: 'Organisation MOA/MOE, triangle CQFD, loi de Brooks, Pareto 80/20, maintenance et niveaux CMMI.',
        blocks: [
          {
            kind: 'table',
            title: 'Acteurs fondamentaux d’un projet logiciel',
            table: {
              headers: ['Acteur', 'Désignation', 'Responsabilités principales'],
              rows: [
                ['MOA', 'Maîtrise d’Ouvrage', 'Client commanditaire : exprime le besoin, fixe budget et délais, valide la recette'],
                ['MOE', 'Maîtrise d’Œuvre', 'Prestataire / équipe technique : conçoit, réalise, teste et livre la solution'],
                ['MOAD', 'Assistance à Maîtrise d’Ouvrage', 'Accompagne la MOA dans la rédaction du cahier des charges et le pilotage'],
              ],
            },
          },
          {
            kind: 'list',
            title: 'Principes directeurs et qualité',
            items: [
              'Équilibre CQFD : Coût, Qualité, Fonctionnalités et Délais sont interdépendants.',
              'Loi de Brooks : ajouter des développeurs à un projet logiciel en retard le retarde davantage (coût croissant de communication).',
              'Principe de Pareto (80/20) : environ 20 % des modules concentrent souvent 80 % des défauts ou de la valeur métier.',
              'CMMI évalue la maturité des processus d’ingénierie sur 5 niveaux : Initial, Géré, Défini, Quantitativement géré, Optimisé.',
              'Types de maintenance : corrective (bugs), évolutive (nouvelles fonctions), adaptative (nouvel environnement) et préventive/perfective (refactorisation).',
            ],
          },
        ],
      },
      {
        id: 'gi322a-s2',
        title: '2. Exigences, vérification, validation et gestion de projet',
        kind: 'cours',
        summary: 'Norme IEEE 830, MoSCoW, FURPS+, QA vs QC, stratégie de tests, WBS, réseau PERT et diagramme de Gantt.',
        blocks: [
          {
            kind: 'list',
            title: 'Ingénierie des exigences',
            items: [
              'La spécification logicielle (norme IEEE 830 / SRS) distingue exigences fonctionnelles et non fonctionnelles.',
              'MoSCoW priorise les exigences : Must have (indispensable), Should have (important), Could have (souhaitable), Won’t have (hors périmètre immédiat).',
              'FURPS+ classe les exigences : Functionality, Usability, Reliability, Performance, Supportability (+ contraintes).',
            ],
          },
          {
            kind: 'table',
            title: 'Vérification, validation, QA et QC',
            table: {
              headers: ['Notion', 'Question clé', 'Exemple concret'],
              rows: [
                ['Vérification', 'Construisons-nous correctement le produit ?', 'Revue de code, tests unitaires et d’intégration'],
                ['Validation', 'Construisons-nous le bon produit ?', 'Tests de recette MOA, démonstration client'],
                ['Assurance Qualité (QA)', 'Les processus sont-ils adaptés pour prévenir les défauts ?', 'Normes de codage, intégration continue'],
                ['Contrôle Qualité (QC)', 'Le livrable respecte-t-il les spécifications ?', 'Exécution des campagnes de tests'],
              ],
            },
          },
          {
            kind: 'list',
            title: 'Planification : WBS, PERT et Gantt',
            items: [
              'WBS (Work Breakdown Structure) décompose le projet en lots de travail et tâches mesurables.',
              'Le graphe PERT calcule pour chaque tâche la date au plus tôt (DTO), la date au plus tard (DTA) et la marge totale (DTA − DTO).',
              'Le chemin critique est la séquence de tâches de marge totale nulle qui détermine la durée minimale du projet.',
              'Le diagramme de Gantt visualise le calendrier, les durées, les jalons et le chevauchement des tâches.',
            ],
          },
        ],
      },
      {
        id: 'gi322a-s3',
        title: '3. Cycles de vie et démarches agiles (Scrum, XP, Kanban)',
        kind: 'cours',
        summary: 'Du modèle en Cascade au cycle en V, Spirale, (R)UP, puis les pratiques agiles Scrum, XP et Kanban.',
        blocks: [
          {
            kind: 'table',
            title: 'Comparaison des cycles de vie logiciels',
            table: {
              headers: ['Modèle', 'Principe', 'Atout majeur / Limite'],
              rows: [
                ['Cascade', 'Phases séquentielles strictes avec jalons', 'Simple et cadré ; faible tolérance au changement'],
                ['Cycle en V', 'Chaque phase de conception correspond à une phase de test', 'Excellente traçabilité V&V ; lourd si besoin instable'],
                ['Cycle en Y', 'Branche fonctionnelle + branche technique convergeant vers l’implémentation', 'Sépare métier et architecture technique'],
                ['Spirale (Boehm)', 'Itérations pilotées par l’analyse de risques', 'Maîtrise des risques élevés ; gestion complexe'],
                ['(R)UP', 'Itératif, incrémental, piloté par cas d’utilisation et architecture', 'Structuré en 4 phases (Inception, Élaboration, Construction, Transition)'],
                ['Agile / Lean / Kanban', 'Livraisons fréquentes, boucle de feedback, limitation du travail en cours (WIP)', 'Forte adaptabilité ; exige une implication client continue'],
              ],
            },
          },
          {
            kind: 'list',
            title: 'Cadres Scrum et eXtreme Programming (XP)',
            items: [
              'Scrum repose sur 3 rôles (Product Owner, Scrum Master, équipe de développement), 3 artefacts (Product Backlog, Sprint Backlog, Incrément) et des sprints à durée fixe.',
              'Cérémonies Scrum : Sprint Planning, Daily Scrum (15 min), Sprint Review (démonstration), Sprint Retrospective (amélioration continue).',
              'XP met l’accent sur l’excellence technique : programmation en binôme, TDD, intégration continue, refactorisation permanente et propriété collective du code.',
              'Une User Story suit la forme « En tant que [rôle], je veux [action], afin de [bénéfice] », respecte les 3C (Card, Conversation, Confirmation) et les critères INVEST, avec scénarios BDD (Given / When / Then).',
            ],
          },
        ],
      },
      {
        id: 'gi322a-s4',
        title: '4. Modélisation UML, vue 4+1, patrons et contraintes OCL',
        kind: 'cours',
        summary: 'Les 4+1 vues de Kruchten, diagrammes UML clés, relations include/extend, DSS, BCE et patron Observateur.',
        blocks: [
          {
            kind: 'list',
            title: 'Architecture 4+1 vues et diagrammes UML',
            items: [
              'Le modèle 4+1 de Kruchten décrit le système selon : vue logique (classes), vue processus (activité/séquence), vue développement (composants/packages), vue déploiement (nœuds physiques) et vue cas d’utilisation (+1).',
              'Cas d’utilisation : « <<include>> » traduit une inclusion obligatoire ; « <<extend>> » traduit un comportement optionnel soumis à une condition.',
              'Le Diagramme de Séquence Système (DSS) traite le système comme une boîte noire pour montrer les échanges acteur ↔ système.',
              'Les diagrammes de séquence détaillés et d’états-transitions précisent respectivement la collaboration temporelle et le cycle de vie d’un objet.',
              'Le patron d’analyse BCE (Dialogue / Contrôle / Entité) sépare l’interface utilisateur (Dialogue/Boundary), la logique métier (Contrôle) et les données durables (Entité).',
              'Le patron de conception Observateur découple un sujet d’une liste d’observateurs notifiés automatiquement à chaque changement d’état.',
              'OCL (Object Constraint Language) formalise des invariants, préconditions et postconditions non exprimables graphiquement en UML.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'gi-323',
    code: 'GI 323',
    title: 'Bases de Données NoSQL (MongoDB)',
    shortTitle: 'Bases NoSQL',
    ueId: 'ue31',
    ueCode: 'UE 1',
    credits: 3,
    tagline: 'Rappels théoriques NoSQL : 4 familles, documents JSON/BSON, opérateurs, modélisation, agrégation et indexation.',
    objectives: [
      'Définir NoSQL et distinguer les 4 grandes familles (Document, Clé-valeur, Colonnes, Graphe).',
      'Expliquer l’organisation MongoDB : bases, collections, documents JSON/BSON et identifiant unique _id.',
      'Maîtriser les opérateurs de requête/mise à jour, le pipeline d’agrégation et le choix embarquement vs référence.',
      'Comprendre l’apport et le coût des index en lecture et écriture.',
    ],
    sections: [
      {
        id: 'gi323-s1',
        title: '1. Définition et familles NoSQL',
        kind: 'cours',
        summary: 'Systèmes de gestion de données non nécessairement relationnels et classification en 4 familles.',
        blocks: [
          {
            kind: 'text',
            title: 'Qu’est-ce que NoSQL ?',
            body: 'NoSQL désigne une famille de systèmes de gestion de données ne reposant pas nécessairement sur le modèle relationnel traditionnel. Ils sont souvent conçus pour des données flexibles, distribuées ou volumineuses.',
          },
          {
            kind: 'table',
            title: 'Les quatre principales familles NoSQL',
            table: {
              headers: ['Famille', 'Principe d’organisation', 'Exemple de SGBD'],
              rows: [
                ['Document', 'Données organisées en documents', 'MongoDB'],
                ['Clé-valeur', 'Association clé → valeur', 'Redis'],
                ['Colonnes', 'Familles de colonnes', 'Cassandra'],
                ['Graphe', 'Nœuds et relations', 'Neo4j'],
              ],
            },
          },
        ],
      },
      {
        id: 'gi323-s2',
        title: '2. MongoDB : bases, collections, documents et opérateurs',
        kind: 'cours',
        summary: 'Organisation orientée documents JSON/BSON, identifiant _id et opérateurs courants de filtrage et modification.',
        blocks: [
          {
            kind: 'text',
            title: 'Structure orientée documents',
            body: 'MongoDB est une base de données orientée documents. Les données sont organisées dans des collections et stockées sous forme de documents au format JSON/BSON. Chaque document possède généralement un identifiant unique nommé _id.',
          },
          {
            kind: 'table',
            title: 'Opérateurs courants de requête et de mise à jour',
            table: {
              headers: ['Opérateur', 'Rôle'],
              rows: [
                ['$eq', 'Égal à'],
                ['$gt / $gte', 'Supérieur / supérieur ou égal'],
                ['$lt / $lte', 'Inférieur / inférieur ou égal'],
                ['$in', 'Appartient à une liste'],
                ['$and / $or', 'Conditions logiques'],
                ['$set', 'Modifier ou ajouter un champ'],
                ['$inc', 'Incrémenter une valeur'],
              ],
            },
          },
        ],
      },
      {
        id: 'gi323-s3',
        title: '3. Modélisation NoSQL : embarquement vs référence',
        kind: 'cours',
        summary: 'Arbitrage entre imbrication de documents et références par identifiant selon les besoins de lecture et d’écriture.',
        blocks: [
          {
            kind: 'text',
            title: 'Stratégie guidée par les usages',
            body: 'En NoSQL, la structure des données dépend fortement des besoins de lecture et d’écriture. Deux stratégies complémentaires coexistent : l’embarquement des données liées dans un même document et la référence entre documents.',
          },
          {
            kind: 'table',
            title: 'Comparaison embarquement vs référence',
            table: {
              headers: ['Stratégie', 'Idée', 'Avantage', 'Limite possible'],
              rows: [
                ['Embarquement', 'Données liées placées dans un même document', 'Lecture simplifiée', 'Duplication ou document volumineux'],
                ['Référence', 'Identifiants pointant vers d’autres documents', 'Séparation des données', 'Accès supplémentaires nécessaires'],
              ],
            },
          },
        ],
      },
      {
        id: 'gi323-s4',
        title: '4. Pipeline d’agrégation et indexation',
        kind: 'cours',
        summary: 'Enchaînement d’étapes de transformation/analyse ($match à $lookup) et compromis des index.',
        blocks: [
          {
            kind: 'table',
            title: 'Étapes du pipeline d’agrégation',
            table: {
              headers: ['Étape', 'Fonction'],
              rows: [
                ['$match', 'Filtrer les documents'],
                ['$group', 'Regrouper et calculer des agrégats'],
                ['$project', 'Sélectionner ou calculer des champs'],
                ['$sort', 'Trier les résultats'],
                ['$limit', 'Limiter le nombre de documents retournés'],
                ['$lookup', 'Associer des données provenant d’une autre collection'],
              ],
            },
          },
          {
            kind: 'callout',
            callout: {
              tone: 'info',
              text: 'Un index accélère certaines recherches en évitant un parcours complet des documents. En contrepartie, les index occupent de l’espace disque/mémoire et peuvent augmenter le coût des écritures.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'gi-343',
    code: 'GI 343',
    title: 'E-Commerce et Tendances Futures',
    shortTitle: 'E-Commerce',
    ueId: 'ue31',
    ueCode: 'UE 1',
    credits: 3,
    tagline: 'Modèles économiques, tunnel AIDA, architecture headless, paiement Mobile Money, cadre légal camerounais et IA.',
    objectives: [
      'Identifier les 4 fonctions du e-commerce et les modèles B2C, B2B, C2C, C2B, B2A et C2A.',
      'Maîtriser le marketing digital (AIDA, SEO/SEA, CPC, WhatsApp Closing) et les KPI (conversion, AOV, CAC).',
      'Comparer architecture monolithique et headless, et comprendre la sécurisation HTTPS/TLS, PCI-DSS et Webhooks HMAC-SHA256.',
      'Appliquer le cadre juridique camerounais du commerce électronique (Loi 2010/012 Art. 30 : 7 jours ouvrables ; Loi 2024/017).',
    ],
    sections: [
      {
        id: 'gi343-s1',
        title: '1. Fondamentaux, typologies et modèles économiques',
        kind: 'cours',
        summary: 'Les 4 fonctions d’une boutique en ligne, relations d’échange et sources de revenus (marketplace, dropshipping, MRR).',
        blocks: [
          {
            kind: 'list',
            title: 'Typologies d’échanges e-commerce',
            items: [
              'B2C (Business to Consumer) : vente directe d’une entreprise aux particuliers.',
              'B2B (Business to Business) : transactions entre entreprises (volumes, devis, facturation).',
              'C2C (Consumer to Consumer) : échanges entre particuliers via une plateforme tierce.',
              'C2B, B2A et C2A : prestations de particuliers aux entreprises, ou services dématérialisés avec l’administration.',
            ],
          },
          {
            kind: 'table',
            title: 'Modèles économiques dominants',
            table: {
              headers: ['Modèle', 'Principe', 'Indicateur / Atout'],
              rows: [
                ['Marketplace', 'Place de marché mettant en relation vendeurs et acheteurs', 'Prélèvement de commission, pas de stock propre'],
                ['Dropshipping', 'Le vendeur encaisse et transfère la commande au fournisseur', 'Faible capital de départ, dépendance logistique'],
                ['Abonnement', 'Facturation récurrente (mensuelle ou annuelle)', 'MRR (Monthly Recurring Revenue) prévisible'],
              ],
            },
          },
        ],
      },
      {
        id: 'gi343-s2',
        title: '2. Acquisition, conversion et WhatsApp Closing',
        kind: 'cours',
        summary: 'Modèle AIDA, SEO vs SEA/CPC, panier abandonné (~70 %), WhatsApp Closing et KPI de performance.',
        blocks: [
          {
            kind: 'list',
            title: 'Parcours client et leviers marketing',
            items: [
              'Le tunnel AIDA structure la conversion : Attention → Intérêt → Désir → Action.',
              'Le SEO (référencement naturel) génère du trafic gratuit durable ; le SEA (publicité payante, ex. au CPC : coût par clic) apporte du trafic immédiat.',
              'Le taux de panier abandonné atteint souvent environ 70 % : relances ciblées, clarté des frais de livraison et confiance sont déterminantes.',
              'En contexte africain, le WhatsApp Closing accompagne le prospect pour lever les objections et conclure la vente à distance.',
            ],
          },
          {
            kind: 'table',
            title: 'Indicateurs clés de performance (KPI)',
            table: {
              headers: ['KPI', 'Définition', 'Intérêt de pilotage'],
              rows: [
                ['Taux de conversion', 'Commandes / Visiteurs × 100', 'Efficacité globale de la boutique et du tunnel'],
                ['AOV (Panier moyen)', 'Chiffre d’affaires / Nombre de commandes', 'Mesure la valeur moyenne par transaction'],
                ['CAC (Coût d’acquisition)', 'Budget marketing / Nouveaux clients', 'Vérifie la rentabilité des campagnes d’acquisition'],
              ],
            },
          },
        ],
      },
      {
        id: 'gi343-s3',
        title: '3. Architecture technique, sécurité et paiements mobiles',
        kind: 'cours',
        summary: 'Monolithique vs Headless, base 3NF, HTTPS/TLS, PCI-DSS, WAF, MoMo/OM/COD et webhooks HMAC-SHA256.',
        blocks: [
          {
            kind: 'list',
            title: 'Architecture et sécurité des plateformes',
            items: [
              'Architecture monolithique : interface (front-end) et logique serveur (back-end) fortement couplées.',
              'Architecture headless : front-end découplé consommant des API, idéale pour le multicanal (web, mobile, bornes).',
              'Modélisation relationnelle en 3NF (troisième forme normale) pour éviter les anomalies de mise à jour des stocks et commandes.',
              'Socle sécurité : chiffrement HTTPS/TLS, conformité PCI-DSS (cartes bancaires) et pare-feu applicatif WAF.',
            ],
          },
          {
            kind: 'text',
            title: 'Écosystème de paiement en Afrique centrale',
            body: 'Les boutiques combinent Mobile Money (MTN MoMo, Orange Money), paiement à la livraison (COD : Cash on Delivery) et agrégateurs de paiement (Campay, Monetbil, CinetPay). La confirmation asynchrone repose sur des notifications USSD et des Webhooks sécurisés par signature cryptographique HMAC-SHA256 afin de garantir l’authenticité de la transaction.',
          },
        ],
      },
      {
        id: 'gi343-s4',
        title: '4. Cadre légal camerounais et tendances futures',
        kind: 'cours',
        summary: 'Loi n° 2010/012 (Art. 30 : 7 jours ouvrables), Loi n° 2024/017, IA conversationnelle et smart contracts escrow.',
        blocks: [
          {
            kind: 'callout',
            callout: {
              tone: 'warning',
              text: 'Distinction légale essentielle au Cameroun : dans le commerce électronique régi par la Loi n° 2010/012 (Art. 30), le délai de rétractation est de 7 jours ouvrables à compter de la réception physique du bien (avec 3 exclusions légales : biens périssables, sur mesure/personnalisés, descellés/hygiène ou contenus numériques déjà téléchargés). Ce texte ne doit pas être confondu avec la loi-cadre générale n° 2011/012 sur la protection du consommateur (14 jours).',
            },
          },
          {
            kind: 'list',
            title: 'Évolution réglementaire et innovations',
            items: [
              'La Loi n° 2024/017 complète le cadre applicable à la protection des données personnelles et au numérique.',
              'IA et chatbots conversationnels : automatisent le support client, la recommandation personnalisée et la préqualification des commandes.',
              'Smart contracts en séquestre (escrow) : bloquent les fonds jusqu’à confirmation vérifiable (ex. scan de QR code à la livraison) pour renforcer la confiance.',
            ],
          },
        ],
      },
    ],
  },
];
