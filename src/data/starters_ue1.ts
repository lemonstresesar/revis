import { StarterExercise } from '../types/revision';

/** Assemble des lignes en un texte multi-lignes (énoncés, code, corrections). */
const L = (...lines: string[]): string => lines.join('\n');

export const STARTERS_UE1: StarterExercise[] = [
  // ════════════════════════════════════════════════════════════════════════
  // GI 321 : Programmation Orientée Objet (Java)
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'st-gi321-1',
    subjectCode: 'GI 321',
    ueId: 'ue31',
    title: 'Types primitifs, opérateurs et conversions',
    topic: 'Types simples et expressions : division entière, modulo, cast, débordement, char',
    statement:
      'Le fragment Java ci-dessous compile sans erreur et s’exécute depuis une méthode main. Déroule-le à la main et donne, pour chaque question, la valeur obtenue après exécution de TOUTES les instructions.',
    context: L(
      `int a = 17;`,
      `int b = 4;`,
      `double d = a / b;`,
      `int q = a / b;`,
      `int r = a % b;`,
      `double m = (double) a / b;`,
      `int t = (int) (m * 10);`,
      `byte c = (byte) 200;`,
      `char ch = 'A';`,
      `ch += 2;`,
      `int k = ch + 1;`
    ),
    questions: [
      {
        id: 'st-gi321-1-q1',
        label: 'a)',
        prompt: 'Quelle est la valeur de la variable q ?',
        placeholder: 'Entier',
        answerType: 'number',
        expectedNumeric: 4,
        numericTolerance: 0,
        explanation: L(
          '1. a et b sont deux int : l’opérateur / effectue donc une division entière (le quotient est tronqué, jamais arrondi).',
          '2. 17 / 4 = 4,25 en mathématiques ; on ne garde que la partie entière : 4.',
          'Résultat : q = 4.'
        ),
      },
      {
        id: 'st-gi321-1-q2',
        label: 'b)',
        prompt: 'Quelle valeur affiche System.out.println(d) ?',
        answerType: 'choice',
        choices: ['4.25', '4.0', '4', '4.5'],
        expectedChoice: '4.0',
        explanation: L(
          '1. Dans double d = a / b; l’expression de droite est évaluée AVANT l’affectation, avec les types de ses opérandes : int / int = int, soit 4.',
          '2. Ce 4 est ensuite converti implicitement en double (élargissement) : d vaut 4.0.',
          '3. println affiche un double avec sa partie décimale : 4.0.',
          'Piège classique : croire que le type double de la variable de destination rend la division flottante. Il faut un opérande flottant, par exemple (double) a / b.'
        ),
      },
      {
        id: 'st-gi321-1-q3',
        label: 'c)',
        prompt: 'Quelle est la valeur de r (reste de la division euclidienne) ?',
        placeholder: 'Entier',
        answerType: 'number',
        expectedNumeric: 1,
        numericTolerance: 0,
        explanation: L(
          '1. L’opérateur % renvoie le reste de la division entière : a = b × q + r avec 0 ≤ r < b.',
          '2. 17 = 4 × 4 + 1, donc r = 17 % 4 = 1.',
          'Résultat : r = 1.'
        ),
      },
      {
        id: 'st-gi321-1-q4',
        label: 'd)',
        prompt: 'Quelle est la valeur de la variable t ?',
        placeholder: 'Entier',
        answerType: 'number',
        expectedNumeric: 42,
        numericTolerance: 0,
        explanation: L(
          '1. Dans (double) a / b, le cast est prioritaire sur / : il s’applique à a seul. On calcule donc 17.0 / 4 = 4.25, d’où m = 4.25.',
          '2. m * 10 = 4.25 × 10 = 42.5 (double).',
          '3. Le cast (int) TRONQUE vers zéro (il n’arrondit pas) : (int) 42.5 = 42.',
          'Résultat : t = 42 (et non 43).'
        ),
      },
      {
        id: 'st-gi321-1-q5',
        label: 'e)',
        prompt: 'Quelle est la valeur de la variable c (byte c = (byte) 200;) ?',
        placeholder: 'Entier (peut être négatif)',
        answerType: 'number',
        expectedNumeric: -56,
        numericTolerance: 0,
        explanation: L(
          '1. Un byte tient sur 8 bits signés : plage −128 à 127. La valeur 200 dépasse 127.',
          '2. Le cast (byte) ne garde que les 8 bits de poids faible : 200 = 11001000 en binaire.',
          '3. Le bit de poids fort vaut 1 : le nombre est interprété en complément à deux comme négatif.',
          '4. Calcul : 200 − 256 = −56.',
          'Résultat : c = −56 (débordement silencieux, sans exception).'
        ),
      },
      {
        id: 'st-gi321-1-q6',
        label: 'f)',
        prompt: 'Quelle est la valeur entière de la variable k ? (code Unicode de A : 65)',
        placeholder: 'Entier',
        answerType: 'number',
        expectedNumeric: 68,
        numericTolerance: 0,
        explanation: L(
          '1. ch vaut initialement ’A’, de code 65.',
          '2. L’opérateur composé ch += 2 équivaut à ch = (char) (ch + 2) : 65 + 2 = 67, soit le caractère ’C’.',
          '3. Dans int k = ch + 1, le char est promu en int : 67 + 1 = 68.',
          'Résultat : k = 68.'
        ),
      },
    ],
    takeaway:
      'Toujours typer chaque sous-expression avant de calculer : int/int reste int, un cast tronque, un cast vers un type plus petit peut déborder.',
  },
  {
    id: 'st-gi321-2',
    subjectCode: 'GI 321',
    ueId: 'ue31',
    title: 'Méthodes statiques, passage par valeur et tableaux',
    topic: 'Méthodes statiques, passage de paramètres, tableaux, références',
    statement:
      'On considère la classe utilitaire ci-dessous. En Java, le passage des paramètres se fait toujours par valeur (copie de la valeur primitive ou copie de la référence). Déroule main et réponds aux questions.',
    context: L(
      `public class Outils {`,
      `    static int triple(int x) { x = x * 3; return x; }`,
      ``,
      `    static void incrementer(int[] t) {`,
      `        for (int i = 0; i < t.length; i++) t[i] += 10;`,
      `    }`,
      ``,
      `    static void remplacer(int[] t) {`,
      `        t = new int[] {0, 0, 0};`,
      `    }`,
      ``,
      `    static int somme(int[] t) {`,
      `        int s = 0;`,
      `        for (int v : t) s += v;`,
      `        return s;`,
      `    }`,
      ``,
      `    public static void main(String[] args) {`,
      `        int n = 4;`,
      `        int r = triple(n);`,
      `        int[] tab = {1, 2, 3};`,
      `        incrementer(tab);`,
      `        remplacer(tab);`,
      `        int[] copie = tab;`,
      `        copie[0] = 100;`,
      `        System.out.println(n + " " + r + " " + somme(tab));`,
      `    }`,
      `}`
    ),
    questions: [
      {
        id: 'st-gi321-2-q1',
        label: 'a)',
        prompt: 'Quelle est la valeur de n après l’appel triple(n) ?',
        placeholder: 'Entier',
        answerType: 'number',
        expectedNumeric: 4,
        numericTolerance: 0,
        explanation: L(
          '1. Le paramètre x de triple est une COPIE de la valeur de n (passage par valeur d’un type primitif).',
          '2. L’affectation x = x * 3 modifie uniquement la copie locale x, pas la variable n de main.',
          'Résultat : n vaut toujours 4.'
        ),
      },
      {
        id: 'st-gi321-2-q2',
        label: 'b)',
        prompt: 'Quelle est la valeur de r ?',
        placeholder: 'Entier',
        answerType: 'number',
        expectedNumeric: 12,
        numericTolerance: 0,
        explanation: L(
          '1. triple reçoit 4 : x = 4 × 3 = 12.',
          '2. La méthode retourne la valeur de x, soit 12, qui est affectée à r.',
          'Résultat : r = 12.'
        ),
      },
      {
        id: 'st-gi321-2-q3',
        label: 'c)',
        prompt: 'Juste après incrementer(tab), quelle est la somme des éléments de tab ?',
        placeholder: 'Entier',
        answerType: 'number',
        expectedNumeric: 36,
        numericTolerance: 0,
        explanation: L(
          '1. Initialement tab = {1, 2, 3}.',
          '2. incrementer reçoit une copie de la RÉFÉRENCE : elle désigne le même tableau sur le tas. Modifier t[i] modifie donc le tableau de main.',
          '3. Chaque élément augmente de 10 : tab = {11, 12, 13}.',
          '4. Somme : 11 + 12 + 13 = 36.',
          'Résultat : 36.'
        ),
      },
      {
        id: 'st-gi321-2-q4',
        label: 'd)',
        prompt: 'Après remplacer(tab), que vaut tab[0] ?',
        placeholder: 'Entier',
        answerType: 'number',
        expectedNumeric: 11,
        numericTolerance: 0,
        explanation: L(
          '1. Dans remplacer, le paramètre t est une copie locale de la référence vers le tableau {11, 12, 13}.',
          '2. L’instruction t = new int[] {0, 0, 0} fait pointer la variable locale t vers un NOUVEAU tableau ; la référence tab de main n’est pas modifiée.',
          '3. À la sortie de la méthode, le nouveau tableau est abandonné ; tab désigne toujours {11, 12, 13}.',
          'Résultat : tab[0] = 11.'
        ),
      },
      {
        id: 'st-gi321-2-q5',
        label: 'e)',
        prompt: 'Quelle valeur est calculée par somme(tab) à la dernière ligne de main (après copie[0] = 100) ?',
        placeholder: 'Entier',
        answerType: 'number',
        expectedNumeric: 125,
        numericTolerance: 0,
        explanation: L(
          '1. int[] copie = tab; copie la référence, pas le contenu : copie et tab désignent le MÊME tableau.',
          '2. copie[0] = 100 modifie donc l’élément 0 de ce tableau : tab = {100, 12, 13}.',
          '3. Somme : 100 + 12 + 13 = 125.',
          'Résultat : 125. La ligne affichée est donc « 4 12 125 ».'
        ),
      },
      {
        id: 'st-gi321-2-q6',
        label: 'f)',
        prompt: 'Que vaut l’expression booléenne tab == copie à la fin de main ?',
        answerType: 'choice',
        choices: ['false, car les deux tableaux ont des contenus différents', 'Erreur de compilation', 'true, car les deux références désignent le même objet', 'false, car == compare toujours les contenus'],
        expectedChoice: 'true, car les deux références désignent le même objet',
        explanation: L(
          '1. Pour des objets (dont les tableaux), == compare les références, c’est-à-dire les adresses.',
          '2. copie a été initialisée par copie = tab : les deux variables contiennent la même adresse.',
          'Résultat : true. (Pour comparer le contenu de deux tableaux distincts, on utiliserait Arrays.equals.)'
        ),
      },
    ],
    takeaway:
      'Passage par valeur : une primitive copiée n’est jamais modifiée ; une référence copiée permet de modifier l’objet pointé mais pas de réaffecter la variable de l’appelant.',
  },
  {
    id: 'st-gi321-3',
    subjectCode: 'GI 321',
    ueId: 'ue31',
    title: 'Classes, héritage et polymorphisme : comptes bancaires',
    topic: 'Constructeurs, this(), static, super, redéfinition, liaison dynamique, typage statique',
    statement:
      'Les classes Compte et CompteEpargne sont écrites dans le même package. La méthode main (classe de test, autre fichier) est donnée en bas du bloc. Déroule l’exécution et réponds aux questions.',
    context: L(
      `class Compte {`,
      `    private static int nbComptes = 0;`,
      `    private final String numero;`,
      `    protected double solde;`,
      ``,
      `    Compte(String numero, double solde) {`,
      `        this.numero = numero;`,
      `        this.solde = solde;`,
      `        nbComptes++;`,
      `    }`,
      `    Compte(String numero) { this(numero, 1000); }`,
      ``,
      `    void deposer(double m) { solde += m; }`,
      `    boolean retirer(double m) {`,
      `        if (m > solde) return false;`,
      `        solde -= m;`,
      `        return true;`,
      `    }`,
      `    double getSolde() { return solde; }`,
      `    static int getNbComptes() { return nbComptes; }`,
      `}`,
      ``,
      `class CompteEpargne extends Compte {`,
      `    private double taux;`,
      `    CompteEpargne(String numero, double solde, double taux) {`,
      `        super(numero, solde);`,
      `        this.taux = taux;`,
      `    }`,
      `    void ajouterInterets() { solde += solde * taux; }`,
      `    @Override boolean retirer(double m) {`,
      `        if (m > solde - 100) return false;`,
      `        return super.retirer(m);`,
      `    }`,
      `}`,
      ``,
      `// ----- main (classe de test) -----`,
      `Compte c1 = new Compte("A1", 500);`,
      `Compte c2 = new Compte("A2");`,
      `Compte c3 = c1;`,
      `c3.deposer(250);`,
      `CompteEpargne e1 = new CompteEpargne("E1", 2000, 0.05);`,
      `Compte c4 = e1;`,
      `e1.ajouterInterets();`,
      `boolean r1 = c4.retirer(2050);`,
      `boolean r2 = c4.retirer(2000);`
    ),
    questions: [
      {
        id: 'st-gi321-3-q1',
        label: 'a)',
        prompt: 'Quel est le solde de c1 (c1.getSolde()) à la fin de l’exécution ?',
        placeholder: 'Nombre',
        answerType: 'number',
        expectedNumeric: 750,
        numericTolerance: 0,
        explanation: L(
          '1. c1 est créé avec un solde de 500.',
          '2. Compte c3 = c1; copie la référence : c3 et c1 désignent le MÊME objet (aucune nouvelle instance).',
          '3. c3.deposer(250) modifie cet objet : 500 + 250 = 750.',
          'Résultat : c1.getSolde() = 750.'
        ),
      },
      {
        id: 'st-gi321-3-q2',
        label: 'b)',
        prompt: 'Quel est le solde de c2 ? (c2 est créé avec le constructeur à un seul paramètre)',
        placeholder: 'Nombre',
        answerType: 'number',
        expectedNumeric: 1000,
        numericTolerance: 0,
        explanation: L(
          '1. new Compte("A2") appelle le constructeur Compte(String numero).',
          '2. Celui-ci délègue au constructeur principal par this(numero, 1000) (chaînage de constructeurs) : le solde vaut 1000.',
          'Résultat : c2.getSolde() = 1000.'
        ),
      },
      {
        id: 'st-gi321-3-q3',
        label: 'c)',
        prompt: 'Que renvoie Compte.getNbComptes() à la fin de l’exécution ?',
        placeholder: 'Entier',
        answerType: 'number',
        expectedNumeric: 3,
        numericTolerance: 0,
        explanation: L(
          '1. nbComptes est un attribut static : un seul exemplaire, partagé par toutes les instances, incrémenté dans le constructeur principal.',
          '2. Objets réellement créés par new : c1, c2 et e1 (le constructeur de CompteEpargne appelle super(...), qui incrémente une fois).',
          '3. c3 et c4 sont de simples références vers des objets existants : elles ne créent rien.',
          'Résultat : 3.'
        ),
      },
      {
        id: 'st-gi321-3-q4',
        label: 'd)',
        prompt: 'Quelles sont les valeurs de r1 et r2 ?',
        answerType: 'choice',
        choices: ['true et true', 'true et false', 'false et true', 'false et false'],
        expectedChoice: 'false et true',
        explanation: L(
          '1. Solde de e1 après intérêts : 2000 + 2000 × 0,05 = 2100.',
          '2. c4 a pour type statique Compte mais pour type réel CompteEpargne : la liaison dynamique exécute la version REDÉFINIE de retirer.',
          '3. r1 : 2050 > 2100 − 100 = 2000 est vrai, donc la méthode renvoie false (solde inchangé).',
          '4. r2 : 2000 > 2000 est faux, donc on appelle super.retirer(2000) : 2000 > 2100 est faux, le solde devient 2100 − 2000 = 100 et la méthode renvoie true.',
          'Résultat : r1 = false et r2 = true.'
        ),
      },
      {
        id: 'st-gi321-3-q5',
        label: 'e)',
        prompt: 'Quel est le solde final de e1 ?',
        placeholder: 'Nombre',
        answerType: 'number',
        expectedNumeric: 100,
        numericTolerance: 0,
        explanation: L(
          '1. Après ajouterInterets : solde = 2000 + 2000 × 0,05 = 2100.',
          '2. Le retrait de 2050 est refusé (r1 = false) : solde inchangé.',
          '3. Le retrait de 2000 est accepté : 2100 − 2000 = 100.',
          'Résultat : e1.getSolde() = 100.'
        ),
      },
      {
        id: 'st-gi321-3-q6',
        label: 'f)',
        prompt: 'On ajoute à la fin de main l’instruction c4.ajouterInterets(); Que se passe-t-il ?',
        answerType: 'choice',
        choices: [
          'Le code compile et ajoute les intérêts, car l’objet réel est un CompteEpargne',
          'Le code compile mais lève une ClassCastException à l’exécution',
          'Le code compile mais lève une NullPointerException à l’exécution',
          'Erreur de compilation : ajouterInterets() n’existe pas dans le type Compte',
        ],
        expectedChoice: 'Erreur de compilation : ajouterInterets() n’existe pas dans le type Compte',
        explanation: L(
          '1. Le compilateur ne connaît que le type STATIQUE de la référence : c4 est déclarée Compte.',
          '2. La classe Compte ne possède pas de méthode ajouterInterets() : l’appel est refusé dès la compilation, même si l’objet pointé est bien un CompteEpargne.',
          '3. Pour l’appeler, il faudrait un downcast contrôlé : if (c4 instanceof CompteEpargne ce) { ce.ajouterInterets(); }.',
          'Résultat : erreur de compilation.'
        ),
      },
    ],
    takeaway:
      'Type statique = ce que le compilateur autorise ; type dynamique = quelle version redéfinie s’exécute. Une affectation de référence ne crée jamais d’objet.',
  },
  {
    id: 'st-gi321-4',
    subjectCode: 'GI 321',
    ueId: 'ue31',
    title: 'Exceptions, collections et JDBC',
    topic: 'try / catch / finally, exceptions vérifiées, List / Set / Map, PreparedStatement',
    statement:
      'Une application de suivi d’étudiants utilise trois extraits de code indépendants (méthode diviser, collections, requête JDBC). Étudie chaque extrait puis réponds aux questions.',
    context: L(
      `// ----- Extrait 1 -----`,
      `static int diviser(int a, int b) {`,
      `    try {`,
      `        return a / b;`,
      `    } catch (ArithmeticException e) {`,
      `        return -1;`,
      `    } finally {`,
      `        System.out.print("F");`,
      `    }`,
      `}`,
      `System.out.println(diviser(10, 0));`,
      ``,
      `// ----- Extrait 2 -----`,
      `List<String> noms = new ArrayList<>(List.of("Ali", "Bea", "Ali", "Cyr", "Bea", "Ali"));`,
      `Set<String> uniques = new HashSet<>(noms);`,
      `Map<String, Integer> freq = new HashMap<>();`,
      `for (String n : noms) freq.merge(n, 1, Integer::sum);`,
      ``,
      `// ----- Extrait 3 : table etudiants (nom, filiere, note) -----`,
      `// Ali GI 14 | Bea GI 11.5 | Cyr GI 12 | Dan RT 15 | Eve GI 9`,
      `String sql = "SELECT nom FROM etudiants WHERE filiere = ? AND note >= ?";`,
      `PreparedStatement ps = cn.prepareStatement(sql);`,
      `ps.setString(1, "GI");`,
      `ps.setDouble(2, 12.0);`,
      `ResultSet rs = ps.executeQuery();`
    ),
    questions: [
      {
        id: 'st-gi321-4-q1',
        label: 'a)',
        prompt: 'Extrait 1 : quel texte exact est affiché sur la console par println(diviser(10, 0)) ?',
        placeholder: 'Texte affiché',
        answerType: 'text',
        acceptedTexts: ['F-1', 'F -1', 'F−1'],
        explanation: L(
          '1. diviser(10, 0) : l’expression 10 / 0 sur des int lève une ArithmeticException.',
          '2. Le bloc catch capture l’exception et prépare le retour de la valeur −1.',
          '3. Le bloc finally s’exécute dans tous les cas, avant que la méthode ne rende réellement la main : il affiche « F » (print, sans retour à la ligne).',
          '4. La méthode retourne alors −1 et println l’affiche à la suite.',
          'Résultat : F-1.'
        ),
      },
      {
        id: 'st-gi321-4-q2',
        label: 'b)',
        prompt: 'Parmi ces exceptions, laquelle est vérifiée (checked) et doit donc être capturée ou déclarée avec throws ?',
        answerType: 'choice',
        choices: ['ArithmeticException', 'NullPointerException', 'SQLException', 'IllegalArgumentException'],
        expectedChoice: 'SQLException',
        explanation: L(
          '1. Les exceptions non vérifiées héritent de RuntimeException (ArithmeticException, NullPointerException, IllegalArgumentException) : le compilateur n’impose rien.',
          '2. SQLException hérite directement de Exception sans passer par RuntimeException : elle est vérifiée. Toute méthode qui l’appelle doit la capturer (try/catch) ou la déclarer (throws).',
          'Résultat : SQLException. C’est pourquoi le code JDBC est toujours entouré d’un try/catch ou d’un try-with-resources.'
        ),
      },
      {
        id: 'st-gi321-4-q3',
        label: 'c)',
        prompt: 'Extrait 2 : quelle est la taille de l’ensemble uniques (uniques.size()) ?',
        placeholder: 'Entier',
        answerType: 'number',
        expectedNumeric: 3,
        numericTolerance: 0,
        explanation: L(
          '1. La liste noms contient 6 éléments : Ali, Bea, Ali, Cyr, Bea, Ali.',
          '2. Un HashSet n’accepte pas de doublons (comparaison par equals/hashCode) : seules les valeurs distinctes sont conservées.',
          '3. Valeurs distinctes : Ali, Bea, Cyr.',
          'Résultat : uniques.size() = 3.'
        ),
      },
      {
        id: 'st-gi321-4-q4',
        label: 'd)',
        prompt: 'Extrait 2 : que vaut freq.get("Ali") ?',
        placeholder: 'Entier',
        answerType: 'number',
        expectedNumeric: 3,
        numericTolerance: 0,
        explanation: L(
          '1. freq.merge(n, 1, Integer::sum) insère 1 si la clé est absente, sinon remplace la valeur par (ancienne valeur + 1).',
          '2. Parcours : Ali → 1 ; Bea → 1 ; Ali → 2 ; Cyr → 1 ; Bea → 2 ; Ali → 3.',
          'Résultat : freq.get("Ali") = 3 (et freq = {Ali=3, Bea=2, Cyr=1}).'
        ),
      },
      {
        id: 'st-gi321-4-q5',
        label: 'e)',
        prompt: 'Extrait 2 : on exécute noms.removeIf(n -> n.equals("Ali")). Quelle est ensuite la valeur de noms.size() ?',
        placeholder: 'Entier',
        answerType: 'number',
        expectedNumeric: 3,
        numericTolerance: 0,
        explanation: L(
          '1. removeIf supprime TOUS les éléments qui vérifient le prédicat, sans risque de ConcurrentModificationException.',
          '2. La liste [Ali, Bea, Ali, Cyr, Bea, Ali] perd ses 3 occurrences de « Ali ».',
          '3. Il reste [Bea, Cyr, Bea] : 6 − 3 = 3 éléments.',
          'Résultat : noms.size() = 3.'
        ),
      },
      {
        id: 'st-gi321-4-q6',
        label: 'f)',
        prompt: 'Extrait 3 : combien de lignes le ResultSet rs contient-il ?',
        placeholder: 'Entier',
        answerType: 'number',
        expectedNumeric: 2,
        numericTolerance: 0,
        explanation: L(
          '1. Les paramètres ? sont remplis dans l’ordre : filiere = ’GI’ (indice 1) et note >= 12.0 (indice 2).',
          '2. Étudiants de la filière GI : Ali (14), Bea (11,5), Cyr (12), Eve (9). Dan (RT) est exclu.',
          '3. Condition note >= 12 : Ali (14 ≥ 12 ✔), Bea (11,5 ✘), Cyr (12 ≥ 12 ✔ car >= est large), Eve (9 ✘).',
          'Résultat : 2 lignes (Ali et Cyr). Le PreparedStatement protège en outre contre l’injection SQL.'
        ),
      },
    ],
    takeaway:
      'finally s’exécute toujours ; une exception vérifiée doit être gérée ; Set supprime les doublons, Map associe clé → valeur ; JDBC se fait avec PreparedStatement.',
  },

  // ════════════════════════════════════════════════════════════════════════
  // GI 322A : Génie Logiciel et Modélisation UML
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'st-gi322a-1',
    subjectCode: 'GI 322A',
    ueId: 'ue31',
    title: 'Planification d’un projet : réseau PERT et chemin critique',
    topic: 'WBS, dates au plus tôt / au plus tard, marges, chemin critique',
    statement:
      'La MOE d’un projet de plateforme de gestion scolaire décompose le travail en 8 tâches (WBS). Les durées sont en jours ouvrés. Une tâche ne peut démarrer que lorsque tous ses prédécesseurs sont terminés. Le projet démarre à la date 0.',
    context: L(
      `Tâche | Désignation                | Durée | Prédécesseurs`,
      `A     | Cahier des charges         |   4   | —`,
      `B     | Conception technique       |   6   | A`,
      `C     | Maquettes de l’interface   |   3   | A`,
      `D     | Développement back-end     |  10   | B`,
      `E     | Développement front-end    |   7   | B, C`,
      `F     | Tests d’intégration        |   5   | D, E`,
      `G     | Documentation utilisateur  |   4   | C`,
      `H     | Recette et mise en prod.   |   3   | F, G`
    ),
    questions: [
      {
        id: 'st-gi322a-1-q1',
        label: 'a)',
        prompt: 'Quelle est la date de début au plus tôt de la tâche F ?',
        placeholder: 'Jour',
        answerType: 'number',
        unit: 'jours',
        expectedNumeric: 20,
        numericTolerance: 0,
        explanation: L(
          '1. Passe avant (dates au plus tôt) : début(tâche) = max des fins au plus tôt de ses prédécesseurs.',
          '2. A : 0 → 4. B : 4 → 10. C : 4 → 7.',
          '3. D (après B) : 10 → 20. E (après B et C) : début = max(10 ; 7) = 10, fin = 17.',
          '4. F attend D et E : début = max(20 ; 17) = 20, fin = 25.',
          'Résultat : début au plus tôt de F = jour 20.'
        ),
      },
      {
        id: 'st-gi322a-1-q2',
        label: 'b)',
        prompt: 'Quelle est la durée minimale du projet ?',
        placeholder: 'Nombre de jours',
        answerType: 'number',
        unit: 'jours',
        expectedNumeric: 28,
        numericTolerance: 0,
        explanation: L(
          '1. Suite de la passe avant : G (après C) : 7 → 11.',
          '2. H attend F (fin 25) et G (fin 11) : début = max(25 ; 11) = 25, fin = 25 + 3 = 28.',
          '3. La durée minimale du projet est la date de fin au plus tôt de la dernière tâche.',
          'Résultat : 28 jours.'
        ),
      },
      {
        id: 'st-gi322a-1-q3',
        label: 'c)',
        prompt: 'Quelle est la marge totale de la tâche E ?',
        placeholder: 'Nombre de jours',
        answerType: 'number',
        unit: 'jours',
        expectedNumeric: 3,
        numericTolerance: 0,
        explanation: L(
          '1. Passe arrière : on part de la fin du projet, fin au plus tard de H = 28, donc début au plus tard de H = 25.',
          '2. F doit finir au plus tard à 25 : début au plus tard = 20. E doit finir au plus tard à 20 (début de F) : début au plus tard = 20 − 7 = 13.',
          '3. Marge totale = début au plus tard − début au plus tôt = 13 − 10 = 3.',
          'Résultat : la tâche E peut glisser de 3 jours sans retarder le projet.'
        ),
      },
      {
        id: 'st-gi322a-1-q4',
        label: 'd)',
        prompt: 'Quelle est la marge totale de la tâche G ?',
        placeholder: 'Nombre de jours',
        answerType: 'number',
        unit: 'jours',
        expectedNumeric: 14,
        numericTolerance: 0,
        explanation: L(
          '1. G doit être terminée au plus tard au début de H : fin au plus tard = 25, donc début au plus tard = 25 − 4 = 21.',
          '2. Début au plus tôt de G = 7 (fin de C).',
          '3. Marge totale = 21 − 7 = 14.',
          'Résultat : G dispose de 14 jours de marge. Elle n’est pas critique.'
        ),
      },
      {
        id: 'st-gi322a-1-q5',
        label: 'e)',
        prompt: 'Quel est le chemin critique (tâches de marge totale nulle) ?',
        answerType: 'choice',
        choices: ['A – C – E – F – H', 'A – B – D – F – H', 'A – B – E – F – H', 'A – C – G – H'],
        expectedChoice: 'A – B – D – F – H',
        explanation: L(
          '1. Le chemin critique est la suite de tâches de marge nulle ; sa longueur égale la durée du projet (28 jours).',
          '2. Longueurs des chemins : A-B-D-F-H = 4 + 6 + 10 + 5 + 3 = 28 ; A-B-E-F-H = 4 + 6 + 7 + 5 + 3 = 25 ; A-C-E-F-H = 4 + 3 + 7 + 5 + 3 = 22 ; A-C-G-H = 4 + 3 + 4 + 3 = 14.',
          '3. Seul A-B-D-F-H atteint 28 jours : toutes ses tâches ont une marge nulle (marges de A, B, D, F, H égales à 0).',
          'Résultat : A – B – D – F – H.'
        ),
      },
      {
        id: 'st-gi322a-1-q6',
        label: 'f)',
        prompt: 'Une équipe renforcée ramène la tâche D de 10 à 6 jours. Quelle est la nouvelle durée minimale du projet ?',
        placeholder: 'Nombre de jours',
        answerType: 'number',
        unit: 'jours',
        expectedNumeric: 25,
        numericTolerance: 0,
        explanation: L(
          '1. Nouvelle fin de D : 10 + 6 = 16 (au lieu de 20).',
          '2. F attend D et E : début = max(16 ; 17) = 17, fin = 22.',
          '3. H attend F et G : début = max(22 ; 11) = 22, fin = 25.',
          '4. Le chemin A-B-E-F-H (4 + 6 + 7 + 5 + 3 = 25) devient le nouveau chemin critique.',
          'Résultat : 25 jours. Gain limité à 3 jours (et non 4) : la marge de E absorbe une partie de l’économie.'
        ),
      },
    ],
    takeaway:
      'Passe avant → dates au plus tôt et durée du projet ; passe arrière → dates au plus tard ; marge = tard − tôt ; raccourcir une tâche critique peut faire apparaître un autre chemin critique.',
  },
  {
    id: 'st-gi322a-2',
    subjectCode: 'GI 322A',
    ueId: 'ue31',
    title: 'Démarche agile Scrum : backlog, vélocité et priorisation',
    topic: 'User stories, points d’effort, MoSCoW, vélocité, sprints, cérémonies Scrum',
    statement:
      'Une équipe Scrum développe une boutique en ligne. Le Product Owner a estimé les user stories en points d’effort et les a classées avec MoSCoW. Les sprints durent 2 semaines. Au cours des trois derniers sprints, l’équipe a terminé respectivement 8, 10 et 12 points.',
    context: L(
      `US  | User story                     | Points | MoSCoW`,
      `US1 | S’authentifier                 |   5    | Must`,
      `US2 | Consulter le catalogue         |   3    | Must`,
      `US3 | Passer une commande            |   8    | Must`,
      `US4 | Filtrer les produits           |   2    | Should`,
      `US5 | Payer par Mobile Money         |   5    | Must`,
      `US6 | Consulter l’historique         |   3    | Should`,
      `US7 | Recommandations personnalisées |  13    | Could`,
      `US8 | Mode sombre                    |   1    | Could`
    ),
    questions: [
      {
        id: 'st-gi322a-2-q1',
        label: 'a)',
        prompt: 'Quel est le total de points du Product Backlog (les 8 user stories) ?',
        placeholder: 'Points',
        answerType: 'number',
        unit: 'points',
        expectedNumeric: 40,
        numericTolerance: 0,
        explanation: L(
          '1. Somme des estimations : 5 + 3 + 8 + 2 + 5 + 3 + 13 + 1.',
          '2. Calcul pas à pas : 5 + 3 = 8 ; 8 + 8 = 16 ; 16 + 2 = 18 ; 18 + 5 = 23 ; 23 + 3 = 26 ; 26 + 13 = 39 ; 39 + 1 = 40.',
          'Résultat : 40 points.'
        ),
      },
      {
        id: 'st-gi322a-2-q2',
        label: 'b)',
        prompt: 'Quelle est la vélocité moyenne de l’équipe sur les trois derniers sprints ?',
        placeholder: 'Points par sprint',
        answerType: 'number',
        unit: 'points/sprint',
        expectedNumeric: 10,
        numericTolerance: 0,
        explanation: L(
          '1. La vélocité est la quantité de points terminés par sprint.',
          '2. Moyenne = (8 + 10 + 12) / 3 = 30 / 3 = 10.',
          'Résultat : 10 points par sprint. On utilise cette valeur pour la suite.'
        ),
      },
      {
        id: 'st-gi322a-2-q3',
        label: 'c)',
        prompt: 'Combien de points représentent les histoires classées Must have ?',
        placeholder: 'Points',
        answerType: 'number',
        unit: 'points',
        expectedNumeric: 21,
        numericTolerance: 0,
        explanation: L(
          '1. Histoires Must have : US1 (5), US2 (3), US3 (8) et US5 (5).',
          '2. Total : 5 + 3 + 8 + 5 = 21.',
          '3. Vérification par complément : Should = 2 + 3 = 5 ; Could = 13 + 1 = 14 ; 21 + 5 + 14 = 40 ✔.',
          'Résultat : 21 points.'
        ),
      },
      {
        id: 'st-gi322a-2-q4',
        label: 'd)',
        prompt: 'Avec une vélocité de 10 points par sprint, combien de sprints faut-il au minimum pour livrer tous les Must have ?',
        placeholder: 'Nombre de sprints',
        answerType: 'number',
        unit: 'sprints',
        expectedNumeric: 3,
        numericTolerance: 0,
        explanation: L(
          '1. Nombre de sprints = arrondi supérieur de (points à livrer / vélocité) = ⌈21 / 10⌉.',
          '2. 21 / 10 = 2,1 : deux sprints (20 points) ne suffisent pas, il manque 1 point.',
          '3. On arrondit donc à l’entier supérieur : 3.',
          'Résultat : 3 sprints.'
        ),
      },
      {
        id: 'st-gi322a-2-q5',
        label: 'e)',
        prompt: 'Combien de semaines faut-il pour livrer l’intégralité du backlog (40 points) ?',
        placeholder: 'Nombre de semaines',
        answerType: 'number',
        unit: 'semaines',
        expectedNumeric: 8,
        numericTolerance: 0,
        explanation: L(
          '1. Nombre de sprints = 40 / 10 = 4 sprints.',
          '2. Durée d’un sprint : 2 semaines.',
          '3. Durée totale = 4 × 2 = 8 semaines.',
          'Résultat : 8 semaines (si la vélocité reste stable).'
        ),
      },
      {
        id: 'st-gi322a-2-q6',
        label: 'f)',
        prompt: 'Quelle cérémonie Scrum sert à présenter l’incrément terminé au Product Owner et aux parties prenantes ?',
        answerType: 'choice',
        choices: ['Daily Scrum', 'Sprint Planning', 'Sprint Retrospective', 'Sprint Review'],
        expectedChoice: 'Sprint Review',
        explanation: L(
          '1. La Sprint Review (revue de sprint) est la démonstration de l’incrément réalisé, avec recueil du feedback.',
          '2. Le Daily Scrum est le point quotidien de 15 minutes ; le Sprint Planning prépare le Sprint Backlog ; la Sprint Retrospective porte sur l’amélioration du processus de l’équipe.',
          'Résultat : Sprint Review.'
        ),
      },
    ],
    takeaway:
      'Nombre de sprints = ⌈points / vélocité⌉ : on arrondit toujours à l’entier supérieur. MoSCoW sert à choisir quoi livrer en premier.',
  },
  {
    id: 'st-gi322a-3',
    subjectCode: 'GI 322A',
    ueId: 'ue31',
    title: 'Diagramme de classes UML : gestion universitaire',
    topic: 'Associations, multiplicités, composition, agrégation, généralisation, classe d’association',
    statement:
      'Un cahier des charges décrit le domaine suivant : « Une Université compte plusieurs Départements ; un département n’existe pas sans son université et disparaît avec elle. Un Département emploie plusieurs Enseignants ; un enseignant est rattaché à un seul département mais continue d’exister si ce département est supprimé. Un Étudiant peut ne suivre aucun cours ou en suivre plusieurs ; un Cours accueille plusieurs étudiants. Chaque inscription d’un étudiant à un cours conserve une note et une date. Un Cours est dispensé par exactement un Enseignant ; un enseignant peut dispenser plusieurs cours. Étudiant et Enseignant sont deux sortes de Personne (nom, email). »',
    questions: [
      {
        id: 'st-gi322a-3-q1',
        label: 'a)',
        prompt: 'Quelle relation UML relie Université et Département ?',
        answerType: 'choice',
        choices: ['Agrégation (losange vide côté Université)', 'Composition (losange plein côté Université)', 'Généralisation (flèche à triangle vide vers Université)', 'Dépendance simple (flèche pointillée)'],
        expectedChoice: 'Composition (losange plein côté Université)',
        explanation: L(
          '1. Le département « n’existe pas sans son université et disparaît avec elle » : c’est une dépendance de cycle de vie forte.',
          '2. Cette relation « fait partie de » à cycle de vie lié se modélise par une COMPOSITION : losange plein collé côté tout (Université).',
          '3. L’agrégation, plus faible, laisserait les parties exister indépendamment du tout.',
          'Résultat : composition.'
        ),
      },
      {
        id: 'st-gi322a-3-q2',
        label: 'b)',
        prompt: 'Quelle relation UML relie Département et Enseignant ?',
        answerType: 'choice',
        choices: ['Composition (losange plein côté Département)', 'Généralisation (Enseignant hérite de Département)', 'Agrégation (losange vide côté Département)', 'Classe d’association'],
        expectedChoice: 'Agrégation (losange vide côté Département)',
        explanation: L(
          '1. L’enseignant « continue d’exister si le département est supprimé » : pas de dépendance de cycle de vie.',
          '2. Il s’agit d’un lien d’appartenance faible : AGRÉGATION, losange vide côté tout (Département).',
          'Résultat : agrégation.'
        ),
      },
      {
        id: 'st-gi322a-3-q3',
        label: 'c)',
        prompt: 'Quelle multiplicité faut-il placer du côté Cours dans l’association entre Étudiant et Cours (nombre de cours suivis par un étudiant) ?',
        answerType: 'choice',
        choices: ['1', '0..1', '1..1', '0..*'],
        expectedChoice: '0..*',
        explanation: L(
          '1. La multiplicité d’une extrémité répond à : « un objet de l’autre côté est lié à combien d’objets de ce côté ? ».',
          '2. Un étudiant peut ne suivre aucun cours (minimum 0) ou en suivre plusieurs (maximum illimité, noté *).',
          '3. Multiplicité : 0..* du côté Cours. Du côté Étudiant on aurait aussi 0..* (plusieurs étudiants par cours) : association plusieurs-à-plusieurs.',
          'Résultat : 0..*.'
        ),
      },
      {
        id: 'st-gi322a-3-q4',
        label: 'd)',
        prompt: 'Comment modéliser la note et la date, qui appartiennent à l’inscription d’un étudiant à un cours ?',
        answerType: 'choice',
        choices: ['Comme attributs de la classe Étudiant', 'Comme attributs de la classe Cours', 'Par une classe d’association Inscription rattachée à l’association Étudiant–Cours', 'Par une généralisation entre Étudiant et Cours'],
        expectedChoice: 'Par une classe d’association Inscription rattachée à l’association Étudiant–Cours',
        explanation: L(
          '1. La note et la date dépendent du COUPLE (étudiant, cours), pas d’un étudiant seul ni d’un cours seul.',
          '2. Placer la note dans Étudiant ou dans Cours serait faux : un étudiant a une note différente par cours.',
          '3. Une association plusieurs-à-plusieurs qui porte des attributs se modélise par une classe d’association (ici Inscription : note, date).',
          'Résultat : classe d’association Inscription.'
        ),
      },
      {
        id: 'st-gi322a-3-q5',
        label: 'e)',
        prompt: 'Quelle relation lie Personne, Étudiant et Enseignant ?',
        answerType: 'choice',
        choices: ['Composition de Personne dans Étudiant et Enseignant', 'Agrégation entre Étudiant et Enseignant', 'Généralisation : Étudiant et Enseignant héritent de Personne', 'Dépendance de Personne envers Étudiant'],
        expectedChoice: 'Généralisation : Étudiant et Enseignant héritent de Personne',
        explanation: L(
          '1. « Étudiant et Enseignant sont deux sortes de Personne » exprime une relation « est un » (héritage).',
          '2. En UML : généralisation, flèche à triangle vide pointant vers la super-classe Personne.',
          '3. Les attributs communs (nom, email) sont placés dans Personne et hérités par les deux sous-classes.',
          'Résultat : généralisation.'
        ),
      },
      {
        id: 'st-gi322a-3-q6',
        label: 'f)',
        prompt: 'Combien de classes comporte le diagramme, en comptant la classe d’association Inscription ?',
        placeholder: 'Entier',
        answerType: 'number',
        expectedNumeric: 7,
        numericTolerance: 0,
        explanation: L(
          '1. Classes citées dans le texte : Université, Département, Enseignant, Étudiant, Cours, Personne.',
          '2. Ajout de la classe d’association Inscription (note, date) : 6 + 1.',
          'Résultat : 7 classes.'
        ),
      },
    ],
    takeaway:
      'Lire le texte phrase par phrase : « disparaît avec » → composition ; « existe indépendamment » → agrégation ; « est un » → généralisation ; attribut du couple → classe d’association.',
  },
  {
    id: 'st-gi322a-4',
    subjectCode: 'GI 322A',
    ueId: 'ue31',
    title: 'Qualité logicielle, maintenance et cas d’utilisation',
    topic: 'Pareto 80/20, loi de Brooks, maintenance, include / extend, validation, MoSCoW',
    statement:
      'Une équipe de 6 développeurs maintient une application de paiement mobile : 50 modules, 200 anomalies recensées depuis le lancement. Le responsable qualité analyse la situation. Rappel : le nombre de canaux de communication possibles entre n personnes est n(n − 1) / 2.',
    questions: [
      {
        id: 'st-gi322a-4-q1',
        label: 'a)',
        prompt: 'D’après le principe de Pareto (80/20), 20 % des modules concentrent 80 % des anomalies. Combien d’anomalies sont concentrées dans ces modules ?',
        placeholder: 'Nombre d’anomalies',
        answerType: 'number',
        expectedNumeric: 160,
        numericTolerance: 0,
        explanation: L(
          '1. Modules concernés : 20 % de 50 = 0,20 × 50 = 10 modules.',
          '2. Anomalies concentrées : 80 % de 200 = 0,80 × 200 = 160.',
          '3. Les 40 modules restants se partagent seulement 200 − 160 = 40 anomalies.',
          'Résultat : 160 anomalies dans 10 modules : c’est là qu’il faut concentrer l’effort de test et de refactorisation.'
        ),
      },
      {
        id: 'st-gi322a-4-q2',
        label: 'b)',
        prompt: 'Le projet prend du retard et le chef de projet ajoute 4 développeurs (équipe de 10). De combien de canaux de communication l’équipe dispose-t-elle alors ?',
        placeholder: 'Nombre de canaux',
        answerType: 'number',
        expectedNumeric: 45,
        numericTolerance: 0,
        explanation: L(
          '1. Formule : canaux = n(n − 1) / 2.',
          '2. Équipe initiale (n = 6) : 6 × 5 / 2 = 15 canaux.',
          '3. Nouvelle équipe (n = 10) : 10 × 9 / 2 = 90 / 2 = 45 canaux.',
          '4. Les canaux passent de 15 à 45 : ils sont multipliés par 3 alors que l’équipe augmente de 67 % seulement.',
          'Résultat : 45 canaux. C’est la loi de Brooks : ajouter des développeurs à un projet en retard le retarde davantage.'
        ),
      },
      {
        id: 'st-gi322a-4-q3',
        label: 'c)',
        prompt: 'L’équipe migre l’application vers une nouvelle version du SGBD sans changer aucune fonctionnalité. De quel type de maintenance s’agit-il ?',
        answerType: 'choice',
        choices: ['Maintenance adaptative', 'Maintenance corrective', 'Maintenance évolutive', 'Maintenance préventive'],
        expectedChoice: 'Maintenance adaptative',
        explanation: L(
          '1. Corrective : on corrige des bugs. Évolutive : on ajoute de nouvelles fonctions. Préventive/perfective : on refactorise pour améliorer la qualité interne.',
          '2. Ici, seul l’ENVIRONNEMENT technique change (nouvelle version du SGBD) ; les fonctions restent identiques.',
          'Résultat : maintenance adaptative.'
        ),
      },
      {
        id: 'st-gi322a-4-q4',
        label: 'd)',
        prompt: 'Cas d’utilisation : « Payer la commande » nécessite toujours « S’authentifier » ; « Appliquer un code promo » est un comportement facultatif qui ne se produit que si le client saisit un code. Quelles relations faut-il utiliser ?',
        answerType: 'choice',
        choices: [
          '« Payer la commande » «extend» « S’authentifier » ; « Appliquer un code promo » «include» « Payer la commande »',
          '« Payer la commande » «include» « S’authentifier » ; « Appliquer un code promo » «extend» « Payer la commande »',
          '« Payer la commande » «include» « Appliquer un code promo » ; « S’authentifier » «extend» « Payer la commande »',
          '« S’authentifier » «include» « Payer la commande » ; « Payer la commande » «extend» « Appliquer un code promo »',
        ],
        expectedChoice: '« Payer la commande » «include» « S’authentifier » ; « Appliquer un code promo » «extend» « Payer la commande »',
        explanation: L(
          '1. «include» = inclusion OBLIGATOIRE : le cas de base appelle systématiquement le cas inclus. La flèche part du cas de base (Payer) vers le cas inclus (S’authentifier).',
          '2. «extend» = comportement OPTIONNEL soumis à une condition : la flèche part du cas qui étend (Appliquer un code promo) vers le cas de base (Payer).',
          '3. Les trois autres propositions inversent les cas ou les sens des flèches.',
          'Résultat : Payer «include» S’authentifier ; Code promo «extend» Payer.'
        ),
      },
      {
        id: 'st-gi322a-4-q5',
        label: 'e)',
        prompt: 'À la livraison, la MOA exécute une recette pour s’assurer que l’application répond à son besoin réel. De quelle activité s’agit-il ?',
        answerType: 'choice',
        choices: ['Vérification', 'Assurance qualité (QA)', 'Validation', 'Revue de code'],
        expectedChoice: 'Validation',
        explanation: L(
          '1. Vérification : « construisons-nous correctement le produit ? » (revues de code, tests unitaires et d’intégration).',
          '2. Validation : « construisons-nous le bon produit ? » (recette de la MOA, démonstration au client).',
          '3. Ici, la MOA contrôle l’adéquation au besoin réel : c’est de la validation.',
          'Résultat : validation.'
        ),
      },
      {
        id: 'st-gi322a-4-q6',
        label: 'f)',
        prompt: 'L’export des relevés en PDF est souhaitable mais pas important ; on l’écartera sans regret si le délai est menacé. Quelle priorité MoSCoW lui attribuer ?',
        answerType: 'choice',
        choices: ['Should have', 'Must have', 'Won’t have', 'Could have'],
        expectedChoice: 'Could have',
        explanation: L(
          '1. Must have : indispensable. Should have : important mais non vital. Could have : souhaitable, sacrifiable. Won’t have : hors périmètre immédiat.',
          '2. Une fonction « souhaitable mais pas importante » qu’on écarte en cas de retard est un Could have.',
          'Résultat : Could have.'
        ),
      },
    ],
    takeaway:
      'Repérer le mot-clé de l’énoncé : « obligatoire » → include, « facultatif/condition » → extend, « environnement » → maintenance adaptative, « bon produit » → validation.',
  },

  // ════════════════════════════════════════════════════════════════════════
  // GI 323 : Bases de Données NoSQL (MongoDB)
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'st-gi323-1',
    subjectCode: 'GI 323',
    ueId: 'ue31',
    title: 'Requêtes de filtrage et de mise à jour sur la collection commandes',
    topic: 'find, opérateurs $gte / $in, sort / limit, countDocuments, updateMany avec $inc et $set',
    statement:
      'Une boutique en ligne stocke ses commandes dans la collection commandes de MongoDB. Chaque question part de la collection INITIALE ci-dessous (les mises à jour ne sont pas cumulées d’une question à l’autre).',
    context: L(
      `{ _id: 1, client: "Ali",  ville: "Douala",    statut: "livree",   total: 25000, articles: 2 }`,
      `{ _id: 2, client: "Bea",  ville: "Yaoundé",   statut: "livree",   total: 40000, articles: 3 }`,
      `{ _id: 3, client: "Cyr",  ville: "Douala",    statut: "annulee",  total: 15000, articles: 1 }`,
      `{ _id: 4, client: "Dan",  ville: "Douala",    statut: "livree",   total: 60000, articles: 5 }`,
      `{ _id: 5, client: "Eve",  ville: "Bafoussam", statut: "en_cours", total: 30000, articles: 2 }`,
      `{ _id: 6, client: "Fay",  ville: "Yaoundé",   statut: "livree",   total: 20000, articles: 1 }`,
      `{ _id: 7, client: "Gil",  ville: "Douala",    statut: "en_cours", total: 45000, articles: 4 }`,
      `{ _id: 8, client: "Hana", ville: "Yaoundé",   statut: "annulee",  total: 10000, articles: 1 }`
    ),
    questions: [
      {
        id: 'st-gi323-1-q1',
        label: 'a)',
        prompt: 'db.commandes.countDocuments({ ville: "Douala" }) renvoie combien de documents ?',
        placeholder: 'Entier',
        answerType: 'number',
        expectedNumeric: 4,
        numericTolerance: 0,
        explanation: L(
          '1. Le filtre { ville: "Douala" } est un test d’égalité (équivalent à $eq).',
          '2. Documents concernés : _id 1 (Ali), _id 3 (Cyr), _id 4 (Dan) et _id 7 (Gil).',
          'Résultat : 4.'
        ),
      },
      {
        id: 'st-gi323-1-q2',
        label: 'b)',
        prompt: 'db.commandes.countDocuments({ total: { $gte: 40000 } }) renvoie combien de documents ?',
        placeholder: 'Entier',
        answerType: 'number',
        expectedNumeric: 3,
        numericTolerance: 0,
        explanation: L(
          '1. $gte signifie « supérieur OU ÉGAL » : la borne 40000 est incluse.',
          '2. Totaux : 25000 ✘, 40000 ✔ (égal), 15000 ✘, 60000 ✔, 30000 ✘, 20000 ✘, 45000 ✔, 10000 ✘.',
          '3. Documents retenus : _id 2, _id 4 et _id 7.',
          'Résultat : 3. Avec $gt (strict), la commande de 40000 serait exclue et on aurait 2.'
        ),
      },
      {
        id: 'st-gi323-1-q3',
        label: 'c)',
        prompt: 'db.commandes.countDocuments({ ville: "Douala", statut: "livree" }) renvoie combien de documents ?',
        placeholder: 'Entier',
        answerType: 'number',
        expectedNumeric: 2,
        numericTolerance: 0,
        explanation: L(
          '1. Plusieurs champs dans un même filtre sont combinés par un ET logique implicite ($and).',
          '2. Commandes de Douala : _id 1, 3, 4, 7. Parmi elles, statut « livree » : _id 1 (Ali) et _id 4 (Dan).',
          'Résultat : 2.'
        ),
      },
      {
        id: 'st-gi323-1-q4',
        label: 'd)',
        prompt: 'db.commandes.countDocuments({ statut: { $in: ["en_cours", "annulee"] } }) renvoie combien de documents ?',
        placeholder: 'Entier',
        answerType: 'number',
        expectedNumeric: 4,
        numericTolerance: 0,
        explanation: L(
          '1. $in sélectionne les documents dont le champ appartient à la liste donnée (équivalent d’un OU sur les valeurs).',
          '2. statut « en_cours » : _id 5 (Eve) et _id 7 (Gil). statut « annulee » : _id 3 (Cyr) et _id 8 (Hana).',
          '3. 2 + 2 = 4 documents.',
          'Résultat : 4.'
        ),
      },
      {
        id: 'st-gi323-1-q5',
        label: 'e)',
        prompt: 'db.commandes.find({ statut: "livree" }).sort({ total: 1 }).limit(1) : quel est l’_id du document retourné ?',
        placeholder: '_id',
        answerType: 'number',
        expectedNumeric: 6,
        numericTolerance: 0,
        explanation: L(
          '1. Le filtre garde les commandes livrées : _id 1 (25000), _id 2 (40000), _id 4 (60000), _id 6 (20000).',
          '2. sort({ total: 1 }) trie par total CROISSANT (1 = croissant, −1 = décroissant) : 20000, 25000, 40000, 60000.',
          '3. limit(1) ne garde que le premier : celui de total 20000, soit _id 6 (Fay).',
          'Résultat : _id = 6.'
        ),
      },
      {
        id: 'st-gi323-1-q6',
        label: 'f)',
        prompt: 'On exécute db.commandes.updateMany({ statut: "en_cours" }, { $inc: { total: 5000 }, $set: { statut: "livree" } }). Quel est ensuite le total de la commande _id 7 ?',
        placeholder: 'Nombre',
        answerType: 'number',
        expectedNumeric: 50000,
        numericTolerance: 0,
        explanation: L(
          '1. Le filtre sélectionne les commandes « en_cours » : _id 5 et _id 7 (2 documents modifiés).',
          '2. $inc ajoute 5000 au champ total (incrément) ; $set remplace la valeur du champ statut.',
          '3. Pour _id 7 : 45000 + 5000 = 50000, et son statut devient « livree ».',
          'Résultat : total = 50000. (Pour mémoire, _id 5 passe de 30000 à 35000.)'
        ),
      },
    ],
    takeaway:
      'Filtre sur plusieurs champs = ET implicite ; $gte inclut la borne, $gt l’exclut ; $inc ajoute, $set remplace ; sort : 1 croissant, −1 décroissant.',
  },
  {
    id: 'st-gi323-2',
    subjectCode: 'GI 323',
    ueId: 'ue31',
    title: 'Pipeline d’agrégation : analyse des ventes',
    topic: 'Étapes $match, $group, $sort ; accumulateurs $sum et $avg ; $lookup',
    statement:
      'On analyse la même collection commandes (8 documents) à l’aide du pipeline d’agrégation. Chaque question part de la collection initiale ci-dessous.',
    context: L(
      `{ _id: 1, client: "Ali",  ville: "Douala",    statut: "livree",   total: 25000, articles: 2 }`,
      `{ _id: 2, client: "Bea",  ville: "Yaoundé",   statut: "livree",   total: 40000, articles: 3 }`,
      `{ _id: 3, client: "Cyr",  ville: "Douala",    statut: "annulee",  total: 15000, articles: 1 }`,
      `{ _id: 4, client: "Dan",  ville: "Douala",    statut: "livree",   total: 60000, articles: 5 }`,
      `{ _id: 5, client: "Eve",  ville: "Bafoussam", statut: "en_cours", total: 30000, articles: 2 }`,
      `{ _id: 6, client: "Fay",  ville: "Yaoundé",   statut: "livree",   total: 20000, articles: 1 }`,
      `{ _id: 7, client: "Gil",  ville: "Douala",    statut: "en_cours", total: 45000, articles: 4 }`,
      `{ _id: 8, client: "Hana", ville: "Yaoundé",   statut: "annulee",  total: 10000, articles: 1 }`,
      ``,
      `// Pipeline P1`,
      `[ { $match: { statut: "livree" } },`,
      `  { $group: { _id: "$ville", ca: { $sum: "$total" }, nb: { $sum: 1 } } },`,
      `  { $sort: { ca: -1 } } ]`
    ),
    questions: [
      {
        id: 'st-gi323-2-q1',
        label: 'a)',
        prompt: 'P1 : combien de documents l’étape $match transmet-elle à l’étape $group ?',
        placeholder: 'Entier',
        answerType: 'number',
        expectedNumeric: 4,
        numericTolerance: 0,
        explanation: L(
          '1. $match filtre les documents : seuls ceux dont statut = « livree » passent à l’étape suivante.',
          '2. Commandes livrées : _id 1 (Ali), _id 2 (Bea), _id 4 (Dan), _id 6 (Fay).',
          'Résultat : 4 documents.'
        ),
      },
      {
        id: 'st-gi323-2-q2',
        label: 'b)',
        prompt: 'P1 : quelle est la valeur du champ ca pour le groupe dont l’_id est "Douala" ?',
        placeholder: 'Nombre',
        answerType: 'number',
        expectedNumeric: 85000,
        numericTolerance: 0,
        explanation: L(
          '1. $group regroupe par ville ; $sum: "$total" additionne les totaux de chaque groupe.',
          '2. Commandes livrées de Douala : Ali (25000) et Dan (60000).',
          '3. ca = 25000 + 60000 = 85000.',
          'Résultat : 85000. (Yaoundé : 40000 + 20000 = 60000, avec nb = 2.)'
        ),
      },
      {
        id: 'st-gi323-2-q3',
        label: 'c)',
        prompt: 'P1 : quelle est la valeur de _id du PREMIER document renvoyé après l’étape $sort ? (écrire le nom de la ville)',
        placeholder: 'Ville',
        answerType: 'text',
        acceptedTexts: ['Douala'],
        explanation: L(
          '1. Après $group, on obtient deux documents : { _id: "Douala", ca: 85000, nb: 2 } et { _id: "Yaoundé", ca: 60000, nb: 2 }.',
          '2. $sort: { ca: -1 } trie par chiffre d’affaires DÉCROISSANT : 85000 puis 60000.',
          'Résultat : le premier document est celui de Douala.'
        ),
      },
      {
        id: 'st-gi323-2-q4',
        label: 'd)',
        prompt: 'Pipeline P2 : [ { $group: { _id: "$statut", moyenne: { $avg: "$total" } } } ]. Quelle est la moyenne pour le groupe "annulee" ?',
        placeholder: 'Nombre',
        answerType: 'number',
        expectedNumeric: 12500,
        numericTolerance: 0,
        explanation: L(
          '1. Commandes annulées : _id 3 (Cyr, 15000) et _id 8 (Hana, 10000).',
          '2. $avg calcule la moyenne arithmétique : (15000 + 10000) / 2 = 25000 / 2 = 12500.',
          'Résultat : 12500. (Pour mémoire, « livree » : (25000 + 40000 + 60000 + 20000) / 4 = 36250.)'
        ),
      },
      {
        id: 'st-gi323-2-q5',
        label: 'e)',
        prompt: 'Pipeline P3 : [ { $match: { statut: { $ne: "annulee" } } }, { $group: { _id: null, totalArticles: { $sum: "$articles" } } } ]. Quelle est la valeur de totalArticles ?',
        placeholder: 'Entier',
        answerType: 'number',
        expectedNumeric: 17,
        numericTolerance: 0,
        explanation: L(
          '1. $ne : « différent de ». On garde les commandes non annulées : _id 1, 2, 4, 5, 6, 7.',
          '2. Articles : 2 + 3 + 5 + 2 + 1 + 4.',
          '3. Calcul : 2 + 3 = 5 ; 5 + 5 = 10 ; 10 + 2 = 12 ; 12 + 1 = 13 ; 13 + 4 = 17.',
          '4. _id: null regroupe tous les documents en un seul groupe.',
          'Résultat : totalArticles = 17.'
        ),
      },
      {
        id: 'st-gi323-2-q6',
        label: 'f)',
        prompt: 'Quelle étape du pipeline permet d’associer à chaque commande des données provenant d’une AUTRE collection (par exemple la fiche client) ?',
        answerType: 'choice',
        choices: ['$project', '$group', '$limit', '$lookup'],
        expectedChoice: '$lookup',
        explanation: L(
          '1. $match filtre, $group regroupe et agrège, $project choisit ou calcule des champs, $sort trie, $limit tronque.',
          '2. $lookup réalise une jointure de type « left outer join » avec une autre collection.',
          'Résultat : $lookup.'
        ),
      },
    ],
    takeaway:
      'Un pipeline se lit étape par étape : la sortie d’une étape est l’entrée de la suivante ; filtrer d’abord avec $match réduit le volume traité par $group.',
  },
  {
    id: 'st-gi323-3',
    subjectCode: 'GI 323',
    ueId: 'ue31',
    title: 'Modélisation : embarquement ou référence, et index',
    topic: 'Choix embarquement vs référence, volumétrie, coût des lectures, index',
    statement:
      'Une plateforme de vente compte 100 commandes. Chaque commande contient 3 lignes (produit, quantité, prix) et une adresse de livraison. Par ailleurs, chaque cours en ligne reçoit des commentaires dont le nombre ne cesse de croître (plusieurs milliers par cours). Deux modèles sont envisagés pour les commandes : (A) les lignes sont embarquées dans le document de la commande ; (B) les lignes sont stockées dans une collection lignes, chaque ligne portant l’_id de sa commande.',
    questions: [
      {
        id: 'st-gi323-3-q1',
        label: 'a)',
        prompt: 'Modèle A : combien de documents contient la base pour les commandes et leurs lignes ?',
        placeholder: 'Entier',
        answerType: 'number',
        expectedNumeric: 100,
        numericTolerance: 0,
        explanation: L(
          '1. Dans le modèle A, chaque commande est UN document contenant un tableau de 3 lignes.',
          '2. Nombre de documents = nombre de commandes = 100.',
          'Résultat : 100 documents.'
        ),
      },
      {
        id: 'st-gi323-3-q2',
        label: 'b)',
        prompt: 'Modèle B : combien de documents contient la base (collection commandes + collection lignes) ?',
        placeholder: 'Entier',
        answerType: 'number',
        expectedNumeric: 400,
        numericTolerance: 0,
        explanation: L(
          '1. Collection commandes : 100 documents.',
          '2. Collection lignes : 100 commandes × 3 lignes = 300 documents.',
          '3. Total : 100 + 300 = 400.',
          'Résultat : 400 documents.'
        ),
      },
      {
        id: 'st-gi323-3-q3',
        label: 'c)',
        prompt: 'Modèle B : combien de requêtes distinctes (sans $lookup) faut-il au minimum pour afficher UNE commande avec ses 3 lignes ?',
        placeholder: 'Entier',
        answerType: 'number',
        expectedNumeric: 2,
        numericTolerance: 0,
        explanation: L(
          '1. Première requête : lire la commande dans la collection commandes (find par _id).',
          '2. Deuxième requête : lire ses 3 lignes dans la collection lignes (find par id_commande).',
          '3. Dans le modèle A, une seule lecture suffit puisque tout est dans le même document.',
          'Résultat : 2 requêtes (c’est le coût d’accès supplémentaire de la référence).'
        ),
      },
      {
        id: 'st-gi323-3-q4',
        label: 'd)',
        prompt: 'Quelle stratégie convient le mieux aux commentaires d’un cours (plusieurs milliers, nombre toujours croissant) ?',
        answerType: 'choice',
        choices: [
          'Les embarquer tous dans le document du cours',
          'Les dupliquer dans chaque document de la collection des étudiants',
          'Les stocker dans un index du cours',
          'Les placer dans une collection séparée, chacun portant l’_id de son cours',
        ],
        expectedChoice: 'Les placer dans une collection séparée, chacun portant l’_id de son cours',
        explanation: L(
          '1. Un document MongoDB a une taille limitée (16 Mo) ; embarquer un nombre illimité de commentaires le ferait grossir sans fin et ralentirait chaque lecture du cours.',
          '2. Dupliquer les commentaires chez les étudiants créerait de la redondance difficile à maintenir.',
          '3. Pour des données nombreuses et à croissance non bornée, on préfère la RÉFÉRENCE : une collection commentaires, chaque commentaire pointant vers son cours.',
          'Résultat : collection séparée avec référence.'
        ),
      },
      {
        id: 'st-gi323-3-q5',
        label: 'e)',
        prompt: 'L’adresse de livraison est petite et toujours lue avec la commande. Quel choix est le plus adapté ?',
        answerType: 'choice',
        choices: [
          'La référencer dans une collection adresses par un _id',
          'L’embarquer dans le document de la commande',
          'La stocker uniquement dans un index',
          'La déplacer dans une autre base de données',
        ],
        expectedChoice: 'L’embarquer dans le document de la commande',
        explanation: L(
          '1. Données de petite taille, de volume borné et toujours consultées avec leur document parent : cas idéal de l’EMBARQUEMENT.',
          '2. Avantage : lecture simplifiée en une seule requête, sans jointure.',
          '3. Limite acceptable ici : une légère duplication si la même adresse sert à plusieurs commandes.',
          'Résultat : embarquer l’adresse dans la commande.'
        ),
      },
      {
        id: 'st-gi323-3-q6',
        label: 'f)',
        prompt: 'Quel est le principal inconvénient d’ajouter des index sur une collection ?',
        answerType: 'choice',
        choices: [
          'Ils interdisent les mises à jour de documents',
          'Ils ralentissent toutes les lectures',
          'Ils occupent de l’espace et augmentent le coût des écritures',
          'Ils obligent à embarquer toutes les données',
        ],
        expectedChoice: 'Ils occupent de l’espace et augmentent le coût des écritures',
        explanation: L(
          '1. Un index évite un parcours complet de la collection et accélère certaines recherches : il améliore donc les lectures.',
          '2. En contrepartie, il consomme de l’espace disque/mémoire et doit être mis à jour à chaque insertion, modification ou suppression : les écritures coûtent plus cher.',
          'Résultat : espace occupé et écritures plus coûteuses.'
        ),
      },
    ],
    takeaway:
      'Embarquer : données petites, bornées, lues ensemble. Référencer : données nombreuses ou à croissance illimitée, au prix de requêtes supplémentaires.',
  },
  {
    id: 'st-gi323-4',
    subjectCode: 'GI 323',
    ueId: 'ue31',
    title: 'Gestion d’un catalogue produits : documents, tableaux et mises à jour',
    topic: 'Familles NoSQL, document JSON, tableaux, $inc, $set, agrégation $multiply',
    statement:
      'Une boutique d’informatique stocke son catalogue dans la collection produits. Chaque question part de la collection INITIALE ci-dessous.',
    context: L(
      `{ _id: 101, nom: "Clavier", prix: 15000, stock: 20,  tags: ["usb", "azerty"] }`,
      `{ _id: 102, nom: "Souris",  prix: 8000,  stock: 35,  tags: ["usb"] }`,
      `{ _id: 103, nom: "Ecran",   prix: 90000, stock: 5,   tags: ["hdmi", "24p"] }`,
      `{ _id: 104, nom: "Cable",   prix: 2500,  stock: 100, tags: [] }`
    ),
    questions: [
      {
        id: 'st-gi323-4-q1',
        label: 'a)',
        prompt: 'À quelle famille NoSQL appartient Redis, qui associe une clé à une valeur ?',
        answerType: 'choice',
        choices: ['Graphe', 'Document', 'Colonnes', 'Clé-valeur'],
        expectedChoice: 'Clé-valeur',
        explanation: L(
          '1. Document : MongoDB. Clé-valeur : Redis. Colonnes : Cassandra. Graphe : Neo4j.',
          '2. Redis stocke des paires clé → valeur, d’où son rattachement à la famille clé-valeur.',
          'Résultat : clé-valeur.'
        ),
      },
      {
        id: 'st-gi323-4-q2',
        label: 'b)',
        prompt: 'Après db.produits.updateOne({ _id: 102 }, { $inc: { stock: -5 } }), quelle est la valeur de stock pour la souris ?',
        placeholder: 'Entier',
        answerType: 'number',
        expectedNumeric: 30,
        numericTolerance: 0,
        explanation: L(
          '1. $inc ajoute la valeur donnée au champ, qui peut être négative : c’est le moyen standard de décrémenter.',
          '2. stock = 35 + (−5) = 30.',
          'Résultat : 30.'
        ),
      },
      {
        id: 'st-gi323-4-q3',
        label: 'c)',
        prompt: 'db.produits.updateMany({ prix: { $lt: 10000 } }, { $set: { promo: true } }) modifie combien de documents ?',
        placeholder: 'Entier',
        answerType: 'number',
        expectedNumeric: 2,
        numericTolerance: 0,
        explanation: L(
          '1. $lt : « strictement inférieur à ». Prix : 15000 ✘, 8000 ✔, 90000 ✘, 2500 ✔.',
          '2. Documents concernés : _id 102 (Souris) et _id 104 (Cable).',
          '3. $set crée le champ promo s’il n’existe pas : chaque document sélectionné est modifié.',
          'Résultat : 2 documents.'
        ),
      },
      {
        id: 'st-gi323-4-q4',
        label: 'd)',
        prompt: 'db.produits.countDocuments({ tags: "usb" }) renvoie combien de documents ?',
        placeholder: 'Entier',
        answerType: 'number',
        expectedNumeric: 2,
        numericTolerance: 0,
        explanation: L(
          '1. Quand le champ est un tableau, un filtre d’égalité sur une valeur teste si cette valeur est ÉLÉMENT du tableau.',
          '2. tags du Clavier : ["usb", "azerty"] ✔ ; de la Souris : ["usb"] ✔ ; de l’Écran : ["hdmi", "24p"] ✘ ; du Câble : [] ✘.',
          'Résultat : 2 documents.'
        ),
      },
      {
        id: 'st-gi323-4-q5',
        label: 'e)',
        prompt: 'Pipeline : [ { $group: { _id: null, valeur: { $sum: { $multiply: ["$prix", "$stock"] } } } } ]. Quelle est la valeur du champ valeur (valeur totale du stock en FCFA) ?',
        placeholder: 'Nombre',
        answerType: 'number',
        unit: 'FCFA',
        expectedNumeric: 1280000,
        numericTolerance: 0,
        explanation: L(
          '1. $multiply calcule prix × stock pour chaque document, puis $sum additionne toutes les valeurs (un seul groupe car _id est null).',
          '2. Clavier : 15000 × 20 = 300 000. Souris : 8000 × 35 = 280 000. Écran : 90000 × 5 = 450 000. Câble : 2500 × 100 = 250 000.',
          '3. Total : 300 000 + 280 000 + 450 000 + 250 000 = 1 280 000.',
          'Résultat : 1 280 000 FCFA.'
        ),
      },
      {
        id: 'st-gi323-4-q6',
        label: 'f)',
        prompt: 'On insère un document sans préciser le champ _id. Que fait MongoDB ?',
        answerType: 'choice',
        choices: [
          'Il génère automatiquement un _id unique de type ObjectId',
          'Il refuse l’insertion et renvoie une erreur',
          'Il utilise le champ nom comme identifiant',
          'Il insère le document sans aucun identifiant',
        ],
        expectedChoice: 'Il génère automatiquement un _id unique de type ObjectId',
        explanation: L(
          '1. Chaque document d’une collection possède un identifiant unique nommé _id (clé primaire implicite).',
          '2. Si l’application n’en fournit pas, le pilote/serveur crée automatiquement un _id de type ObjectId.',
          'Résultat : génération automatique d’un ObjectId.'
        ),
      },
    ],
    takeaway:
      'Dans un tableau, un filtre d’égalité teste l’appartenance ; $inc accepte des valeurs négatives ; $multiply et $sum permettent de calculer des totaux dans $group.',
  },

  // ════════════════════════════════════════════════════════════════════════
  // GI 343 : E-Commerce et Tendances Futures
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'st-gi343-1',
    subjectCode: 'GI 343',
    ueId: 'ue31',
    title: 'Indicateurs de performance d’une boutique en ligne',
    topic: 'Taux de conversion, panier moyen (AOV), CAC, paniers abandonnés, SEA / CPC',
    statement:
      'Le mois dernier, la boutique « DoualaShop » a enregistré les résultats suivants. Calcule les indicateurs demandés.',
    context: L(
      `Visiteurs uniques du site .................. 12 500`,
      `Commandes payées ........................... 375`,
      `Chiffre d’affaires (FCFA) .................. 9 750 000`,
      `Budget marketing total (FCFA) .............. 600 000`,
      `Nouveaux clients acquis .................... 240`,
      `Sessions avec au moins un article au panier  1 250`,
      ``,
      `Campagne SEA (Google Ads) : budget 300 000 FCFA, coût par clic (CPC) 75 FCFA,`,
      `taux de conversion des clics en commandes : 5 %`
    ),
    questions: [
      {
        id: 'st-gi343-1-q1',
        label: 'a)',
        prompt: 'Quel est le taux de conversion de la boutique (commandes / visiteurs × 100) ?',
        placeholder: 'En %',
        answerType: 'number',
        unit: '%',
        expectedNumeric: 3,
        numericTolerance: 0.01,
        explanation: L(
          '1. Formule : taux de conversion = commandes / visiteurs × 100.',
          '2. Substitution : 375 / 12 500 × 100.',
          '3. 375 / 12 500 = 0,03 ; × 100 = 3.',
          'Résultat : 3 %.'
        ),
      },
      {
        id: 'st-gi343-1-q2',
        label: 'b)',
        prompt: 'Quel est le panier moyen (AOV) ?',
        placeholder: 'En FCFA',
        answerType: 'number',
        unit: 'FCFA',
        expectedNumeric: 26000,
        numericTolerance: 0,
        explanation: L(
          '1. Formule : AOV = chiffre d’affaires / nombre de commandes.',
          '2. Substitution : 9 750 000 / 375.',
          '3. Calcul : 375 × 26 000 = 9 750 000, donc le quotient vaut 26 000.',
          'Résultat : 26 000 FCFA par commande.'
        ),
      },
      {
        id: 'st-gi343-1-q3',
        label: 'c)',
        prompt: 'Quel est le coût d’acquisition client (CAC) ?',
        placeholder: 'En FCFA',
        answerType: 'number',
        unit: 'FCFA',
        expectedNumeric: 2500,
        numericTolerance: 0,
        explanation: L(
          '1. Formule : CAC = budget marketing / nouveaux clients.',
          '2. Substitution : 600 000 / 240.',
          '3. Calcul : 240 × 2 500 = 600 000.',
          'Résultat : 2 500 FCFA par nouveau client.'
        ),
      },
      {
        id: 'st-gi343-1-q4',
        label: 'd)',
        prompt: 'Quel est le taux d’abandon de panier (sessions avec panier sans commande / sessions avec panier × 100) ?',
        placeholder: 'En %',
        answerType: 'number',
        unit: '%',
        expectedNumeric: 70,
        numericTolerance: 0.01,
        explanation: L(
          '1. Sessions avec panier : 1 250. Commandes payées : 375. Paniers abandonnés = 1 250 − 375 = 875.',
          '2. Taux d’abandon = 875 / 1 250 × 100 = 0,70 × 100 = 70.',
          'Résultat : 70 %, valeur conforme à la moyenne observée dans le secteur. Relances ciblées et frais de livraison clairs réduisent cet abandon.'
        ),
      },
      {
        id: 'st-gi343-1-q5',
        label: 'e)',
        prompt: 'Campagne SEA : quel est le coût moyen par commande obtenue ?',
        placeholder: 'En FCFA',
        answerType: 'number',
        unit: 'FCFA',
        expectedNumeric: 1500,
        numericTolerance: 0,
        explanation: L(
          '1. Nombre de clics = budget / CPC = 300 000 / 75 = 4 000 clics.',
          '2. Commandes = 4 000 × 5 % = 4 000 × 0,05 = 200 commandes.',
          '3. Coût par commande = 300 000 / 200 = 1 500.',
          'Résultat : 1 500 FCFA par commande. Comme le panier moyen est de 26 000 FCFA, la campagne est largement rentable.'
        ),
      },
      {
        id: 'st-gi343-1-q6',
        label: 'f)',
        prompt: 'L’objectif du mois prochain est un chiffre d’affaires de 12 000 000 FCFA, avec le même panier moyen. Quel est le nombre MINIMAL entier de commandes nécessaires ?',
        placeholder: 'Entier',
        answerType: 'number',
        expectedNumeric: 462,
        numericTolerance: 0,
        explanation: L(
          '1. Commandes nécessaires = objectif de chiffre d’affaires / panier moyen = 12 000 000 / 26 000.',
          '2. 12 000 000 / 26 000 = 461,54 (environ).',
          '3. On ne peut pas vendre une fraction de commande, et 461 commandes donneraient 461 × 26 000 = 11 986 000 < 12 000 000 : on arrondit à l’entier supérieur.',
          '4. Vérification : 462 × 26 000 = 12 012 000 ≥ 12 000 000 ✔.',
          'Résultat : 462 commandes.'
        ),
      },
    ],
    takeaway:
      'Conversion = commandes / visiteurs ; AOV = CA / commandes ; CAC = budget / nouveaux clients ; pour atteindre un objectif, on arrondit à l’entier supérieur.',
  },
  {
    id: 'st-gi343-2',
    subjectCode: 'GI 343',
    ueId: 'ue31',
    title: 'Prix, TVA, marge et commission d’une marketplace',
    topic: 'Prix HT / TTC, TVA à 19,25 %, taux de marque, remise, commission',
    statement:
      'Un revendeur camerounais achète un smartphone 180 000 FCFA HT et le revend 250 000 FCFA HT. Le taux de TVA appliqué est de 19,25 %. Les calculs de TVA se font sur le prix de vente HT.',
    questions: [
      {
        id: 'st-gi343-2-q1',
        label: 'a)',
        prompt: 'Quel est le montant de la TVA sur un smartphone vendu 250 000 FCFA HT ?',
        placeholder: 'En FCFA',
        answerType: 'number',
        unit: 'FCFA',
        expectedNumeric: 48125,
        numericTolerance: 0.01,
        explanation: L(
          '1. TVA = prix HT × taux = 250 000 × 0,1925.',
          '2. Détail : 250 000 × 0,19 = 47 500 ; 250 000 × 0,0025 = 625 ; 47 500 + 625 = 48 125.',
          'Résultat : 48 125 FCFA.'
        ),
      },
      {
        id: 'st-gi343-2-q2',
        label: 'b)',
        prompt: 'Quel est le prix TTC payé par le client ?',
        placeholder: 'En FCFA',
        answerType: 'number',
        unit: 'FCFA',
        expectedNumeric: 298125,
        numericTolerance: 0.01,
        explanation: L(
          '1. Prix TTC = prix HT + TVA = 250 000 + 48 125.',
          '2. Vérification par le coefficient : 250 000 × 1,1925 = 298 125.',
          'Résultat : 298 125 FCFA TTC.'
        ),
      },
      {
        id: 'st-gi343-2-q3',
        label: 'c)',
        prompt: 'Quel est le taux de marque du revendeur (marge brute / prix de vente HT × 100) ?',
        placeholder: 'En %',
        answerType: 'number',
        unit: '%',
        expectedNumeric: 28,
        numericTolerance: 0.01,
        explanation: L(
          '1. Marge brute HT = prix de vente HT − prix d’achat HT = 250 000 − 180 000 = 70 000.',
          '2. Taux de marque = marge / prix de vente HT × 100 = 70 000 / 250 000 × 100.',
          '3. 70 000 / 250 000 = 0,28 ; × 100 = 28.',
          'Résultat : 28 %. (Ne pas confondre avec le taux de marge sur coût d’achat : 70 000 / 180 000 ≈ 38,9 %.)'
        ),
      },
      {
        id: 'st-gi343-2-q4',
        label: 'd)',
        prompt: 'Pour son lancement, le revendeur accorde une remise de 10 % sur le prix de vente HT. Quelle est alors sa marge brute par smartphone ?',
        placeholder: 'En FCFA',
        answerType: 'number',
        unit: 'FCFA',
        expectedNumeric: 45000,
        numericTolerance: 0,
        explanation: L(
          '1. Prix HT remisé = 250 000 × (1 − 0,10) = 250 000 × 0,90 = 225 000.',
          '2. Marge brute = 225 000 − 180 000 = 45 000.',
          'Résultat : 45 000 FCFA (la remise de 25 000 FCFA est entièrement prélevée sur la marge de 70 000 FCFA).'
        ),
      },
      {
        id: 'st-gi343-2-q5',
        label: 'e)',
        prompt: 'Quel est le prix TTC du smartphone après cette remise de 10 % ?',
        placeholder: 'En FCFA',
        answerType: 'number',
        unit: 'FCFA',
        expectedNumeric: 268312.5,
        numericTolerance: 0.5,
        explanation: L(
          '1. Prix HT remisé : 225 000 FCFA.',
          '2. TVA = 225 000 × 0,1925 = 43 312,5 (225 000 × 0,19 = 42 750 ; 225 000 × 0,0025 = 562,5 ; somme : 43 312,5).',
          '3. TTC = 225 000 + 43 312,5 = 268 312,5.',
          '4. Vérification : 225 000 × 1,1925 = 268 312,5.',
          'Résultat : 268 312,5 FCFA TTC (un arrondi au franc, 268 313 FCFA, est accepté).'
        ),
      },
      {
        id: 'st-gi343-2-q6',
        label: 'f)',
        prompt: 'Sans remise, le revendeur vend sur une marketplace qui prélève 8 % de commission sur le prix de vente HT (250 000 FCFA). Quelle est sa marge nette par smartphone ?',
        placeholder: 'En FCFA',
        answerType: 'number',
        unit: 'FCFA',
        expectedNumeric: 50000,
        numericTolerance: 0,
        explanation: L(
          '1. Commission = 8 % × 250 000 = 0,08 × 250 000 = 20 000.',
          '2. Marge nette = marge brute − commission = 70 000 − 20 000 = 50 000.',
          'Résultat : 50 000 FCFA. La marketplace évite de gérer un site propre mais prélève une part de la marge.'
        ),
      },
    ],
    takeaway:
      'TTC = HT × (1 + taux de TVA) ; taux de marque = marge / prix de vente ; une remise s’applique d’abord au prix HT et réduit directement la marge.',
  },
  {
    id: 'st-gi343-3',
    subjectCode: 'GI 343',
    ueId: 'ue31',
    title: 'Paiement mobile, architecture et sécurité d’une boutique',
    topic: 'Webhooks HMAC-SHA256, flux Mobile Money, headless, 3NF, paiement à la livraison',
    statement:
      'La boutique « Kmer Market » accepte MTN MoMo, Orange Money et le paiement à la livraison (COD). Elle utilise un agrégateur de paiement qui notifie le serveur de la boutique par webhook. Sur le mois, 200 commandes ont été passées en paiement à la livraison, au panier moyen de 20 000 FCFA ; 18 % de ces colis ont été refusés à la livraison.',
    questions: [
      {
        id: 'st-gi343-3-q1',
        label: 'a)',
        prompt: 'Pourquoi signe-t-on les notifications de webhook avec HMAC-SHA256 ?',
        answerType: 'choice',
        choices: [
          'Pour compresser les notifications et accélérer le réseau',
          'Pour authentifier l’expéditeur et garantir que le message n’a pas été modifié',
          'Pour remplacer le chiffrement HTTPS/TLS',
          'Pour stocker les numéros de carte bancaire',
        ],
        expectedChoice: 'Pour authentifier l’expéditeur et garantir que le message n’a pas été modifié',
        explanation: L(
          '1. Le webhook est un appel HTTP émis par l’agrégateur vers une URL publique de la boutique : n’importe qui pourrait forger un faux appel « paiement réussi ».',
          '2. La signature HMAC-SHA256 (calculée avec un secret partagé) permet à la boutique de vérifier l’authenticité de l’expéditeur ET l’intégrité du contenu.',
          '3. Elle ne compresse rien et ne remplace pas HTTPS/TLS, qui chiffre le canal.',
          'Résultat : authentifier l’expéditeur et garantir l’intégrité.'
        ),
      },
      {
        id: 'st-gi343-3-q2',
        label: 'b)',
        prompt: 'Quel est l’ordre correct du flux d’un paiement Mobile Money confirmé par webhook ?',
        answerType: 'choice',
        choices: [
          'Commande « payée » → demande de paiement → validation sur le téléphone → webhook reçu → signature vérifiée',
          'Validation sur le téléphone → commande créée → signature vérifiée → demande de paiement → webhook reçu',
          'Commande créée « en attente » → demande de paiement → validation sur le téléphone → webhook signé reçu → signature vérifiée → commande « payée »',
          'Commande créée → webhook reçu → commande « payée » → signature vérifiée → validation sur le téléphone',
        ],
        expectedChoice: 'Commande créée « en attente » → demande de paiement → validation sur le téléphone → webhook signé reçu → signature vérifiée → commande « payée »',
        explanation: L(
          '1. On crée d’abord la commande au statut « en attente », puis on envoie la demande de paiement (notification USSD) au client.',
          '2. Le client valide sur son téléphone ; l’opérateur confirme à l’agrégateur, qui appelle le webhook de la boutique.',
          '3. La boutique VÉRIFIE la signature AVANT de faire confiance au message, puis seulement bascule la commande en « payée ».',
          '4. Les autres ordres marquent une commande payée sans preuve, ou vérifient la signature trop tard.',
          'Résultat : création en attente → demande → validation → webhook → vérification → « payée ».'
        ),
      },
      {
        id: 'st-gi343-3-q3',
        label: 'c)',
        prompt: 'La boutique doit servir un site web, une application mobile et des bornes en magasin. Quel est l’avantage d’une architecture headless ?',
        answerType: 'choice',
        choices: [
          'Un seul code mêlant interface et logique serveur pour tous les canaux',
          'Une base de données unique accessible sans aucune API',
          'La suppression de tout besoin de sécurité HTTPS',
          'Un front-end découplé qui consomme les mêmes API pour chaque canal',
        ],
        expectedChoice: 'Un front-end découplé qui consomme les mêmes API pour chaque canal',
        explanation: L(
          '1. Architecture monolithique : interface et logique serveur fortement couplées, difficile à décliner sur plusieurs canaux.',
          '2. Architecture headless : le back-end expose des API ; chaque canal (web, mobile, borne) possède son propre front-end découplé qui les consomme.',
          'Résultat : front-end découplé consommant les mêmes API.'
        ),
      },
      {
        id: 'st-gi343-3-q4',
        label: 'd)',
        prompt: 'Pourquoi modéliser les commandes et le stock en troisième forme normale (3NF) ?',
        answerType: 'choice',
        choices: [
          'Pour chiffrer automatiquement les paiements',
          'Pour supprimer le besoin de webhooks',
          'Pour éviter la redondance et les anomalies de mise à jour des données',
          'Pour remplacer le pare-feu applicatif (WAF)',
        ],
        expectedChoice: 'Pour éviter la redondance et les anomalies de mise à jour des données',
        explanation: L(
          '1. La 3NF place chaque information à un seul endroit (client, produit, stock, commande dans des tables liées).',
          '2. Ainsi, modifier un prix ou un stock se fait en un seul endroit, sans incohérence entre copies.',
          '3. Elle n’a aucun rôle dans le chiffrement, les webhooks ou le WAF.',
          'Résultat : éviter redondance et anomalies de mise à jour.'
        ),
      },
      {
        id: 'st-gi343-3-q5',
        label: 'e)',
        prompt: 'Combien de colis en paiement à la livraison ont été refusés ce mois-ci ?',
        placeholder: 'Entier',
        answerType: 'number',
        unit: 'colis',
        expectedNumeric: 36,
        numericTolerance: 0,
        explanation: L(
          '1. Un pourcentage se convertit en facteur décimal : 18 % = 18 / 100 = 0,18.',
          '2. Nombre de colis refusés = taux de refus × nombre de commandes en paiement à la livraison = 0,18 × 200.',
          '3. Calcul : 200 × 0,18 = 200 × 0,2 − 200 × 0,02 = 40 − 4 = 36.',
          'Résultat : 36 colis refusés. Ils seront à retourner au stock : le taux de refus est le principal coût caché du paiement à la livraison.'
        ),
      },
      {
        id: 'st-gi343-3-q6',
        label: 'f)',
        prompt: 'Quel chiffre d’affaires a effectivement été encaissé sur ces commandes en paiement à la livraison ?',
        placeholder: 'En FCFA',
        answerType: 'number',
        unit: 'FCFA',
        expectedNumeric: 3280000,
        numericTolerance: 0,
        explanation: L(
          '1. Colis livrés et payés = 200 − 36 = 164.',
          '2. Chiffre d’affaires encaissé = 164 × 20 000 = 3 280 000.',
          '3. Vérification : sans refus, on aurait encaissé 200 × 20 000 = 4 000 000 ; le manque à gagner est 36 × 20 000 = 720 000 ; 4 000 000 − 720 000 = 3 280 000 ✔.',
          'Résultat : 3 280 000 FCFA. Le COD expose la boutique au risque de refus et aux frais de retour : d’où l’intérêt de la confirmation par WhatsApp avant expédition.'
        ),
      },
    ],
    takeaway:
      'Ne jamais valider un paiement sans vérifier la signature du webhook ; le paiement à la livraison transfère le risque d’impayé sur le vendeur.',
  },
  {
    id: 'st-gi343-4',
    subjectCode: 'GI 343',
    ueId: 'ue31',
    title: 'Modèles économiques, cadre légal camerounais et confiance',
    topic: 'Typologies B2C / C2C, marketplace, abonnement (MRR), Loi 2010/012, séquestre (escrow)',
    statement:
      'Un entrepreneur de Douala lance plusieurs activités en ligne : une place de marché, un service par abonnement et une boutique de vêtements. Il doit respecter la législation camerounaise sur le commerce électronique.',
    questions: [
      {
        id: 'st-gi343-4-q1',
        label: 'a)',
        prompt: 'Selon l’article 30 de la Loi n° 2010/012, quel est le délai de rétractation, en jours ouvrables, à compter de la réception physique du bien en commerce électronique ?',
        placeholder: 'Nombre de jours ouvrables',
        answerType: 'number',
        unit: 'jours ouvrables',
        expectedNumeric: 7,
        numericTolerance: 0,
        explanation: L(
          '1. Le commerce électronique camerounais est régi par la Loi n° 2010/012 ; son article 30 fixe le délai de rétractation à 7 jours ouvrables à compter de la réception physique du bien.',
          '2. À ne pas confondre avec le délai de 14 jours de la loi-cadre générale n° 2011/012 sur la protection du consommateur.',
          'Résultat : 7 jours ouvrables.'
        ),
      },
      {
        id: 'st-gi343-4-q2',
        label: 'b)',
        prompt: 'Lequel de ces articles est exclu du droit de rétractation ?',
        answerType: 'choice',
        choices: [
          'Un téléphone neuf livré dans son emballage scellé',
          'Un ordinateur portable jamais ouvert',
          'Une paire de chaussures non portée',
          'Un costume confectionné sur mesure pour le client',
        ],
        expectedChoice: 'Un costume confectionné sur mesure pour le client',
        explanation: L(
          '1. Exclusions légales du droit de rétractation : biens périssables ; biens sur mesure ou personnalisés ; biens descellés pour des raisons d’hygiène et contenus numériques déjà téléchargés.',
          '2. Un costume réalisé selon les mesures du client est un bien sur mesure : il est exclu.',
          '3. Les trois autres articles sont des biens standards, scellés ou intacts : le droit de rétractation s’applique.',
          'Résultat : le costume sur mesure.'
        ),
      },
      {
        id: 'st-gi343-4-q3',
        label: 'c)',
        prompt: 'Sa place de marché réalise 15 000 000 FCFA de ventes par mois (volume d’affaires) et prélève 6 % de commission. Quel est son revenu mensuel ?',
        placeholder: 'En FCFA',
        answerType: 'number',
        unit: 'FCFA',
        expectedNumeric: 900000,
        numericTolerance: 0,
        explanation: L(
          '1. Une marketplace met en relation vendeurs et acheteurs et se rémunère par une commission sur chaque vente, sans stock propre.',
          '2. Revenu = 6 % × 15 000 000 = 0,06 × 15 000 000 = 900 000.',
          'Résultat : 900 000 FCFA par mois.'
        ),
      },
      {
        id: 'st-gi343-4-q4',
        label: 'd)',
        prompt: 'Son service par abonnement compte 150 abonnés payant chacun 5 000 FCFA par mois. Le mois suivant, 10 abonnés se désabonnent et 30 nouveaux s’inscrivent. Quel sera le MRR du mois suivant ?',
        placeholder: 'En FCFA',
        answerType: 'number',
        unit: 'FCFA',
        expectedNumeric: 850000,
        numericTolerance: 0,
        explanation: L(
          '1. Le MRR (Monthly Recurring Revenue) est le revenu récurrent mensuel : nombre d’abonnés × prix de l’abonnement.',
          '2. Abonnés le mois suivant = 150 − 10 + 30 = 170.',
          '3. MRR = 170 × 5 000 = 850 000.',
          '4. Pour comparaison, le MRR initial était de 150 × 5 000 = 750 000 : gain de 100 000 FCFA.',
          'Résultat : 850 000 FCFA.'
        ),
      },
      {
        id: 'st-gi343-4-q5',
        label: 'e)',
        prompt: 'Un particulier vend son téléphone d’occasion à un autre particulier via une plateforme tierce. Quel type d’échange est-ce ?',
        answerType: 'choice',
        choices: ['B2B', 'C2C', 'B2C', 'B2A'],
        expectedChoice: 'C2C',
        explanation: L(
          '1. B2C : entreprise vers particulier. B2B : entre entreprises. B2A : entreprise vers administration.',
          '2. Ici, le vendeur ET l’acheteur sont des particuliers (Consumer), la plateforme n’étant qu’un intermédiaire : C2C.',
          'Résultat : C2C.'
        ),
      },
      {
        id: 'st-gi343-4-q6',
        label: 'f)',
        prompt: 'Pour rassurer les acheteurs, la plateforme bloque les fonds jusqu’à confirmation vérifiable de la livraison (par exemple le scan d’un QR code). Comment appelle-t-on ce mécanisme ?',
        answerType: 'choice',
        choices: ['Un webhook signé', 'Un paiement à la livraison (COD)', 'Un pare-feu applicatif (WAF)', 'Un séquestre (escrow) par smart contract'],
        expectedChoice: 'Un séquestre (escrow) par smart contract',
        explanation: L(
          '1. Un séquestre (escrow) bloque les fonds chez un tiers de confiance ou dans un smart contract jusqu’à réalisation d’une condition vérifiable (livraison confirmée par scan de QR code).',
          '2. Le webhook transporte une notification ; le COD est un paiement en espèces à la remise du colis ; le WAF filtre les attaques web.',
          'Résultat : séquestre (escrow), qui renforce la confiance entre inconnus.'
        ),
      },
    ],
    takeaway:
      'Rétractation en e-commerce camerounais : 7 jours ouvrables (Loi 2010/012, art. 30) sauf biens périssables, sur mesure ou descellés ; MRR = abonnés × prix ; commission = taux × volume.',
  },
];
