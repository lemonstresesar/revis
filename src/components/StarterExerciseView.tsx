import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  PenTool,
  ShieldAlert,
  BookOpen,
  Award,
  ClipboardCheck,
} from 'lucide-react';
import { ALL_SUBJECTS, UES } from '../data/quizzesAndCards';
import { getStarterExercisesForSubject, STARTER_EXERCISES } from '../data/starterExercises';
import { StarterAttemptRecord } from '../types/revision';
import { gradeStarterExercise } from '../utils/starterCheck';

interface StarterExerciseViewProps {
  selectedSubjectCode: string;
  onSelectSubject: (code: string) => void;
  starterAttempts: Record<string, StarterAttemptRecord>;
  onSaveStarterAttempt: (exerciseId: string, attempt: StarterAttemptRecord) => void;
  onCompleteStarter: (subjectCode: string, score: number, total: number) => void;
  onGoToCourses?: (subjectCode: string) => void;
  onGoToQuiz?: (subjectCode: string) => void;
  onGoToQro?: (subjectCode: string) => void;
}

export const StarterExerciseView: React.FC<StarterExerciseViewProps> = ({
  selectedSubjectCode,
  onSelectSubject,
  starterAttempts,
  onSaveStarterAttempt,
  onCompleteStarter,
  onGoToCourses,
  onGoToQuiz,
  onGoToQro,
}) => {
  const activeSubject = useMemo(
    () => ALL_SUBJECTS.find((s) => s.code === selectedSubjectCode) ?? ALL_SUBJECTS[0],
    [selectedSubjectCode]
  );

  const exercises = useMemo(
    () => getStarterExercisesForSubject(activeSubject.code),
    [activeSubject.code]
  );

  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [editingIds, setEditingIds] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  const stats = useMemo(() => {
    let submitted = 0;
    let correct = 0;
    for (const ex of exercises) {
      const attempt = starterAttempts[ex.id];
      if (attempt) {
        submitted += 1;
        if (attempt.isCorrect) correct += 1;
      }
    }
    return { submitted, correct, total: exercises.length };
  }, [exercises, starterAttempts]);

  const handleSubmit = (exerciseId: string, e: React.FormEvent) => {
    e.preventDefault();
    const exercise = exercises.find((item) => item.id === exerciseId);
    if (!exercise) return;

    const raw = (drafts[exerciseId] ?? '').trim();
    if (!raw) {
      setErrors((prev) => ({
        ...prev,
        [exerciseId]:
          exercise.answerType === 'choice'
            ? 'Sélectionne une réponse avant de valider.'
            : 'Saisis ton résultat obtenu à la main avant de valider.',
      }));
      return;
    }

    const graded = gradeStarterExercise(exercise, raw);
    const attempt: StarterAttemptRecord = {
      answer: raw,
      isCorrect: graded.isCorrect,
      submittedAt: new Date().toISOString(),
    };

    onSaveStarterAttempt(exerciseId, attempt);
    setEditingIds((prev) => ({ ...prev, [exerciseId]: false }));
    setErrors((prev) => ({ ...prev, [exerciseId]: '' }));

    const nextAttempts: Record<string, StarterAttemptRecord> = {
      ...starterAttempts,
      [exerciseId]: attempt,
    };
    const score = exercises.filter((item) => nextAttempts[item.id]?.isCorrect).length;
    onCompleteStarter(activeSubject.code, score, exercises.length);
  };

  const handleRetry = (exerciseId: string) => {
    const saved = starterAttempts[exerciseId];
    setDrafts((prev) => ({
      ...prev,
      [exerciseId]: saved?.answer ?? prev[exerciseId] ?? '',
    }));
    setEditingIds((prev) => ({ ...prev, [exerciseId]: true }));
    setErrors((prev) => ({ ...prev, [exerciseId]: '' }));
  };

  const allDone = stats.total > 0 && stats.submitted >= stats.total;

  return (
    <div className="space-y-6 animate-enter">
      {/* Header & Subject Selector */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Exercices de démarrage · Sans aide
            </p>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
              {activeSubject.code} — {activeSubject.shortTitle}
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              2 exercices courts par matière à résoudre sur papier, sans indice.
            </p>
          </div>
          <div className="text-sm text-slate-600 tabular-nums shrink-0">
            <strong className="text-slate-900">{stats.submitted}/{stats.total}</strong> soumis
            <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
            <strong className="text-emerald-700">{stats.correct}/{stats.total}</strong> réussis
          </div>
        </div>

        {/* Mandatory no-aid notice */}
        <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-sm text-amber-950">
          <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <p className="font-medium leading-snug">
            À faire à la main, sans aide — la correction détaillée s’affiche uniquement après validation.
          </p>
        </div>

        <progress
          value={stats.submitted}
          max={Math.max(1, stats.total)}
          aria-label="Progression des exercices de démarrage"
          className="w-full h-2 rounded-full overflow-hidden [&::-webkit-progress-bar]:bg-slate-100 [&::-webkit-progress-value]:bg-slate-900 [&::-webkit-progress-value]:transition-all [&::-moz-progress-bar]:bg-slate-900"
        />

        <div className="flex flex-wrap gap-2">
          {UES.map((ue) =>
            ue.subjectCodes.map((code) => {
              const subj = ALL_SUBJECTS.find((s) => s.code === code);
              if (!subj) return null;
              const isSelected = subj.code === activeSubject.code;
              const subjExercises = STARTER_EXERCISES.filter((ex) => ex.subjectCode === subj.code);
              const done = subjExercises.filter((ex) => Boolean(starterAttempts[ex.id])).length;
              return (
                <button
                  key={subj.code}
                  type="button"
                  onClick={() => onSelectSubject(subj.code)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer tabular-nums ${
                    isSelected
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {subj.code} · {done}/{subjExercises.length}
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Completion banner */}
      {allDone && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-start gap-3">
            <Award className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
            <div>
              <h2 className="text-base font-bold text-emerald-950">
                Exercices de démarrage complétés pour {activeSubject.code}
              </h2>
              <p className="text-sm text-emerald-800 mt-0.5 tabular-nums">
                Score : {stats.correct}/{stats.total} réussi(s). Passe au cours ou vérifie l’ensemble des étapes de la leçon.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {onGoToCourses && (
              <button
                type="button"
                onClick={() => onGoToCourses(activeSubject.code)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                Ouvrir le cours
              </button>
            )}
            {onGoToQuiz && (
              <button
                type="button"
                onClick={() => onGoToQuiz(activeSubject.code)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-slate-800 border border-slate-200 text-sm font-semibold hover:bg-slate-50 transition cursor-pointer"
              >
                <ClipboardCheck className="w-4 h-4" />
                QCM
              </button>
            )}
            {onGoToQro && (
              <button
                type="button"
                onClick={() => onGoToQro(activeSubject.code)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-slate-800 border border-slate-200 text-sm font-semibold hover:bg-slate-50 transition cursor-pointer"
              >
                QRO
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Exercise Cards */}
      <div className="space-y-5">
        {exercises.map((exercise, index) => {
          const savedAttempt = starterAttempts[exercise.id];
          const isEditing = Boolean(editingIds[exercise.id]);
          const showResult = Boolean(savedAttempt) && !isEditing;
          const currentValue = drafts[exercise.id] ?? savedAttempt?.answer ?? '';
          const gradedPreview = savedAttempt
            ? gradeStarterExercise(exercise, savedAttempt.answer)
            : null;

          return (
            <section
              key={exercise.id}
              className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-xs space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <PenTool className="w-3.5 h-3.5" />
                  <span>Exercice {index + 1} sur {exercises.length} · Sans aide</span>
                </div>
                {showResult && savedAttempt ? (
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                      savedAttempt.isCorrect ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {savedAttempt.isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        Exact
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" />
                        À corriger
                      </>
                    )}
                  </span>
                ) : (
                  <span className="text-xs font-medium text-slate-500">
                    En attente de validation
                  </span>
                )}
              </div>

              <h2 className="text-lg font-bold text-slate-900">{exercise.title}</h2>

              {exercise.context && (
                <pre className="rounded-xl bg-slate-900 text-slate-100 p-4 text-xs sm:text-sm font-mono overflow-x-auto leading-relaxed">
                  {exercise.context}
                </pre>
              )}

              <p className="text-sm sm:text-base text-slate-800 leading-relaxed whitespace-pre-line">
                {exercise.prompt}
              </p>

              <form onSubmit={(e) => handleSubmit(exercise.id, e)} className="space-y-4">
                {exercise.answerType === 'choice' && exercise.choices ? (
                  <fieldset className="space-y-2" disabled={showResult}>
                    <legend className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                      Choisis une réponse
                    </legend>
                    {exercise.choices.map((choice) => {
                      const selected = currentValue === choice;
                      return (
                        <label
                          key={choice}
                          className={`flex items-start gap-3 p-3.5 rounded-xl border text-sm transition ${
                            showResult ? 'cursor-not-allowed' : 'cursor-pointer'
                          } ${
                            selected
                              ? 'bg-slate-900 text-white border-slate-900'
                              : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          <input
                            type="radio"
                            name={`starter-${exercise.id}`}
                            value={choice}
                            checked={selected}
                            disabled={showResult}
                            onChange={(e) => {
                              setDrafts((prev) => ({
                                ...prev,
                                [exercise.id]: e.target.value,
                              }));
                              setErrors((prev) => ({ ...prev, [exercise.id]: '' }));
                            }}
                            className="mt-1 accent-indigo-500"
                          />
                          <span className="leading-snug">{choice}</span>
                        </label>
                      );
                    })}
                  </fieldset>
                ) : (
                  <div>
                    <label
                      htmlFor={`starter-input-${exercise.id}`}
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5"
                    >
                      Ta réponse {exercise.unit ? `(${exercise.unit})` : ''}
                    </label>
                    <div className="flex flex-col sm:flex-row gap-2 sm:items-center">
                      <input
                        id={`starter-input-${exercise.id}`}
                        type="text"
                        inputMode={exercise.answerType === 'number' ? 'decimal' : 'text'}
                        value={currentValue}
                        disabled={showResult}
                        onChange={(e) => {
                          setDrafts((prev) => ({
                            ...prev,
                            [exercise.id]: e.target.value,
                          }));
                          setErrors((prev) => ({ ...prev, [exercise.id]: '' }));
                        }}
                        placeholder={exercise.placeholder}
                        className={`flex-1 rounded-xl border px-3.5 py-2.5 text-sm font-mono text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition ${
                          showResult
                            ? 'bg-slate-50 border-slate-200 cursor-not-allowed'
                            : 'bg-white border-slate-300'
                        }`}
                      />
                      {exercise.unit && (
                        <span className="text-sm font-semibold text-slate-600 shrink-0">
                          {exercise.unit}
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {errors[exercise.id] && (
                  <p className="text-xs font-medium text-rose-700" role="alert">
                    {errors[exercise.id]}
                  </p>
                )}

                {!showResult && (
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition cursor-pointer"
                  >
                    Valider et voir la correction
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </form>

              {/* Post-submission feedback & worked correction ONLY */}
              {showResult && savedAttempt && gradedPreview && (
                <div
                  className={`rounded-xl border p-4 space-y-3 animate-pop ${
                    savedAttempt.isCorrect
                      ? 'bg-emerald-50 border-emerald-200'
                      : 'bg-rose-50 border-rose-200'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5">
                      {savedAttempt.isCorrect ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <p
                          className={`text-sm font-bold ${
                            savedAttempt.isCorrect ? 'text-emerald-950' : 'text-rose-950'
                          }`}
                        >
                          {savedAttempt.isCorrect
                            ? 'Bonne réponse !'
                            : 'Pas encore exact — compare avec la correction ci-dessous.'}
                        </p>
                        <p className="text-xs text-slate-700 mt-1">
                          Ta réponse : <span className="font-mono font-semibold">{savedAttempt.answer}</span>
                          <span className="mx-2 text-slate-400">·</span>
                          Attendu : <span className="font-mono font-semibold">{gradedPreview.expectedDisplay}</span>
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleRetry(exercise.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Réessayer
                    </button>
                  </div>

                  <div className="rounded-lg bg-white/90 border border-slate-200 p-3.5">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Correction détaillée étape par étape
                    </h3>
                    <p className="text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                      {exercise.explanation}
                    </p>
                  </div>
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
};
