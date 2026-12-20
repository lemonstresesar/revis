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
  Lightbulb,
  NotebookPen,
} from 'lucide-react';
import { ALL_SUBJECTS, UES } from '../data/quizzesAndCards';
import { getStarterExercisesForSubject, STARTER_EXERCISES } from '../data/starterExercises';
import { StarterAttemptRecord, StarterExercise, StarterQuestion } from '../types/revision';
import {
  checkQuestionAnswer,
  formatExpectedAnswer,
  gradeStarterExercise,
  STARTER_PASS_RATIO,
} from '../utils/starterCheck';
import { ScratchCalculator } from './ScratchCalculator';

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

/** Un enregistrement valide a le format multi-questions (les anciens formats sont ignorés). */
function isValidAttempt(attempt: StarterAttemptRecord | undefined): attempt is StarterAttemptRecord {
  return Boolean(attempt && attempt.answers && attempt.results && typeof attempt.score === 'number');
}

const PASS_PERCENT = Math.round(STARTER_PASS_RATIO * 100);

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

  const [drafts, setDrafts] = useState<Record<string, Record<string, string>>>({});
  const [works, setWorks] = useState<Record<string, string>>({});
  const [editingIds, setEditingIds] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  /** Verdict immédiat par question (bouton « Vérifier ») : true = juste, false = faux. */
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const stats = useMemo(() => {
    let submitted = 0;
    let passed = 0;
    let questionsCorrect = 0;
    let questionsTotal = 0;
    for (const ex of exercises) {
      questionsTotal += ex.questions.length;
      const attempt = starterAttempts[ex.id];
      if (isValidAttempt(attempt)) {
        submitted += 1;
        questionsCorrect += attempt.score;
        if (attempt.isCorrect) passed += 1;
      }
    }
    return { submitted, passed, total: exercises.length, questionsCorrect, questionsTotal };
  }, [exercises, starterAttempts]);

  const checkOne = (exerciseId: string, question: StarterQuestion, value: string) => {
    if (!value.trim()) {
      setErrors((prev) => ({ ...prev, [exerciseId]: 'Écris une réponse avant de vérifier la question.' }));
      return;
    }
    setChecked((prev) => ({ ...prev, [question.id]: checkQuestionAnswer(question, value) }));
    setErrors((prev) => ({ ...prev, [exerciseId]: '' }));
  };

  const setAnswer = (exerciseId: string, questionId: string, value: string) => {
    setChecked((prev) => {
      if (!(questionId in prev)) return prev;
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
    setDrafts((prev) => ({
      ...prev,
      [exerciseId]: { ...(prev[exerciseId] ?? {}), [questionId]: value },
    }));
    setErrors((prev) => ({ ...prev, [exerciseId]: '' }));
  };

  const handleSubmit = (exercise: StarterExercise, e: React.FormEvent) => {
    e.preventDefault();
    const saved = starterAttempts[exercise.id];
    const base = isValidAttempt(saved) ? saved.answers : {};
    const answers: Record<string, string> = {};
    for (const q of exercise.questions) {
      answers[q.id] = (drafts[exercise.id]?.[q.id] ?? base[q.id] ?? '').trim();
    }

    if (exercise.questions.every((q) => !answers[q.id])) {
      setErrors((prev) => ({
        ...prev,
        [exercise.id]: 'Réponds à au moins une question avant de valider.',
      }));
      return;
    }

    const graded = gradeStarterExercise(exercise, answers);
    const attempt: StarterAttemptRecord = {
      answers,
      results: graded.results,
      work: (works[exercise.id] ?? (isValidAttempt(saved) ? saved.work : '') ?? '').trim(),
      score: graded.score,
      total: graded.total,
      isCorrect: graded.isCorrect,
      submittedAt: new Date().toISOString(),
    };

    onSaveStarterAttempt(exercise.id, attempt);
    setChecked((prev) => {
      const next = { ...prev };
      for (const q of exercise.questions) delete next[q.id];
      return next;
    });
    setEditingIds((prev) => ({ ...prev, [exercise.id]: false }));
    setErrors((prev) => ({ ...prev, [exercise.id]: '' }));

    const nextAttempts: Record<string, StarterAttemptRecord> = {
      ...starterAttempts,
      [exercise.id]: attempt,
    };
    const passedCount = exercises.filter((item) => {
      const a = nextAttempts[item.id];
      return isValidAttempt(a) && a.isCorrect;
    }).length;
    onCompleteStarter(activeSubject.code, passedCount, exercises.length);
  };

  const handleRetry = (exercise: StarterExercise) => {
    const saved = starterAttempts[exercise.id];
    if (isValidAttempt(saved)) {
      setDrafts((prev) => ({ ...prev, [exercise.id]: { ...saved.answers } }));
      setWorks((prev) => ({ ...prev, [exercise.id]: saved.work ?? '' }));
    }
    setEditingIds((prev) => ({ ...prev, [exercise.id]: true }));
    setErrors((prev) => ({ ...prev, [exercise.id]: '' }));
  };

  const allDone = stats.total > 0 && stats.submitted >= stats.total;

  const renderQuestionInput = (
    exercise: StarterExercise,
    question: StarterQuestion,
    value: string,
    locked: boolean
  ) => {
    if (question.answerType === 'choice' && question.choices) {
      return (
        <fieldset className="space-y-2" disabled={locked}>
          <legend className="sr-only">Choisis une réponse</legend>
          {question.choices.map((choice) => {
            const selected = value === choice;
            return (
              <label
                key={choice}
                className={`flex items-start gap-3 p-3 rounded-xl border text-sm transition ${
                  locked ? 'cursor-not-allowed' : 'cursor-pointer'
                } ${
                  selected
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <input
                  type="radio"
                  name={`starter-${question.id}`}
                  value={choice}
                  checked={selected}
                  disabled={locked}
                  onChange={(e) => setAnswer(exercise.id, question.id, e.target.value)}
                  className="mt-1 accent-indigo-500"
                />
                <span className="leading-snug">{choice}</span>
              </label>
            );
          })}
        </fieldset>
      );
    }

    return (
      <div className="flex flex-col sm:flex-row gap-2 sm:items-center">
        <input
          id={`starter-input-${question.id}`}
          type="text"
          aria-label={`Réponse à la question ${question.label}`}
          inputMode={question.answerType === 'number' ? 'decimal' : 'text'}
          value={value}
          disabled={locked}
          onChange={(e) => setAnswer(exercise.id, question.id, e.target.value)}
          placeholder={question.placeholder ?? (question.answerType === 'number' ? 'Résultat' : 'Ta réponse')}
          className={`flex-1 rounded-xl border px-3.5 py-2.5 text-sm font-mono text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition ${
            locked ? 'bg-slate-50 border-slate-200 cursor-not-allowed' : 'bg-white border-slate-300'
          }`}
        />
        {question.unit && (
          <span className="text-sm font-semibold text-slate-600 shrink-0">{question.unit}</span>
        )}
      </div>
    );
  };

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
              {exercises.length} exercices complets à plusieurs questions : tu calcules et rédiges sur le
              site, puis tu obtiens la correction développée de chaque question.
            </p>
          </div>
          <div className="text-sm text-slate-600 tabular-nums shrink-0 sm:text-right">
            <div>
              <strong className="text-slate-900">{stats.submitted}/{stats.total}</strong> exercices rendus
              <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
              <strong className="text-emerald-700">{stats.passed}/{stats.total}</strong> réussis
            </div>
            <div className="text-xs text-slate-500 mt-0.5">
              {stats.questionsCorrect}/{stats.questionsTotal} questions justes
            </div>
          </div>
        </div>

        {/* Mandatory no-aid notice */}
        <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-sm text-amber-950">
          <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <p className="font-medium leading-snug">
            Sans aide : fais les calculs dans la zone de calcul, rédige ton développement, puis valide.
            La correction détaillée s’affiche uniquement après validation. Un exercice est réussi à partir
            de {PASS_PERCENT} % de questions justes.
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
              const done = subjExercises.filter((ex) => isValidAttempt(starterAttempts[ex.id])).length;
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
                Exercices de démarrage rendus pour {activeSubject.code}
              </h2>
              <p className="text-sm text-emerald-800 mt-0.5 tabular-nums">
                {stats.passed}/{stats.total} exercice(s) réussi(s) · {stats.questionsCorrect}/
                {stats.questionsTotal} questions justes. Passe au cours ou vérifie l’ensemble des étapes de
                la leçon.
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

      {/* Exercise cards */}
      <div className="space-y-6">
        {exercises.map((exercise, index) => {
          const rawAttempt = starterAttempts[exercise.id];
          const savedAttempt = isValidAttempt(rawAttempt) ? rawAttempt : undefined;
          const isEditing = Boolean(editingIds[exercise.id]);
          const showResult = Boolean(savedAttempt) && !isEditing;
          const values: Record<string, string> = drafts[exercise.id] ?? savedAttempt?.answers ?? {};
          const workValue = works[exercise.id] ?? savedAttempt?.work ?? '';
          const answeredCount = exercise.questions.filter((q) => (values[q.id] ?? '').trim()).length;

          return (
            <section
              key={exercise.id}
              className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-xs space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <PenTool className="w-3.5 h-3.5" />
                  <span>
                    Exercice {index + 1} sur {exercises.length} · {exercise.questions.length} questions
                  </span>
                </div>
                {showResult && savedAttempt ? (
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-bold tabular-nums ${
                      savedAttempt.isCorrect ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {savedAttempt.isCorrect ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <XCircle className="w-4 h-4" />
                    )}
                    {savedAttempt.score}/{savedAttempt.total} ·{' '}
                    {savedAttempt.isCorrect ? 'Réussi' : 'À revoir'}
                  </span>
                ) : (
                  <span className="text-xs font-medium text-slate-500 tabular-nums">
                    {answeredCount}/{exercise.questions.length} répondues
                  </span>
                )}
              </div>

              <div>
                <h2 className="text-lg font-bold text-slate-900">{exercise.title}</h2>
                {exercise.topic && (
                  <p className="text-xs font-medium text-slate-500 mt-0.5">{exercise.topic}</p>
                )}
              </div>

              <p className="text-sm sm:text-base text-slate-800 leading-relaxed whitespace-pre-line">
                {exercise.statement}
              </p>

              {exercise.context && (
                <pre className="rounded-xl bg-slate-900 text-slate-100 p-4 text-xs sm:text-sm font-mono overflow-x-auto leading-relaxed">
                  {exercise.context}
                </pre>
              )}

              <form onSubmit={(e) => handleSubmit(exercise, e)} className="space-y-5">
                <ol className="space-y-5">
                  {exercise.questions.map((question) => {
                    const value = values[question.id] ?? '';
                    const finalOk = savedAttempt?.results[question.id];
                    const quickOk = checked[question.id];
                    const ok = showResult ? finalOk : quickOk;
                    const showFeedback = showResult || quickOk !== undefined;
                    return (
                      <li
                        key={question.id}
                        className={`rounded-xl border p-4 space-y-3 ${
                          showFeedback
                            ? ok
                              ? 'border-emerald-200 bg-emerald-50/40'
                              : 'border-rose-200 bg-rose-50/40'
                            : 'border-slate-200 bg-white'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <span className="inline-flex items-center justify-center min-w-7 h-7 px-1.5 rounded-lg bg-slate-900 text-white text-xs font-bold">
                            {question.label}
                          </span>
                          <p className="text-sm sm:text-base text-slate-900 leading-relaxed whitespace-pre-line flex-1">
                            {question.prompt}
                          </p>
                        </div>

                        {renderQuestionInput(exercise, question, value, showResult)}

                        {!showResult && (
                          <button
                            type="button"
                            onClick={() => checkOne(exercise.id, question, value)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-semibold text-slate-800 hover:bg-slate-50 transition cursor-pointer"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Vérifier cette question
                          </button>
                        )}

                        {showFeedback && (
                          <div className="space-y-2.5 animate-pop" role="status">
                            <p
                              className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold ${
                                ok ? 'bg-emerald-100 text-emerald-900' : 'bg-rose-100 text-rose-900'
                              }`}
                            >
                              {ok ? (
                                <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                              ) : (
                                <XCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                              )}
                              {ok
                                ? 'Juste : ta réponse est correcte.'
                                : 'Faux : ce que tu as répondu n’est pas correct. Voici la bonne réponse et la correction.'}
                            </p>
                            <p className="text-xs text-slate-700">
                              Ta réponse :{' '}
                              <span className="font-mono font-semibold">
                                {value.trim() ? value : '— (sans réponse)'}
                              </span>
                              <span className="mx-2 text-slate-400">·</span>
                              Attendu :{' '}
                              <span className="font-mono font-semibold">
                                {formatExpectedAnswer(question)}
                              </span>
                            </p>
                            <div className="rounded-lg bg-white border border-slate-200 p-3.5">
                              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                                Correction développée
                              </h3>
                              <p className="text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                                {question.explanation}
                              </p>
                            </div>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ol>

                {/* Calculs et développement faits sur le site */}
                {!showResult && (
                  <div className="grid gap-4 lg:grid-cols-2">
                    <ScratchCalculator />
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-2">
                      <label
                        htmlFor={`starter-work-${exercise.id}`}
                        className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700"
                      >
                        <NotebookPen className="w-3.5 h-3.5" />
                        Mon développement
                      </label>
                      <textarea
                        id={`starter-work-${exercise.id}`}
                        value={workValue}
                        onChange={(e) => setWorks((prev) => ({ ...prev, [exercise.id]: e.target.value }))}
                        rows={7}
                        placeholder="Pose ici tes formules, tes étapes de calcul et ton raisonnement. Tu pourras le comparer à la correction."
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-mono text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-y"
                      />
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
                    Valider l’exercice et voir la correction
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </form>

              {/* Bilan après validation */}
              {showResult && savedAttempt && (
                <div
                  className={`rounded-xl border p-4 space-y-3 animate-pop ${
                    savedAttempt.isCorrect
                      ? 'bg-emerald-50 border-emerald-200'
                      : 'bg-rose-50 border-rose-200'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <p
                      className={`text-sm font-bold ${
                        savedAttempt.isCorrect ? 'text-emerald-950' : 'text-rose-950'
                      }`}
                    >
                      {savedAttempt.isCorrect
                        ? `Exercice réussi : ${savedAttempt.score}/${savedAttempt.total} questions justes.`
                        : `${savedAttempt.score}/${savedAttempt.total} questions justes — il en faut ${Math.ceil(
                            savedAttempt.total * STARTER_PASS_RATIO - 1e-9
                          )} pour réussir. Relis les corrections ci-dessus.`}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleRetry(exercise)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Réessayer
                    </button>
                  </div>

                  {savedAttempt.work && (
                    <div className="rounded-lg bg-white/90 border border-slate-200 p-3.5">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                        Ton développement
                      </h3>
                      <p className="text-sm text-slate-800 font-mono leading-relaxed whitespace-pre-wrap">
                        {savedAttempt.work}
                      </p>
                    </div>
                  )}

                  {exercise.takeaway && (
                    <div className="flex items-start gap-2.5 rounded-lg bg-white/90 border border-slate-200 p-3.5">
                      <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                          À retenir
                        </h3>
                        <p className="text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                          {exercise.takeaway}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
};
