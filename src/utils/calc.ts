/**
 * Évaluateur d’expressions arithmétiques sécurisé (sans eval) pour la zone de calcul
 * des exercices de démarrage et pour accepter une expression comme réponse (ex. « 24+18-9 »).
 *
 * Syntaxe : + − × ÷ * / ^ ( ) ! %, virgule ou point décimal, fonctions séparées par « ; »
 * sqrt, abs, ln, log (base 10), log2, exp, sin, cos, tan, floor, ceil, round, C(n;k), A(n;k),
 * constantes pi, e et ans (dernier résultat).
 */

export class CalcError extends Error {}

type Token =
  | { t: 'num'; v: number }
  | { t: 'id'; v: string }
  | { t: 'op'; v: string };

function tokenize(src: string): Token[] {
  const s = src
    .replace(/[−–—]/g, '-')
    .replace(/[×·]/g, '*')
    .replace(/÷/g, '/')
    .replace(/π/g, 'pi')
    .replace(/√/g, 'sqrt')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3');
  const tokens: Token[] = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) {
      i += 1;
    } else if (/[0-9.,]/.test(c)) {
      let j = i;
      while (j < s.length && /[0-9.,]/.test(s[j])) j += 1;
      const raw = s.slice(i, j).replace(/,/g, '.');
      if ((raw.match(/\./g) ?? []).length > 1 || raw === '.') throw new CalcError('Nombre invalide');
      tokens.push({ t: 'num', v: Number(raw) });
      i = j;
    } else if (/[a-zA-Z]/.test(c)) {
      let j = i;
      while (j < s.length && /[a-zA-Z0-9]/.test(s[j])) j += 1;
      tokens.push({ t: 'id', v: s.slice(i, j).toLowerCase() });
      i = j;
    } else if ('+-*/^()!%;'.includes(c)) {
      tokens.push({ t: 'op', v: c });
      i += 1;
    } else {
      throw new CalcError(`Caractère non reconnu : ${c}`);
    }
  }
  return tokens;
}

function factorial(n: number): number {
  if (!Number.isInteger(n) || n < 0 || n > 170) throw new CalcError('Factorielle invalide');
  let r = 1;
  for (let k = 2; k <= n; k += 1) r *= k;
  return r;
}

function comb(n: number, k: number): number {
  if (!Number.isInteger(n) || !Number.isInteger(k) || k < 0 || k > n) throw new CalcError('C(n;k) invalide');
  let r = 1;
  const kk = Math.min(k, n - k);
  for (let i = 1; i <= kk; i += 1) r = (r * (n - kk + i)) / i;
  return Math.round(r);
}

function arr(n: number, k: number): number {
  if (!Number.isInteger(n) || !Number.isInteger(k) || k < 0 || k > n) throw new CalcError('A(n;k) invalide');
  let r = 1;
  for (let i = 0; i < k; i += 1) r *= n - i;
  return r;
}

const FUNCS: Record<string, (...a: number[]) => number> = {
  sqrt: (x) => {
    if (x < 0) throw new CalcError('Racine d’un négatif');
    return Math.sqrt(x);
  },
  abs: Math.abs,
  ln: (x) => {
    if (x <= 0) throw new CalcError('ln défini sur ]0 ; +∞[');
    return Math.log(x);
  },
  log: (x) => {
    if (x <= 0) throw new CalcError('log défini sur ]0 ; +∞[');
    return Math.log10(x);
  },
  log2: (x) => {
    if (x <= 0) throw new CalcError('log2 défini sur ]0 ; +∞[');
    return Math.log2(x);
  },
  exp: Math.exp,
  sin: Math.sin,
  cos: Math.cos,
  tan: Math.tan,
  floor: Math.floor,
  ceil: Math.ceil,
  round: Math.round,
  c: comb,
  a: arr,
};

export function evaluateExpression(src: string, ans = 0): number {
  const tokens = tokenize(src);
  if (tokens.length === 0) throw new CalcError('Expression vide');
  let pos = 0;

  const peek = () => tokens[pos];
  const isOp = (v: string) => peek()?.t === 'op' && (peek() as { v: string }).v === v;
  const eat = (v: string) => {
    if (!isOp(v)) throw new CalcError(`« ${v} » attendu`);
    pos += 1;
  };

  // expr := term (('+'|'-') term)*
  function parseExpr(): number {
    let v = parseTerm();
    while (isOp('+') || isOp('-')) {
      const op = (tokens[pos] as { v: string }).v;
      pos += 1;
      const r = parseTerm();
      v = op === '+' ? v + r : v - r;
    }
    return v;
  }

  // term := unary (('*'|'/'|implicit) unary)*
  function parseTerm(): number {
    let v = parseUnary();
    for (;;) {
      if (isOp('*') || isOp('/')) {
        const op = (tokens[pos] as { v: string }).v;
        pos += 1;
        const r = parseUnary();
        if (op === '/' && r === 0) throw new CalcError('Division par zéro');
        v = op === '*' ? v * r : v / r;
      } else if (peek() && (peek().t === 'num' || peek().t === 'id' || isOp('('))) {
        v *= parseUnary(); // multiplication implicite : 2(3+4), 3pi
      } else {
        return v;
      }
    }
  }

  // unary := ('-'|'+') unary | power
  function parseUnary(): number {
    if (isOp('-')) {
      pos += 1;
      return -parseUnary();
    }
    if (isOp('+')) {
      pos += 1;
      return parseUnary();
    }
    return parsePower();
  }

  // power := postfix ('^' unary)?   (associativité à droite)
  function parsePower(): number {
    const base = parsePostfix();
    if (isOp('^')) {
      pos += 1;
      return base ** parseUnary();
    }
    return base;
  }

  // postfix := primary ('!' | '%')*
  function parsePostfix(): number {
    let v = parsePrimary();
    for (;;) {
      if (isOp('!')) {
        pos += 1;
        v = factorial(v);
      } else if (isOp('%')) {
        pos += 1;
        v /= 100;
      } else {
        return v;
      }
    }
  }

  function parsePrimary(): number {
    const tok = peek();
    if (!tok) throw new CalcError('Expression incomplète');
    if (tok.t === 'num') {
      pos += 1;
      return tok.v;
    }
    if (tok.t === 'id') {
      pos += 1;
      if (tok.v === 'pi') return Math.PI;
      if (tok.v === 'e') return Math.E;
      if (tok.v === 'ans') return ans;
      const fn = FUNCS[tok.v];
      if (!fn) throw new CalcError(`Fonction inconnue : ${tok.v}`);
      eat('(');
      const args = [parseExpr()];
      while (isOp(';')) {
        pos += 1;
        args.push(parseExpr());
      }
      eat(')');
      return fn(...args);
    }
    if (isOp('(')) {
      pos += 1;
      const v = parseExpr();
      eat(')');
      return v;
    }
    throw new CalcError(`Symbole inattendu : ${tok.v}`);
  }

  const value = parseExpr();
  if (pos < tokens.length) throw new CalcError('Expression invalide');
  if (!Number.isFinite(value)) throw new CalcError('Résultat non fini');
  return value;
}

/** Affiche un résultat avec virgule décimale française et au plus 10 chiffres significatifs. */
export function formatCalcResult(value: number): string {
  if (Number.isInteger(value) && Math.abs(value) < 1e15) {
    return value.toLocaleString('fr-FR').replace(/[\u202f\u00a0]/g, ' ');
  }
  const rounded = Number(value.toPrecision(10));
  return String(rounded).replace('.', ',');
}
