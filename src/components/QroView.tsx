import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  BookOpen,
  PenLine,
  ChevronLeft,
  ChevronRight,
  Award,
} from 'lucide-react';
import { ALL_SUBJECTS, QRO_QUESTIONS, UES } from '../data/quizzesAndCards';
import { QroAttemptRecord } from '../types/revision';
import { gradeQroAnswer, QRO_PASS_THRESHOLD } from '../utils/qroCheck';

interface QroViewProps {
  selectedSubjectCode: string;
  onSelectSubject: (code: string) => void;
  qroAttempts: Record<string, QroAttemptRecord>;
  onSaveQroAttempt: (questionId: string, attempt: QroAttemptRecord) => void;
  onResetSubjectQro?: (subjectCode: string) => void;
  onGoToStarter?: (subjectCode: string) => void;
  onGoToCourse?: (subjectCode: string) => void;
}

export const QroView: React.FC<QroViewProps> = ({
  selectedSubjectCode,
  onSelectSubject,
  qroAttempts,
  onSaveQroAttempt,
  onResetSubjectQro,
  onGoToStarter,
  onGoToCourse,
}) => {
  const activeSubject = useMemo(
    () => ALL_SUBJECTS.find((s) => s.code === selectedSubjectCode) ?? ALL_SUBJECTS[0],
    [selectedSubjectCode]
  );

  const questions = useMemo(
    () => QRO_QUESTIONS.filter((q) => q.subjectCode === activeSubject.code),
    [activeSubject.code]
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [editingIds, setEditingIds] = useState<Record<string, boolean>>({});
  const [validationError, setValidationError] = useState('');

  const safeIndex = Math.min(currentIndex, Math.max(0, questions.length - 1));
  const currentQuestion = questions[safeIndex];
  const savedAttempt = currentQuestion ? qroAttempts[currentQuestion.id] : undefined;
  const isEditing = currentQuestion ? Boolean(editingIds[currentQuestion.id]) : false;
  const isShowingResult = Boolean(savedAttempt) && !isEditing;

  const draftValue = currentQuestion
    ? drafts[currentQuestion.id] ?? savedAttempt?.answer ?? ''
    : '';

  const stats = useMemo(() => {
    let answered = 0;
    let passed = 0;
    let totalScore = 0;
    for (const q of questions) {
      const attempt = qroAttempts[q.id];
      if (attempt) {
        answered += 1;
        totalScore += attempt.score;
        if (attempt.passed) passed += 1;
      }
    }
    const average = answered > 0 ? Math.round(totalScore / answered) : 0;
    return { answered, passed, total: questions.length, average };
  }, [questions, qroAttempts]);

  const handleSubjectChange = (code: string) => {
    onSelectSubject(code);
    setCurrentIndex(0);
    setValidationError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentQuestion) return;
    const trimmed = draftValue.trim();
    if (trimmed.length < 10) {
      setValidationError('Rédige une réponse d’au moins 10 caractères avant de valider.');
      return;
    }
    setValidationError('');
    const graded = gradeQroAnswer(currentQuestion, trimmed);
    onSaveQroAttempt(currentQuestion.id, {
      answer: trimmed,
      score: graded.score,
      matchedLabels: graded.matchedLabels,
      missingLabels: graded.missingLabels,
      passed: graded.passed,
      submittedAt: new Date().toISOString(),
    });
    setEditingIds((prev) => ({ ...prev, [currentQuestion.id]: false }));
  };

  const handleRetry = () => {
    if (!currentQuestion) return;
    setDrafts((prev) => ({
      ...prev,
      [currentQuestion.id]: savedAttempt?.answer ?? prev[currentQuestion.id] ?? '',
    }));
    setEditingIds((prev) => ({ ...prev, [currentQuestion.id]: true }));
    setValidationError('');
  };

  const handleNext = () => {
    if (safeIndex < questions.length - 1) {
      setCurrentIndex(safeIndex + 1);
      setValidationError('');
    }
  };

  const handlePrev = () => {
    if (safeIndex > 0) {
      setCurrentIndex(safeIndex - 1);
      setValidationError('');
    }
  };

  const handleResetAll = () => {
    if (!onResetSubjectQro) return;
    onResetSubjectQro(activeSubject.code);
    setCurrentIndex(0);
    setEditingIds({});
    setValidationError('');
  };

  return (
    <div className="space-y-6 animate-enter">
      {/* Subject Selector */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Questions à réponse ouverte (QRO)
            </p>
            <h2 className="text-lg font-bold text-slate-900 mt-0.5">
              {activeSubject.code} — {activeSubject.shortTitle}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="text-slate-600 tabular-nums">
              <strong className="text-slate-900">{stats.answered}/{stats.total}</strong> traitées
            </span>
            <span className="text-slate-300" aria-hidden="true">·</span>
            <span className="text-emerald-700 tabular-nums">
              <strong>{stats.passed}/{stats.total}</strong> validées
            </span>
            <span className="text-slate-300" aria-hidden="true">·</span>
            <span className="text-slate-600 tabular-nums">
              moyenne <strong className="text-slate-900">{stats.average}/100</strong>
            </span>
          </div>
        </div>

        <progress
          value={stats.answered}
          max={Math.max(1, stats.total)}
          aria-label="Progression QRO"
          className="w-full h-2 rounded-full overflow-hidden mb-4 [&::-webkit-progress-bar]:bg-slate-100 [&::-webkit-progress-value]:bg-indigo-600 [&::-webkit-progress-value]:transition-all [&::-moz-progress-bar]:bg-indigo-600"
        />

        <div className="flex flex-wrap gap-2">
          {UES.map((ue) =>
            ue.subjectCodes.map((code) => {
              const subj = ALL_SUBJECTS.find((s) => s.code === code);
              if (!subj) return null;
              const isSelected = subj.code === activeSubject.code;
              const subjQros = QRO_QUESTIONS.filter((q) => q.subjectCode === subj.code);
              const doneCount = subjQros.filter((q) => Boolean(qroAttempts[q.id])).length;
              return (
                <button
                  key={subj.code}
                  type="button"
                  onClick={() => handleSubjectChange(subj.code)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer tabular-nums ${
                    isSelected
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {subj.code} · {doneCount}/{subjQros.length}
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Summary banner when all 10 QRO completed */}
      {stats.total > 0 && stats.answered >= stats.total && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-start gap-3">
            <Award className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-base font-bold text-emerald-950">
                Série QRO terminée pour {activeSubject.code}
              </h3>
              <p className="text-sm text-emerald-800 mt-0.5 tabular-nums">
                {stats.answered}/{stats.total} traitées · {stats.passed}/{stats.total} validées (seuil {QRO_PASS_THRESHOLD}/100) · moyenne {stats.average}/100
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {onGoToStarter && (
              <button
                type="button"
                onClick={() => onGoToStarter(activeSubject.code)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition cursor-pointer"
              >
                Passer aux 2 exercices de démarrage
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
            {onResetSubjectQro && (
              <button
                type="button"
                onClick={handleResetAll}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white text-slate-700 border border-slate-200 text-sm font-medium hover:bg-slate-50 transition cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Tout refaire
              </button>
            )}
          </div>
        </div>
      )}

      {/* Question Navigator */}
      {questions.length > 0 && (
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1" role="tablist" aria-label="Questions QRO">
          {questions.map((q, idx) => {
            const attempt = qroAttempts[q.id];
            const active = idx === safeIndex;
            let stateClasses = 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50';
            if (active) {
              stateClasses = 'bg-slate-900 text-white border-slate-900';
            } else if (attempt?.passed) {
              stateClasses = 'bg-emerald-50 text-emerald-800 border-emerald-200';
            } else if (attempt) {
              stateClasses = 'bg-amber-50 text-amber-800 border-amber-200';
            }
            return (
              <button
                key={q.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setCurrentIndex(idx);
                  setValidationError('');
                }}
                className={`min-w-[2.5rem] h-10 px-2.5 rounded-xl border text-xs font-bold transition cursor-pointer shrink-0 tabular-nums ${stateClasses}`}
              >
                Q{idx + 1}
              </button>
            );
          })}
        </div>
      )}

      {/* Active QRO Card */}
      {currentQuestion ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 shadow-xs space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider tabular-nums">
              Question ouverte {safeIndex + 1} sur {questions.length} · {activeSubject.code}
            </div>
            <div className="text-xs text-slate-500">
              {currentQuestion.keyConcepts.length} notions clés évaluées · validation ≥ {QRO_PASS_THRESHOLD}/100
            </div>
          </div>

          <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
            {currentQuestion.prompt}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor={`qro-input-${currentQuestion.id}`}
                className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2"
              >
                <PenLine className="w-4 h-4 text-slate-500" />
                Ta réponse rédigée
              </label>
              <textarea
                id={`qro-input-${currentQuestion.id}`}
                rows={5}
                value={draftValue}
                disabled={isShowingResult}
                onChange={(e) => {
                  const val = e.target.value;
                  setDrafts((prev) => ({ ...prev, [currentQuestion.id]: val }));
                  if (validationError) setValidationError('');
                }}
                placeholder="Explique avec tes propres mots en citant les notions essentielles du cours..."
                className={`w-full rounded-xl border p-3.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition ${
                  isShowingResult
                    ? 'bg-slate-50 border-slate-200 text-slate-700 cursor-not-allowed'
                    : 'bg-white border-slate-300'
                }`}
              />
              {validationError && (
                <p className="mt-2 text-xs font-medium text-rose-700" role="alert">
                  {validationError}
                </p>
              )}
              {!isShowingResult && (
                <p className="mt-2 text-xs text-slate-500">
                  Correction automatique locale par notions clés du cours (insensible aux accents et à la ponctuation). Le corrigé type s’affiche après validation.
                </p>
              )}
            </div>

            {!isShowingResult && (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition cursor-pointer"
                >
                  Corriger ma réponse
                  <ArrowRight className="w-4 h-4" />
                </button>
                {onGoToCourse && (
                  <button
                    type="button"
                    onClick={() => onGoToCourse(activeSubject.code)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:text-indigo-900 transition cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    Revoir le cours {activeSubject.code}
                  </button>
                )}
              </div>
            )}
          </form>

          {/* Deterministic Correction Result (revealed ONLY after submission) */}
          {isShowingResult && savedAttempt && (
            <div className="space-y-4 pt-4 border-t border-slate-200 animate-pop">
              <div
                className={`rounded-xl border p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 ${
                  savedAttempt.passed
                    ? 'bg-emerald-50 border-emerald-200'
                    : 'bg-amber-50 border-amber-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  {savedAttempt.passed ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0" />
                  ) : (
                    <XCircle className="w-6 h-6 text-amber-700 shrink-0" />
                  )}
                  <div>
                    <p
                      className={`text-sm font-bold ${
                        savedAttempt.passed ? 'text-emerald-950' : 'text-amber-950'
                      }`}
                    >
                      {savedAttempt.passed
                        ? 'Réponse validée'
                        : 'Réponse à compléter'}
                    </p>
                    <p
                      className={`text-xs mt-0.5 tabular-nums ${
                        savedAttempt.passed ? 'text-emerald-800' : 'text-amber-800'
                      }`}
                    >
                      Score obtenu : {savedAttempt.score}/100 (seuil de validation : {QRO_PASS_THRESHOLD}/100)
                    </p>
                  </div>
                </div>
                <div className="text-2xl font-extrabold tabular-nums text-slate-900">
                  {savedAttempt.score}
                  <span className="text-sm font-semibold text-slate-500">/100</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="rounded-xl border border-emerald-200 bg-white p-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5 mb-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                    Notions validées ({savedAttempt.matchedLabels.length})
                  </h4>
                  {savedAttempt.matchedLabels.length > 0 ? (
                    <ul className="space-y-1.5 text-sm text-slate-700">
                      {savedAttempt.matchedLabels.map((label) => (
                        <li key={label} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-1" />
                          <span>{label}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-slate-500">
                      Aucune notion clé détectée dans cette tentative.
                    </p>
                  )}
                </div>

                <div className="rounded-xl border border-rose-200 bg-white p-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-rose-800 flex items-center gap-1.5 mb-2">
                    <XCircle className="w-4 h-4 text-rose-700" />
                    Notions manquantes ({savedAttempt.missingLabels.length})
                  </h4>
                  {savedAttempt.missingLabels.length > 0 ? (
                    <ul className="space-y-1.5 text-sm text-slate-700">
                      {savedAttempt.missingLabels.map((label) => (
                        <li key={label} className="flex items-start gap-2">
                          <XCircle className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-1" />
                          <span>{label}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-emerald-700 font-medium">
                      Toutes les notions attendues sont présentes.
                    </p>
                  )}
                </div>
              </div>

              {/* Model Answer (strictly revealed only after submit) */}
              <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-900 mb-1.5">
                  Réponse type du cours
                </h4>
                <p className="text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                  {currentQuestion.modelAnswer}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleRetry}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-semibold hover:bg-slate-50 transition cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Modifier / réessayer
                </button>
                {safeIndex < questions.length - 1 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition cursor-pointer"
                  >
                    Question suivante
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  onGoToStarter && (
                    <button
                      type="button"
                      onClick={() => onGoToStarter(activeSubject.code)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition cursor-pointer"
                    >
                      Ouvrir les exercices de démarrage
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )
                )}
              </div>
            </div>
          )}

          {/* Footer pagination */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={handlePrev}
              disabled={safeIndex === 0}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              Précédente
            </button>
            <span className="text-xs font-medium text-slate-500 tabular-nums">
              {safeIndex + 1} / {questions.length}
            </span>
            <button
              type="button"
              onClick={handleNext}
              disabled={safeIndex >= questions.length - 1}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
            >
              Suivante
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-slate-600">
          Aucune question ouverte disponible pour cette matière.
        </div>
      )}
    </div>
  );
};
