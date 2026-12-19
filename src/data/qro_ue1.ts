import type { QroQuestion } from '../types/revision';

export const QRO_UE1: QroQuestion[] = [
  // ======================== GI 321 — POO Java (10) ========================
  {
    id: 'qro-gi321-1',
    subjectCode: 'GI 321',
    ueId: 'ue31',
    prompt:
      'Expliquez le rôle de la JVM (Java Virtual Machine) et du bytecode dans la portabilité des programmes Java.',
    modelAnswer:
      'Le compilateur javac traduit le code source (.java) en bytecode intermédiaire (.class), indépendant de la machine. La JVM propre à chaque système d’exploitation interprète ou compile à la volée (JIT) ce bytecode pour l’exécuter, permettant le principe « Write Once, Run Anywhere ».',
    keyConcepts: [
      { label: 'Compilation en bytecode', keywords: ['bytecode', '.class', 'javac', 'intermediaire'] },
      { label: 'Machine virtuelle par OS', keywords: ['jvm', 'machine virtuelle', 'systeme', 'os', 'plateforme'] },
      { label: 'Portabilité', keywords: ['portabilite', 'portable', 'multiplateforme', 'partout', 'write once'] },
    ],
  },
  {
    id: 'qro-gi321-2',
    subjectCode: 'GI 321',
    ueId: 'ue31',
    prompt:
      'Quelle est la différence entre un type primitif et un type référence en Java concernant le stockage en mémoire et l’affectation ?',
    modelAnswer:
      'Une variable de type primitif (int, double, boolean, char…) contient directement sa valeur en mémoire ; son affectation copie cette valeur. Une variable de type référence (objet, tableau, String) contient l’adresse mémoire (référence) vers l’objet stocké dans le tas (heap) ; son affectation copie la référence, les deux variables pointant alors vers le même objet.',
    keyConcepts: [
      { label: 'Primitif = valeur directe', keywords: ['primitif', 'valeur directe', 'directement', 'copie la valeur'] },
      { label: 'Référence = adresse / objet', keywords: ['reference', 'adresse', 'pointeur', 'objet', 'tas', 'heap'] },
      { label: 'Partage lors de l’affectation', keywords: ['meme objet', 'aliasing', 'partage', 'copie la reference'] },
    ],
  },
  {
    id: 'qro-gi321-3',
    subjectCode: 'GI 321',
    ueId: 'ue31',
    prompt:
      'Définissez l’encapsulation en POO Java et précisez les deux mécanismes qui permettent de la mettre en œuvre.',
    modelAnswer:
      'L’encapsulation consiste à regrouper les données (attributs) et les traitements (méthodes) d’un objet tout en masquant son état interne pour garantir ses invariants. En Java, elle se met en œuvre en déclarant les attributs private et en contrôlant l’accès via des méthodes publiques (accesseurs getters et mutateurs setters) avec validation.',
    keyConcepts: [
      { label: 'Masquage de l’état interne', keywords: ['masquer', 'cacher', 'etat interne', 'protection', 'invariant'] },
      { label: 'Visibilité private', keywords: ['private', 'prive', 'visibilite'] },
      { label: 'Accesseurs et mutateurs', keywords: ['getter', 'setter', 'accesseur', 'mutateur', 'methode publique', 'public'] },
    ],
  },
  {
    id: 'qro-gi321-4',
    subjectCode: 'GI 321',
    ueId: 'ue31',
    prompt:
      'Expliquez la différence entre une méthode de classe (static) et une méthode d’instance en Java.',
    modelAnswer:
      'Une méthode static appartient à la classe elle-même : elle s’appelle via NomClasse.methode(), ne dispose pas de référence this et ne peut pas accéder directement aux attributs d’instance. Une méthode d’instance s’applique à un objet précis créé avec new, accède à son état via this et peut manipuler ses attributs d’instance.',
    keyConcepts: [
      { label: 'Appartenance à la classe', keywords: ['static', 'classe', 'nomclasse'] },
      { label: 'Absence de this', keywords: ['this', 'pas d instance', 'sans objet', 'sans instancier'] },
      { label: 'Méthode d’instance liée à un objet', keywords: ['instance', 'objet', 'attributs d instance', 'new'] },
    ],
  },
  {
    id: 'qro-gi321-5',
    subjectCode: 'GI 321',
    ueId: 'ue31',
    prompt:
      'Distinguez la surcharge (overloading) et la redéfinition (overriding) de méthodes en Java.',
    modelAnswer:
      'La surcharge (overloading) consiste à définir plusieurs méthodes de même nom dans la même classe avec des signatures (nombre ou types de paramètres) différentes ; le choix est fait à la compilation. La redéfinition (overriding) consiste à réécrire dans une sous-classe une méthode héritée avec la même signature (annotée @Override) ; le choix se fait à l’exécution grâce au polymorphisme.',
    keyConcepts: [
      { label: 'Surcharge : même nom, paramètres différents', keywords: ['surcharge', 'overloading', 'signature', 'parametres differents'] },
      { label: 'Redéfinition : sous-classe, même signature', keywords: ['redefinition', 'overriding', 'sous classe', 'heritage', 'override', 'meme signature'] },
      { label: 'Résolution compilation vs exécution', keywords: ['compilation', 'execution', 'polymorphisme', 'liaison dynamique'] },
    ],
  },
  {
    id: 'qro-gi321-6',
    subjectCode: 'GI 321',
    ueId: 'ue31',
    prompt:
      'Qu’est-ce que le polymorphisme d’héritage et la liaison dynamique (dynamic binding) en Java ?',
    modelAnswer:
      'Le polymorphisme permet à une variable de type statique super-classe (ou interface) de référencer un objet de type dynamique sous-classe. Lors de l’appel d’une méthode redéfinie, la JVM utilise la liaison dynamique pour exécuter la version correspondant au type réel de l’objet à l’exécution, et non au type déclaré de la référence.',
    keyConcepts: [
      { label: 'Type statique vs type dynamique', keywords: ['type statique', 'type dynamique', 'type reel', 'type declare', 'super classe'] },
      { label: 'Appel selon le type réel', keywords: ['execution', 'reelle', 'sous classe', 'version redefinie'] },
      { label: 'Liaison dynamique', keywords: ['liaison dynamique', 'dynamic binding', 'dispatch', 'polymorphisme'] },
    ],
  },
  {
    id: 'qro-gi321-7',
    subjectCode: 'GI 321',
    ueId: 'ue31',
    prompt:
      'Comparez une classe abstraite (abstract class) et une interface en Java : quand choisir l’une plutôt que l’autre ?',
    modelAnswer:
      'Une classe abstraite factorise du code commun, des attributs d’état et des constructeurs dans une relation « est-un » ; une classe ne peut hériter que d’une seule classe abstraite (héritage simple). Une interface définit un contrat de comportement (méthodes abstraites, constantes, méthodes default) sans état d’instance ; une classe peut implémenter plusieurs interfaces (héritage multiple de types).',
    keyConcepts: [
      { label: 'Classe abstraite : état et héritage simple', keywords: ['abstraite', 'attributs', 'constructeur', 'heritage simple', 'une seule'] },
      { label: 'Interface : contrat de comportement', keywords: ['interface', 'contrat', 'default', 'sans etat'] },
      { label: 'Implémentation multiple', keywords: ['plusieurs interfaces', 'implements', 'multiple'] },
    ],
  },
  {
    id: 'qro-gi321-8',
    subjectCode: 'GI 321',
    ueId: 'ue31',
    prompt:
      'Expliquez la différence entre les exceptions vérifiées (checked) et non vérifiées (unchecked) en Java, et le rôle de try / catch / finally.',
    modelAnswer:
      'Les exceptions vérifiées (sous-classes d’Exception hors RuntimeException) doivent obligatoirement être traitées par try/catch ou déclarées avec throws à la compilation. Les exceptions non vérifiées (RuntimeException, Error) ne sont pas imposées par le compilateur. Le bloc try contient le code risqué, catch capture et traite l’exception, et finally s’exécute systématiquement (libération de ressources).',
    keyConcepts: [
      { label: 'Checked : traitement obligatoire', keywords: ['checked', 'verifiee', 'throws', 'compilation', 'obligatoire'] },
      { label: 'Unchecked : RuntimeException / Error', keywords: ['unchecked', 'non verifiee', 'runtimeexception', 'error'] },
      { label: 'Rôle de try/catch/finally', keywords: ['finally', 'toujours', 'systematiquement', 'liberation', 'ressource'] },
    ],
  },
  {
    id: 'qro-gi321-9',
    subjectCode: 'GI 321',
    ueId: 'ue31',
    prompt:
      'Quel est l’intérêt de la généricité (generics) et de l’interface Collection / List / Set / Map en Java ?',
    modelAnswer:
      'La généricité (ex. List<Etudiant>) assure la sécurité de typage dès la compilation, évite les conversions explicites (casts) dangereuses et permet de réutiliser le même code pour différents types. Dans le framework Collections : List conserve l’ordre et autorise les doublons, Set interdit les doublons, et Map associe des clés uniques à des valeurs.',
    keyConcepts: [
      { label: 'Sécurité de type à la compilation', keywords: ['typage', 'compilation', 'type', 'cast', 'conversion'] },
      { label: 'List ordonnée avec doublons', keywords: ['list', 'ordre', 'doublon', 'indice'] },
      { label: 'Set unique / Map clé-valeur', keywords: ['set', 'unique', 'map', 'cle', 'valeur'] },
    ],
  },
  {
    id: 'qro-gi321-10',
    subjectCode: 'GI 321',
    ueId: 'ue31',
    prompt:
      'Citez les étapes principales d’une requête JDBC en Java et expliquez pourquoi PreparedStatement est préférable à Statement.',
    modelAnswer:
      'Avec JDBC, on ouvre une Connection via DriverManager.getConnection(), on crée une instruction (PreparedStatement), on exécute la requête (executeQuery pour SELECT retournant un ResultSet, ou executeUpdate pour INSERT/UPDATE/DELETE), on parcourt les résultats puis on ferme les ressources avec try-with-resources. PreparedStatement précompile la requête et paramètre les valeurs (?), ce qui prévient les injections SQL et améliore les performances.',
    keyConcepts: [
      { label: 'Connection et ResultSet', keywords: ['connection', 'drivermanager', 'resultset', 'executequery', 'executeupdate'] },
      { label: 'Fermeture / try-with-resources', keywords: ['fermer', 'close', 'try-with-resources', 'ressource'] },
      { label: 'PreparedStatement anti-injection SQL', keywords: ['preparedstatement', 'injection sql', 'parametre', 'precompile'] },
    ],
  },

  // ======================== GI 322A — Génie Logiciel & UML (10) ========================
  {
    id: 'qro-gi322a-1',
    subjectCode: 'GI 322A',
    ueId: 'ue31',
    prompt:
      'Qu’est-ce que le génie logiciel et quels sont les cinq critères majeurs de qualité d’un logiciel vus en cours ?',
    modelAnswer:
      'Le génie logiciel est une discipline d’ingénierie qui applique des méthodes, des modèles et des outils pour concevoir, développer, tester et maintenir des logiciels fiables dans les délais et le budget. Parmi les critères de qualité majeurs figurent la validité (conformité aux besoins), la fiabilité (robustesse), la maintenabilité, la réutilisabilité, l’interopérabilité, l’utilisabilité et la performance.',
    keyConcepts: [
      { label: 'Approche d’ingénierie (coûts/délais)', keywords: ['ingenierie', 'methode', 'delai', 'budget', 'cout'] },
      { label: 'Validité et fiabilité', keywords: ['validite', 'fiabilite', 'robustesse', 'besoin', 'conformite'] },
      { label: 'Maintenabilité / réutilisabilité', keywords: ['maintenabilite', 'reutilisabilite', 'utilisabilite', 'performance', 'interoperabilite'] },
    ],
  },
  {
    id: 'qro-gi322a-2',
    subjectCode: 'GI 322A',
    ueId: 'ue31',
    prompt:
      'Comparez le cycle de vie en cascade et le cycle en V : qu’apporte le modèle en V ?',
    modelAnswer:
      'Le modèle en cascade enchaîne les phases de manière séquentielle (analyse, conception, codage, tests, maintenance) avec des retours en arrière coûteux. Le cycle en V met en miroir chaque phase de spécification et conception à gauche avec une phase de test correspondante à droite (tests unitaires ↔ conception détaillée, intégration ↔ architecture, validation/recette ↔ cahier des charges), favorisant l’anticipation des vérifications.',
    keyConcepts: [
      { label: 'Cascade séquentielle', keywords: ['cascade', 'sequentiel', 'lineaire', 'retour en arriere'] },
      { label: 'Correspondance gauche-droite en V', keywords: ['miroir', 'correspondance', 'symetrique', 'branche gauche', 'branche droite'] },
      { label: 'Niveaux de tests associés', keywords: ['unitaire', 'integration', 'validation', 'recette', 'anticiper'] },
    ],
  },
  {
    id: 'qro-gi322a-3',
    subjectCode: 'GI 322A',
    ueId: 'ue31',
    prompt:
      'Dans un modèle en spirale ou agile (Scrum), comment gère-t-on le risque et l’évolution des besoins client ?',
    modelAnswer:
      'Le modèle en spirale itère par boucles incluant à chaque tour l’analyse et la réduction des risques avant le prototypage et la validation. Les méthodes agiles (comme Scrum) livrent par itérations courtes (sprints) avec un backlog priorisé, permettant d’intégrer régulièrement les retours client et d’adapter les fonctionnalités à moindre coût.',
    keyConcepts: [
      { label: 'Spirale centrée sur les risques', keywords: ['spirale', 'risque', 'analyse des risques', 'prototype'] },
      { label: 'Itérations courtes / sprints', keywords: ['agile', 'scrum', 'sprint', 'iteration', 'increment'] },
      { label: 'Adaptation continue / feedback', keywords: ['backlog', 'client', 'feedback', 'retour', 'adapter', 'evolution'] },
    ],
  },
  {
    id: 'qro-gi322a-4',
    subjectCode: 'GI 322A',
    ueId: 'ue31',
    prompt:
      'Distinguez les besoins fonctionnels des besoins non fonctionnels lors de la rédaction d’un cahier des charges.',
    modelAnswer:
      'Les besoins fonctionnels décrivent ce que le système doit faire (services, fonctionnalités, traitements métier comme créer une commande ou générer une facture). Les besoins non fonctionnels précisent comment le système doit se comporter en termes de contraintes et qualités (performance, temps de réponse, sécurité, disponibilité, ergonomie, compatibilité matérielle ou légale).',
    keyConcepts: [
      { label: 'Fonctionnel = ce que fait le système', keywords: ['fonctionnel', 'service', 'fonctionnalite', 'metier', 'doit faire'] },
      { label: 'Non fonctionnel = qualités/contraintes', keywords: ['non fonctionnel', 'contrainte', 'qualite', 'comment'] },
      { label: 'Exemples concrets', keywords: ['securite', 'performance', 'ergonomie', 'disponibilite', 'temps de reponse'] },
    ],
  },
  {
    id: 'qro-gi322a-5',
    subjectCode: 'GI 322A',
    ueId: 'ue31',
    prompt:
      'Dans un diagramme de cas d’utilisation UML, expliquez la différence entre les relations « include », « extend » et la généralisation.',
    modelAnswer:
      'La relation « include » indique qu’un cas d’utilisation de base appelle obligatoirement et systématiquement un sous-cas inclus (réutilisation). La relation « extend » modélise un comportement optionnel ou conditionnel qui enrichit un cas de base à un point d’extension. La généralisation exprime une spécialisation (héritage) entre acteurs ou entre cas d’utilisation.',
    keyConcepts: [
      { label: 'include = obligatoire / systématique', keywords: ['include', 'obligatoire', 'systematique', 'toujours', 'inclus'] },
      { label: 'extend = optionnel / conditionnel', keywords: ['extend', 'optionnel', 'conditionnel', 'facultatif', 'extension'] },
      { label: 'Généralisation = spécialisation / héritage', keywords: ['generalisation', 'heritage', 'specialisation', 'acteur'] },
    ],
  },
  {
    id: 'qro-gi322a-6',
    subjectCode: 'GI 322A',
    ueId: 'ue31',
    prompt:
      'Quelle est la différence entre une agrégation et une composition dans un diagramme de classes UML ?',
    modelAnswer:
      'L’agrégation (losange vide) est une relation tout-partie faible : les composants peuvent exister indépendamment du tout et être partagés. La composition (losange plein) est une relation tout-partie forte : le cycle de vie de la partie dépend entièrement de celui du tout ; la destruction du composite entraîne la destruction de ses composants.',
    keyConcepts: [
      { label: 'Agrégation : lien faible / losange vide', keywords: ['agregation', 'losange vide', 'faible', 'independamment', 'independant'] },
      { label: 'Composition : lien fort / losange plein', keywords: ['composition', 'losange plein', 'fort', 'depend'] },
      { label: 'Cycle de vie / destruction', keywords: ['cycle de vie', 'destruction', 'detruit', 'supprime'] },
    ],
  },
  {
    id: 'qro-gi322a-7',
    subjectCode: 'GI 322A',
    ueId: 'ue31',
    prompt:
      'Expliquez l’intérêt de la visibilité (+, -, #, ~) et des multiplicités (0..1, 1..*, *) dans un diagramme de classes UML.',
    modelAnswer:
      'Les symboles de visibilité contrôlent l’encapsulation : + (public), - (private), # (protected) et ~ (package). Les multiplicités placées aux extrémités d’une association indiquent combien d’instances d’une classe peuvent être liées à une instance de l’autre classe (ex. 1..* signifie au moins un, 0..1 optionnel, * zéro à plusieurs).',
    keyConcepts: [
      { label: 'Symboles de visibilité', keywords: ['public', 'private', 'protected', 'package', 'encapsulation'] },
      { label: 'Nombre d’instances liées', keywords: ['multiplicite', 'instance', 'nombre', 'extremite', 'association'] },
      { label: 'Signification 0..1 / 1..* / *', keywords: ['optionnel', 'au moins un', 'plusieurs', 'zero'] },
    ],
  },
  {
    id: 'qro-gi322a-8',
    subjectCode: 'GI 322A',
    ueId: 'ue31',
    prompt:
      'Qu’est-ce qu’un diagramme de séquence UML et quelle est la différence entre un message synchrone et un message asynchrone ?',
    modelAnswer:
      'Le diagramme de séquence représente les interactions temporelles entre objets/acteurs le long de lignes de vie (temps descendant). Avec un message synchrone (flèche pleine), l’émetteur se bloque et attend la réponse avant de poursuivre. Avec un message asynchrone (flèche ouverte), l’émetteur poursuit son exécution sans attendre le retour.',
    keyConcepts: [
      { label: 'Interactions chronologiques / lignes de vie', keywords: ['ligne de vie', 'temps', 'chronologique', 'interaction', 'ordre'] },
      { label: 'Synchrone = bloquant / attente', keywords: ['synchrone', 'bloquant', 'attend', 'attente', 'fleche pleine'] },
      { label: 'Asynchrone = non bloquant', keywords: ['asynchrone', 'non bloquant', 'sans attendre', 'continue', 'fleche ouverte'] },
    ],
  },
  {
    id: 'qro-gi322a-9',
    subjectCode: 'GI 322A',
    ueId: 'ue31',
    prompt:
      'Quelle est la différence entre un diagramme d’états-transitions et un diagramme d’activité en UML ?',
    modelAnswer:
      'Le diagramme d’états-transitions décrit le cycle de vie d’un seul objet en montrant les états qu’il traverse suite à des événements déclencheurs, gardes et actions. Le diagramme d’activité décrit le flux de travail (workflow) d’un processus ou d’un algorithme, avec décisions, boucles, partitions (couloirs) et exécutions parallèles (fork/join).',
    keyConcepts: [
      { label: 'États-transitions = cycle de vie d’un objet', keywords: ['etat', 'transition', 'cycle de vie', 'objet', 'evenement'] },
      { label: 'Activité = flux / processus', keywords: ['activite', 'flux', 'workflow', 'processus', 'algorithme'] },
      { label: 'Parallélisme / décisions', keywords: ['parallele', 'fork', 'join', 'decision', 'garde', 'couloir'] },
    ],
  },
  {
    id: 'qro-gi322a-10',
    subjectCode: 'GI 322A',
    ueId: 'ue31',
    prompt:
      'Distinguez la vérification et la validation logicielle, et expliquez la différence entre tests boîte noire et boîte blanche.',
    modelAnswer:
      'La vérification contrôle que le logiciel est construit conformément aux spécifications techniques (« construisons-nous bien le produit ? »). La validation vérifie qu’il répond réellement aux besoins de l’utilisateur final (« construisons-nous le bon produit ? »). Les tests boîte noire s’appuient uniquement sur les entrées/sorties spécifiées sans lire le code, tandis que les tests boîte blanche analysent la structure interne et les chemins d’exécution du code.',
    keyConcepts: [
      { label: 'Vérification vs validation', keywords: ['verification', 'validation', 'specification', 'besoin'] },
      { label: 'Boîte noire = entrées/sorties', keywords: ['boite noire', 'entree', 'sortie', 'sans code', 'externe'] },
      { label: 'Boîte blanche = code / structure interne', keywords: ['boite blanche', 'code', 'interne', 'chemin', 'couverture'] },
    ],
  },

  // ======================== GI 323 — Bases NoSQL (10) ========================
  {
    id: 'qro-gi323-1',
    subjectCode: 'GI 323',
    ueId: 'ue31',
    prompt:
      'Définissez une base de données NoSQL et expliquez dans quel contexte elle se distingue d’une base relationnelle (SQL).',
    modelAnswer:
      'NoSQL (« Not Only SQL ») désigne une famille de SGBD ne reposant pas nécessairement sur le modèle relationnel en tables strictes. Ces systèmes sont conçus pour gérer des données flexibles (sans schéma rigide), distribuées sur plusieurs serveurs (scalabilité horizontale) ou très volumineuses. Les bases relationnelles restent préférables lorsqu’une forte intégrité transactionnelle et des jointures complexes sont indispensables.',
    keyConcepts: [
      { label: 'Modèle non relationnel / flexible', keywords: ['non relationnel', 'not only sql', 'flexible', 'schema'] },
      { label: 'Distribution et volumétrie', keywords: ['distribue', 'volumineu', 'scalabilite', 'grand volume', 'horizontale'] },
      { label: 'Cas favorable au relationnel', keywords: ['relationnel', 'sql', 'transaction', 'integrite', 'jointure'] },
    ],
  },
  {
    id: 'qro-gi323-2',
    subjectCode: 'GI 323',
    ueId: 'ue31',
    prompt:
      'Citez les quatre grandes familles de bases NoSQL, le principe de chacune et un exemple de SGBD associé.',
    modelAnswer:
      '1) Document : données organisées en documents flexibles (ex. MongoDB). 2) Clé-valeur : association directe clé → valeur (ex. Redis). 3) Colonnes (familles de colonnes) : données regroupées par colonnes distribuées (ex. Cassandra). 4) Graphe : nœuds et relations interconnectées (ex. Neo4j).',
    keyConcepts: [
      { label: 'Document — MongoDB', keywords: ['document', 'mongodb'] },
      { label: 'Clé-valeur — Redis', keywords: ['cle', 'valeur', 'redis'] },
      { label: 'Colonnes — Cassandra', keywords: ['colonne', 'cassandra'] },
      { label: 'Graphe — Neo4j', keywords: ['graphe', 'noeud', 'relation', 'neo4j'] },
    ],
  },
  {
    id: 'qro-gi323-3',
    subjectCode: 'GI 323',
    ueId: 'ue31',
    prompt:
      'Dans MongoDB, expliquez la hiérarchie entre base de données, collection et document, ainsi que le rôle du champ _id.',
    modelAnswer:
      'MongoDB est une base orientée documents : une base regroupe des collections (analogues souples des tables), qui stockent des documents (analogues des enregistrements). Chaque document possède généralement un champ _id qui joue le rôle d’identifiant unique au sein de sa collection, généré automatiquement s’il n’est pas fourni.',
    keyConcepts: [
      { label: 'Collection regroupe des documents', keywords: ['collection', 'document', 'table', 'ligne', 'enregistrement'] },
      { label: 'Structure souple / orientée documents', keywords: ['orientee document', 'flexible', 'schema'] },
      { label: 'Champ _id unique', keywords: ['_id', 'identifiant unique', 'cle primaire', 'unique'] },
    ],
  },
  {
    id: 'qro-gi323-4',
    subjectCode: 'GI 323',
    ueId: 'ue31',
    prompt:
      'Quelle est la différence entre JSON et BSON dans MongoDB, et pourquoi des documents d’une même collection peuvent-ils différer ?',
    modelAnswer:
      'JSON est un format texte lisible utilisé pour représenter et échanger les documents, tandis que BSON (Binary JSON) est le format binaire interne utilisé par MongoDB pour le stockage et le parcours efficace, supportant des types supplémentaires (dates, ObjectId, nombres typés). Grâce à l’absence de schéma figé imposé, deux documents d’une même collection peuvent posséder des champs légèrement différents.',
    keyConcepts: [
      { label: 'JSON = format texte', keywords: ['json', 'texte', 'lisible', 'echange'] },
      { label: 'BSON = format binaire typé', keywords: ['bson', 'binaire', 'stockage', 'types', 'objectid', 'date'] },
      { label: 'Flexibilité de schéma', keywords: ['flexible', 'schema', 'different', 'optionnel', 'champ'] },
    ],
  },
  {
    id: 'qro-gi323-5',
    subjectCode: 'GI 323',
    ueId: 'ue31',
    prompt:
      'Expliquez la différence entre filtrage et projection dans une requête MongoDB, et donnez deux opérateurs de comparaison ou de mise à jour.',
    modelAnswer:
      'Le filtrage sélectionne quels documents correspondent aux critères (ex. prix > 100 avec $gt, $gte, $lt, $lte, $eq, $in et conditions logiques $and / $or). La projection choisit uniquement les champs à retourner ou masquer dans les documents retenus. Pour les modifications, $set modifie ou ajoute un champ, et $inc incrémente une valeur numérique.',
    keyConcepts: [
      { label: 'Filtrage = sélectionner les documents', keywords: ['filtrage', 'filtre', 'critere', 'selectionner', 'documents'] },
      { label: 'Projection = choisir les champs', keywords: ['projection', 'champs', 'afficher', 'masquer'] },
      { label: 'Opérateurs MongoDB', keywords: ['$eq', '$gt', '$gte', '$lt', '$lte', '$in', '$set', '$inc', '$and', '$or'] },
    ],
  },
  {
    id: 'qro-gi323-6',
    subjectCode: 'GI 323',
    ueId: 'ue31',
    prompt:
      'Comparez les deux stratégies de modélisation NoSQL : l’embarquement (embedding) et la référence.',
    modelAnswer:
      'L’embarquement consiste à imbriquer les données liées directement dans un même document : la lecture est simplifiée (un seul accès), mais cela peut provoquer de la duplication ou des documents trop volumineux. La référence stocke les identifiants vers d’autres documents séparés : les données sont mieux séparées et sans duplication massive, mais nécessitent des accès supplémentaires.',
    keyConcepts: [
      { label: 'Embarquement : lecture rapide / limite taille', keywords: ['embarquement', 'imbrique', 'meme document', 'lecture', 'duplication', 'volumineux'] },
      { label: 'Référence : identifiants / séparation', keywords: ['reference', 'identifiant', 'separe', 'separation'] },
      { label: 'Compromis accès supplémentaires', keywords: ['acces supplementaire', 'jointure', 'lookup', 'compromis'] },
    ],
  },
  {
    id: 'qro-gi323-7',
    subjectCode: 'GI 323',
    ueId: 'ue31',
    prompt:
      'Pourquoi la modélisation d’une base NoSQL doit-elle être guidée par les besoins de lecture et d’écriture ?',
    modelAnswer:
      'Contrairement au relationnel normalisé centré sur la réduction stricte de redondance, NoSQL optimise les accès applicatifs : on regroupe dans un même document les données fréquemment consultées ensemble (embarquement) pour éviter les lectures multiples, et on sépare par référence les données très volumineuses, souvent modifiées ou partagées afin d’éviter les incohérences dues à la duplication.',
    keyConcepts: [
      { label: 'Concevoir selon les accès', keywords: ['besoin', 'lecture', 'ecriture', 'acces', 'requete'] },
      { label: 'Données lues ensemble', keywords: ['ensemble', 'embarquement', 'performance', 'eviter'] },
      { label: 'Risques de duplication / incohérence', keywords: ['duplication', 'incoherence', 'mise a jour', 'volumineux'] },
    ],
  },
  {
    id: 'qro-gi323-8',
    subjectCode: 'GI 323',
    ueId: 'ue31',
    prompt:
      'Qu’est-ce qu’un pipeline d’agrégation dans MongoDB ? Citez quatre étapes et leurs fonctions.',
    modelAnswer:
      'Un pipeline d’agrégation enchaîne plusieurs étapes successives de transformation et d’analyse des documents (au-delà d’une simple recherche). Principales étapes : $match (filtrer), $group (regrouper et calculer des statistiques), $project (sélectionner ou calculer des champs), $sort (trier), $limit (limiter le nombre de résultats) et $lookup (associer des données d’une autre collection).',
    keyConcepts: [
      { label: 'Enchaînement d’étapes d’analyse', keywords: ['pipeline', 'etape', 'transformation', 'analyse', 'enchainer'] },
      { label: '$match / $group', keywords: ['$match', '$group', 'filtrer', 'regrouper', 'calcul'] },
      { label: '$project / $sort / $limit / $lookup', keywords: ['$project', '$sort', '$limit', '$lookup', 'trier', 'limiter', 'associer'] },
    ],
  },
  {
    id: 'qro-gi323-9',
    subjectCode: 'GI 323',
    ueId: 'ue31',
    prompt:
      'Dans un pipeline d’agrégation, pourquoi est-il pertinent de placer $match avant $group ?',
    modelAnswer:
      'Placer $match en amont de $group réduit immédiatement le nombre de documents transmis aux étapes suivantes. Le regroupement et les calculs statistiques traitent donc beaucoup moins de données, ce qui diminue la charge mémoire et accélère l’exécution globale du pipeline (et permet éventuellement d’exploiter un index).',
    keyConcepts: [
      { label: 'Réduction du volume traité', keywords: ['reduire', 'moins de documents', 'volume', 'filtrer avant', 'amont'] },
      { label: 'Gain de performance / mémoire', keywords: ['performance', 'rapide', 'memoire', 'accelere', 'cout'] },
      { label: 'Exploitation d’index possible', keywords: ['index', 'optimiser', 'efficace'] },
    ],
  },
  {
    id: 'qro-gi323-10',
    subjectCode: 'GI 323',
    ueId: 'ue31',
    prompt:
      'Quel est le rôle d’un index dans MongoDB, pourquoi ne faut-il pas indexer tous les champs, et que signifie le principe du moindre privilège ?',
    modelAnswer:
      'Un index accélère les recherches en évitant un parcours complet de la collection. Cependant, chaque index occupe de l’espace disque/mémoire et augmente le coût des écritures (insertions, mises à jour, suppressions) qui doivent maintenir l’index à jour. En administration, le principe du moindre privilège consiste à n’accorder à chaque utilisateur ou rôle que les droits strictement nécessaires à sa tâche afin de limiter les risques de sécurité.',
    keyConcepts: [
      { label: 'Éviter le parcours complet', keywords: ['index', 'accelere', 'parcours complet', 'scan', 'recherche'] },
      { label: 'Coût espace et écritures', keywords: ['espace', 'stockage', 'ecriture', 'ralentir', 'cout', 'maintenance'] },
      { label: 'Principe du moindre privilège', keywords: ['moindre privilege', 'droits', 'role', 'securite', 'strictement necessaire'] },
    ],
  },

  // ======================== GI 343 — E-Commerce (10) ========================
  {
    id: 'qro-gi343-1',
    subjectCode: 'GI 343',
    ueId: 'ue31',
    prompt:
      'Définissez le commerce électronique (e-commerce) et distinguez-le du m-commerce.',
    modelAnswer:
      'Le commerce électronique (e-commerce) désigne la vente et l’achat de biens ou de services (ainsi que les transactions et échanges d’informations associés) effectués à distance via des réseaux électroniques comme Internet. Le m-commerce (commerce mobile) est une sous-catégorie du e-commerce réalisée spécifiquement depuis un appareil mobile (smartphone, tablette, application dédiée ou paiement mobile).',
    keyConcepts: [
      { label: 'Transaction via réseaux électroniques', keywords: ['achat', 'vente', 'bien', 'service', 'internet', 'reseau'] },
      { label: 'M-commerce sur terminal mobile', keywords: ['m-commerce', 'mobile', 'smartphone', 'tablette', 'application'] },
      { label: 'Relation de sous-ensemble', keywords: ['sous-categorie', 'branche', 'extension', 'mobilite'] },
    ],
  },
  {
    id: 'qro-gi343-2',
    subjectCode: 'GI 343',
    ueId: 'ue31',
    prompt:
      'Décrivez les modèles économiques B2B, B2C, C2C et B2G avec un exemple pour chacun.',
    modelAnswer:
      'B2B (Business to Business) : transactions entre entreprises (ex. grossiste vendant à un détaillant). B2C (Business to Consumer) : vente d’une entreprise au consommateur final (ex. boutique en ligne grand public). C2C (Consumer to Consumer) : échanges entre particuliers via une plateforme (ex. petites annonces). B2G (Business to Government) : prestations d’entreprises vers l’administration publique (ex. marchés publics).',
    keyConcepts: [
      { label: 'B2B : entre entreprises', keywords: ['b2b', 'entreprise', 'grossiste', 'fournisseur'] },
      { label: 'B2C : entreprise vers consommateur', keywords: ['b2c', 'consommateur', 'client final', 'particulier', 'boutique'] },
      { label: 'C2C : entre particuliers', keywords: ['c2c', 'particuliers', 'plateforme', 'annonce'] },
      { label: 'B2G : entreprise vers État/administration', keywords: ['b2g', 'etat', 'administration', 'marche public', 'gouvernement'] },
    ],
  },
  {
    id: 'qro-gi343-3',
    subjectCode: 'GI 343',
    ueId: 'ue31',
    prompt:
      'Citez les principaux avantages et freins du e-commerce pour le commerçant et pour le client (notamment en contexte africain/camerounais).',
    modelAnswer:
      'Avantages : disponibilité 24h/24, réduction des coûts de boutique physique, élargissement géographique du marché, gain de temps et comparaison des prix pour le client. Freins : manque de confiance, crainte des fraudes et arnaques, impossibilité d’essayer physiquement le produit, connectivité Internet instable, coûts et difficultés logistiques de livraison du dernier kilomètre.',
    keyConcepts: [
      { label: 'Avantages disponibilité et portée', keywords: ['24h', 'marche', 'cout', 'comparaison', 'gain de temps', 'accessible'] },
      { label: 'Frein confiance et fraude', keywords: ['confiance', 'fraude', 'arnaque', 'securite'] },
      { label: 'Freins logistiques / techniques', keywords: ['livraison', 'logistique', 'connexion', 'internet', 'essayer', 'toucher'] },
    ],
  },
  {
    id: 'qro-gi343-4',
    subjectCode: 'GI 343',
    ueId: 'ue31',
    prompt:
      'Présentez l’architecture fonctionnelle type d’une plateforme e-commerce (front-office et back-office).',
    modelAnswer:
      'Le front-office est l’interface visible par le client : catalogue produits, moteur de recherche, fiches détaillées, panier d’achat, tunnel de commande, paiement et espace client. Le back-office est l’espace d’administration réservé au marchand : gestion des stocks et des prix, suivi et expédition des commandes, gestion des clients (CRM), promotions, facturation et tableaux de bord statistiques.',
    keyConcepts: [
      { label: 'Front-office : parcours client', keywords: ['front-office', 'front office', 'client', 'catalogue', 'panier', 'commande'] },
      { label: 'Back-office : gestion marchand', keywords: ['back-office', 'back office', 'admin', 'stock', 'expedition', 'statistique'] },
      { label: 'Passerelle de paiement / sécurité', keywords: ['paiement', 'facturation', 'crm', 'promotion'] },
    ],
  },
  {
    id: 'qro-gi343-5',
    subjectCode: 'GI 343',
    ueId: 'ue31',
    prompt:
      'Comparez les principaux moyens de paiement utilisés en e-commerce au Cameroun (Mobile Money, carte bancaire, paiement à la livraison).',
    modelAnswer:
      'Le Mobile Money (MTN MoMo, Orange Money) offre une forte adoption et un paiement instantané sans compte bancaire classique, avec des frais de transaction. La carte bancaire (Visa/Mastercard) facilite les paiements internationaux mais exige une bancarisation et une vigilance antifraude (3D Secure). Le paiement à la livraison (Cash on Delivery) rassure les clients méfiants mais augmente les risques de refus et de coûts logistiques.',
    keyConcepts: [
      { label: 'Mobile Money (accessibilité)', keywords: ['mobile money', 'mtn', 'orange money', 'momo', 'instantane', 'non bancarise'] },
      { label: 'Carte bancaire (international / fraude)', keywords: ['carte bancaire', 'visa', 'mastercard', 'international', '3d secure'] },
      { label: 'Paiement à la livraison (COD)', keywords: ['livraison', 'cash on delivery', 'espece', 'confiance', 'refus'] },
    ],
  },
  {
    id: 'qro-gi343-6',
    subjectCode: 'GI 343',
    ueId: 'ue31',
    prompt:
      'Expliquez le rôle du protocole HTTPS / TLS et de l’authentification forte dans la sécurisation d’un site e-commerce.',
    modelAnswer:
      'HTTPS s’appuie sur TLS pour chiffrer les échanges entre le navigateur et le serveur (confidentialité), garantir l’intégrité des données (absence de modification en transit) et authentifier le site via un certificat numérique. L’authentification forte (2FA/OTP) réduit les risques d’usurpation de compte et de paiement frauduleux.',
    keyConcepts: [
      { label: 'Chiffrement / confidentialité TLS', keywords: ['https', 'tls', 'ssl', 'chiffre', 'confidentialite'] },
      { label: 'Intégrité et certificat serveur', keywords: ['integrite', 'certificat', 'authentifier', 'serveur'] },
      { label: 'Authentification forte / OTP', keywords: ['authentification', '2fa', 'otp', 'double facteur', 'fraude'] },
    ],
  },
  {
    id: 'qro-gi343-7',
    subjectCode: 'GI 343',
    ueId: 'ue31',
    prompt:
      'Qu’est-ce que le droit de rétractation en commerce électronique selon la loi camerounaise n° 2010/012 (article 30) ?',
    modelAnswer:
      'L’article 30 de la loi n° 2010/012 régissant la cybersécurité et la cybercriminalité / commerce électronique au Cameroun accorde au consommateur un délai de rétractation de 7 jours ouvrables à compter de la date de réception physique du bien (ou de conclusion du contrat de service) pour renoncer à son achat sans pénalité, sous réserve des exceptions légales et du retour du produit.',
    keyConcepts: [
      { label: 'Référence loi n° 2010/012 art. 30', keywords: ['2010/012', '2010', 'article 30', 'cameroun'] },
      { label: 'Délai de 7 jours ouvrables', keywords: ['7 jours', 'sept jours', 'ouvrables'] },
      { label: 'Point de départ : réception physique', keywords: ['reception', 'physique', 'livraison', 'retractation', 'renoncer'] },
    ],
  },
  {
    id: 'qro-gi343-8',
    subjectCode: 'GI 343',
    ueId: 'ue31',
    prompt:
      'Expliquez le rôle du référencement naturel (SEO), du référencement payant (SEA) et des réseaux sociaux dans l’acquisition de trafic e-commerce.',
    modelAnswer:
      'Le SEO optimise gratuitement le site (mots-clés, structure, vitesse, contenu pertinent) pour apparaître durablement dans les résultats organiques des moteurs de recherche. Le SEA utilise des annonces payantes (coût par clic) pour obtenir une visibilité immédiate et ciblée. Les réseaux sociaux permettent de bâtir une communauté, d’interagir avec les clients et de générer des ventes via la recommandation et la publicité ciblée.',
    keyConcepts: [
      { label: 'SEO = référencement naturel durable', keywords: ['seo', 'naturel', 'organique', 'gratuit', 'mots cles', 'moteur de recherche'] },
      { label: 'SEA = publicité payante immédiate', keywords: ['sea', 'payant', 'annonce', 'publicite', 'cpc', 'immediat'] },
      { label: 'Réseaux sociaux = communauté / engagement', keywords: ['reseaux sociaux', 'communaute', 'engagement', 'ciblage'] },
    ],
  },
  {
    id: 'qro-gi343-9',
    subjectCode: 'GI 343',
    ueId: 'ue31',
    prompt:
      'Définissez le taux de conversion, le panier moyen et le taux d’abandon de panier en e-commerce.',
    modelAnswer:
      'Le taux de conversion mesure la part des visiteurs qui réalisent un achat effectif (nombre de commandes / nombre de visiteurs × 100). Le panier moyen correspond au montant moyen dépensé par commande (chiffre d’affaires / nombre de commandes). Le taux d’abandon de panier mesure le pourcentage d’utilisateurs qui ajoutent un produit au panier mais quittent le site sans finaliser le paiement.',
    keyConcepts: [
      { label: 'Taux de conversion = commandes / visiteurs', keywords: ['conversion', 'commandes', 'visiteurs', 'achat'] },
      { label: 'Panier moyen = CA / commandes', keywords: ['panier moyen', 'chiffre d affaires', 'montant moyen', 'commande'] },
      { label: 'Abandon de panier', keywords: ['abandon', 'quitte', 'sans payer', 'finaliser'] },
    ],
  },
  {
    id: 'qro-gi343-10',
    subjectCode: 'GI 343',
    ueId: 'ue31',
    prompt:
      'Quelles informations obligatoires et éléments logistiques renforcent la transparence et la fidélisation client dans une boutique en ligne ?',
    modelAnswer:
      'La boutique doit afficher clairement l’identité du vendeur, les caractéristiques exactes des produits, les prix TTC, les frais et délais de livraison, les conditions générales de vente (CGV) et les modalités de retour/remboursement. Côté logistique et fidélisation : suivi de commande, emballage soigné, respect des délais et service après-vente (SAV) réactif.',
    keyConcepts: [
      { label: 'Mentions légales / CGV / prix TTC', keywords: ['cgv', 'identite', 'prix', 'ttc', 'mentions', 'transparence'] },
      { label: 'Conditions livraison et retour', keywords: ['livraison', 'delai', 'frais', 'retour', 'remboursement'] },
      { label: 'Suivi et SAV', keywords: ['suivi', 'sav', 'service apres-vente', 'fidelisation'] },
    ],
  },
];
