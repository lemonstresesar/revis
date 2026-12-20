import React, { useState } from 'react';
import { Calculator, CornerDownLeft, Trash2 } from 'lucide-react';
import { CalcError, evaluateExpression, formatCalcResult } from '../utils/calc';

interface HistoryLine {
  expr: string;
  value: number;
}

const KEYS: { label: string; insert: string; title: string }[] = [
  { label: '√', insert: 'sqrt(', title: 'Racine carrée' },
  { label: 'x²', insert: '^2', title: 'Carré' },
  { label: 'xⁿ', insert: '^', title: 'Puissance' },
  { label: 'ln', insert: 'ln(', title: 'Logarithme népérien' },
  { label: 'exp', insert: 'exp(', title: 'Exponentielle' },
  { label: 'n!', insert: '!', title: 'Factorielle' },
  { label: 'C(n;k)', insert: 'C(;)', title: 'Combinaisons' },
  { label: 'A(n;k)', insert: 'A(;)', title: 'Arrangements' },
  { label: 'π', insert: 'pi', title: 'Pi' },
  { label: 'ans', insert: 'ans', title: 'Dernier résultat' },
];

/** Zone de calcul intégrée : on tape une expression, Entrée donne le résultat. */
export const ScratchCalculator: React.FC = () => {
  const [expr, setExpr] = useState('');
  const [history, setHistory] = useState<HistoryLine[]>([]);
  const [error, setError] = useState('');

  const run = () => {
    if (!expr.trim()) return;
    try {
      const value = evaluateExpression(expr, history[0]?.value ?? 0);
      setHistory((prev) => [{ expr: expr.trim(), value }, ...prev].slice(0, 12));
      setExpr('');
      setError('');
    } catch (err) {
      setError(err instanceof CalcError ? err.message : 'Expression invalide');
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700">
          <Calculator className="w-3.5 h-3.5" />
          Zone de calcul
        </h4>
        {history.length > 0 && (
          <button
            type="button"
            onClick={() => setHistory([])}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-800 cursor-pointer"
          >
            <Trash2 className="w-3 h-3" />
            Effacer
          </button>
        )}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={expr}
          onChange={(e) => {
            setExpr(e.target.value);
            setError('');
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              run();
            }
          }}
          placeholder="Ex. (24+18−9)/40  ou  sqrt(16)"
          aria-label="Expression à calculer"
          className="flex-1 min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-mono text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          type="button"
          onClick={run}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition cursor-pointer"
        >
          <CornerDownLeft className="w-3.5 h-3.5" />
          Calculer
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {KEYS.map((key) => (
          <button
            key={key.label}
            type="button"
            title={key.title}
            onClick={() => setExpr((prev) => prev + key.insert)}
            className="px-2 py-1 rounded-md bg-white border border-slate-200 text-xs font-mono font-semibold text-slate-700 hover:bg-slate-100 transition cursor-pointer"
          >
            {key.label}
          </button>
        ))}
      </div>

      {error && (
        <p className="text-xs font-medium text-rose-700" role="alert">
          {error}
        </p>
      )}

      {history.length > 0 && (
        <ul className="space-y-1 text-sm font-mono" aria-live="polite">
          {history.map((line, i) => (
            <li
              key={`${line.expr}-${i}`}
              className={`flex flex-wrap items-baseline justify-between gap-2 ${
                i === 0 ? 'text-slate-900' : 'text-slate-500'
              }`}
            >
              <span className="break-all">{line.expr}</span>
              <span className="font-bold tabular-nums">= {formatCalcResult(line.value)}</span>
            </li>
          ))}
        </ul>
      )}

      <p className="text-[11px] leading-snug text-slate-500">
        Virgule ou point décimal. Fonctions : sqrt, ln, log, log2, exp, abs. Séparateur d’arguments « ; ».
        « ans » reprend le dernier résultat.
      </p>
    </div>
  );
};
