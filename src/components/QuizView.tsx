import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  ClipboardCheck,
  MessageSquareText,
  PenTool,
  Award,
} from 'lucide-react';
import { ALL_SUBJECTS, QRO_QUESTIONS, QUIZ_QUESTIONS, UES } from '../data/quizzesAndCards';
import { STARTER_EXERCISES } from '../data/starterExercises';
import { EvalTab, QroAttemptRecord, StarterAttemptRecord, UEId } from '../types/revision';
import { MIN_QCM_REQUIRED } from '../utils/lessonProgress';
import { isValidStarterAttempt } from '../utils/starterCheck';
import { QroView } from './QroView';
import { StarterExerciseView } from './StarterExerciseView';

interface QuizViewProps {
  selectedSubjectCode: string;
  onSelectSubject: (code: string) => void;
  initialTab?: EvalTab;
  onChangeTab?: (tab: EvalTab) => void;
  quizAnswers: Record<string, number>;
  onAnswerQuiz: (questionId: string, optionIndex: number) => void;
  onResetSubjectQuiz: (subjectCode: string) => void;
  qroAttempts: Record<string, QroAttemptRecord>;
  onSaveQroAttempt: (questionId: string, attempt: QroAttemptRecord) => void;
  onResetSubjectQro: (subjectCode: string) => void;
  starterAttempts: Record<string, StarterAttemptRecord>;
  onSaveStarterAttempt: (exerciseId: string, attempt: StarterAttemptRecord) => void;
  onCompleteStarter: (subjectCode: string, score: number, total: number) => void;
  onGoToCourse: (subjectCode: string) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export const QuizView: React.FC<QuizViewProps> = ({
  selectedSubjectCode,
  onSelectSubject,
  initialTab = 'qcm',
  onChangeTab,
  quizAnswers,
  onAnswerQuiz,
  onResetSubjectQuiz,
  qroAttempts,
  onSaveQroAttempt,
  onResetSubjectQro,
  starterAttempts,
  onSaveStarterAttempt,
  onCompleteStarter,
  onGoToCourse,
}) => {
  const [localTab, setLocalTab] = useState<EvalTab>(initialTab);
  const activeTab = onChangeTab ? initialTab : localTab;

  const [ueFilter, setUeFilter] = useState<'all' | UEId>('all');
  const [currentIndex, setCurrentIndex] = useState(0);

  const setTab = (tab: EvalTab) => {
    setLocalTab(tab);
    onChangeTab?.(tab);
  };

  const activeSubject = useMemo(
    () => ALL_SUBJECTS.find((s) => s.code === selectedSubjectCode) ?? ALL_SUBJECTS[0],
    [selectedSubjectCode]
  );

  const filteredSubjects = useMemo(
    () => (ueFilter === 'all' ? ALL_SUBJECTS : ALL_SUBJECTS.filter((s) => s.ueId === ueFilter)),
    [ueFilter]
  );

  const questions = useMemo(
    () => QUIZ_QUESTIONS.filter((q) => q.subjectCode === activeSubject.code),
    [activeSubject.code]
  );

  const safeIndex = Math.min(currentIndex, Math.max(0, questions.length - 1));
  const current = questions[safeIndex];
  const selectedOption = current ? quizAnswers[current.id] : undefined;
  const isAnswered = selectedOption !== undefined;

  const qcmStats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    for (const q of questions) {
      if (quizAnswers[q.id] !== undefined) {
        answered += 1;
        if (quizAnswers[q.id] === q.correctIndex) correct += 1;
      }
    }
    return { answered, correct, total: questions.length };
  }, [questions, quizAnswers]);

  const qroCount = useMemo(
    () => QRO_QUESTIONS.filter((q) => q.subjectCode === activeSubject.code && Boolean(qroAttempts[q.id])).length,
    [activeSubject.code, qroAttempts]
  );
  const qroTotal = useMemo(
    () => QRO_QUESTIONS.filter((q) => q.subjectCode === activeSubject.code).length,
    [activeSubject.code]
  );

  const starterCount = useMemo(
    () =>
      STARTER_EXERCISES.filter(
        (ex) => ex.subjectCode === activeSubject.code && isValidStarterAttempt(starterAttempts[ex.id])
      ).length,
    [activeSubject.code, starterAttempts]
  );
  const starterTotal = useMemo(
    () => STARTER_EXERCISES.filter((ex) => ex.subjectCode === activeSubject.code).length,
    [activeSubject.code]
  );

  const handleSelectSubject = (code: string) => {
    onSelectSubject(code);
    setCurrentIndex(0);
  };

  const handleResetQuiz = () => {
    onResetSubjectQuiz(activeSubject.code);
    setCurrentIndex(0);
  };

  return (
    <div className="space-y-6 animate-enter">
      {/* Evaluation Hub Header + Tabs */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Évaluations corrigées sur le site
            </p>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
              {activeSubject.code} — {activeSubject.shortTitle}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => onGoToCourse(activeSubject.code)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-700 hover:text-indigo-900 transition cursor-pointer self-start sm:self-center"
          >
            <BookOpen className="w-4 h-4" />
            Ouvrir le cours
          </button>
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-3 gap-2"
          role="tablist"
          aria-label="Mode d'évaluation"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'qcm'}
            onClick={() => setTab('qcm')}
            className={`flex items-center justify-between gap-2 px-4 py-3 rounded-xl border text-sm font-semibold transition cursor-pointer ${
              activeTab === 'qcm'
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <ClipboardCheck className="w-4 h-4" />
              QCM (min {MIN_QCM_REQUIRED})
            </span>
            <span className="text-xs opacity-80 tabular-nums">
              {qcmStats.answered}/{qcmStats.total}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'qro'}
            onClick={() => setTab('qro')}
            className={`flex items-center justify-between gap-2 px-4 py-3 rounded-xl border text-sm font-semibold transition cursor-pointer ${
              activeTab === 'qro'
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <MessageSquareText className="w-4 h-4" />
              QRO ({qroTotal})
            </span>
            <span className="text-xs opacity-80 tabular-nums">
              {qroCount}/{qroTotal}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'starter'}
            onClick={() => setTab('starter')}
            className={`flex items-center justify-between gap-2 px-4 py-3 rounded-xl border text-sm font-semibold transition cursor-pointer ${
              activeTab === 'starter'
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <PenTool className="w-4 h-4" />
              Démarrage ({starterTotal})
            </span>
            <span className="text-xs opacity-80 tabular-nums">
              {starterCount}/{starterTotal}
            </span>
          </button>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'qro' ? (
        <QroView
          selectedSubjectCode={activeSubject.code}
          onSelectSubject={handleSelectSubject}
          qroAttempts={qroAttempts}
          onSaveQroAttempt={onSaveQroAttempt}
          onResetSubjectQro={onResetSubjectQro}
          onGoToStarter={() => setTab('starter')}
          onGoToCourse={onGoToCourse}
        />
      ) : activeTab === 'starter' ? (
        <StarterExerciseView
          selectedSubjectCode={activeSubject.code}
          onSelectSubject={handleSelectSubject}
          starterAttempts={starterAttempts}
          onSaveStarterAttempt={onSaveStarterAttempt}
          onCompleteStarter={onCompleteStarter}
          onGoToCourses={onGoToCourse}
          onGoToQuiz={() => setTab('qcm')}
          onGoToQro={() => setTab('qro')}
        />
      ) : (
        <div className="space-y-6">
          {/* UE filter & Subject picker */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setUeFilter('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                    ueFilter === 'all'
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  Toutes les UE
                </button>
                {UES.map((ue) => (
                  <button
                    key={ue.id}
                    type="button"
                    onClick={() => {
                      setUeFilter(ue.id);
                      if (!ue.subjectCodes.includes(activeSubject.code)) {
                        handleSelectSubject(ue.subjectCodes[0]);
                      }
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                      ueFilter === ue.id
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {ue.shortTitle}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 text-sm tabular-nums">
                <span className="text-slate-600">
                  <strong className="text-slate-900">{qcmStats.answered}/{qcmStats.total}</strong> répondus
                  <span className="text-slate-400"> (min {MIN_QCM_REQUIRED} requis)</span>
                </span>
                <span className="text-slate-300" aria-hidden="true">·</span>
                <span className="text-emerald-700">
                  <strong>{qcmStats.correct}</strong> corrects
                </span>
              </div>
            </div>

            <progress
              value={qcmStats.answered}
              max={Math.max(1, qcmStats.total)}
              aria-label="Progression QCM"
              className="w-full h-2 rounded-full overflow-hidden [&::-webkit-progress-bar]:bg-slate-100 [&::-webkit-progress-value]:bg-emerald-600 [&::-webkit-progress-value]:transition-all [&::-moz-progress-bar]:bg-emerald-600"
            />

            <div className="flex flex-wrap gap-2">
              {filteredSubjects.map((subj) => {
                const isSelected = subj.code === activeSubject.code;
                const subjQuestions = QUIZ_QUESTIONS.filter((q) => q.subjectCode === subj.code);
                const answeredCount = subjQuestions.filter((q) => quizAnswers[q.id] !== undefined).length;
                return (
                  <button
                    key={subj.code}
                    type="button"
                    onClick={() => handleSelectSubject(subj.code)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer tabular-nums ${
                      isSelected
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {subj.code} · {answeredCount}/{subjQuestions.length}
                  </button>
                );
              })}
            </div>
          </div>

          {/* CTA when min 10 QCM answered */}
          {qcmStats.answered >= MIN_QCM_REQUIRED && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-start gap-3">
                <Award className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-emerald-950">
                    Minimum QCM atteint ({qcmStats.answered}/{qcmStats.total})
                  </p>
                  <p className="text-xs text-emerald-800 mt-0.5 tabular-nums">
                    Score actuel : {qcmStats.correct}/{qcmStats.answered} bonne(s) réponse(s). Tu peux passer aux 10 QRO ou terminer le reste des questions.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setTab('qro')}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition cursor-pointer"
                >
                  Passer aux 10 QRO
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleResetQuiz}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white text-slate-700 border border-slate-200 text-sm font-medium hover:bg-slate-50 transition cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Réinitialiser
                </button>
              </div>
            </div>
          )}

          {/* Question index strip */}
          {questions.length > 0 && (
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1" role="tablist" aria-label="Questions QCM">
              {questions.map((q, idx) => {
                const ans = quizAnswers[q.id];
                const active = idx === safeIndex;
                let cls = 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50';
                if (active) {
                  cls = 'bg-slate-900 text-white border-slate-900';
                } else if (ans !== undefined) {
                  cls =
                    ans === q.correctIndex
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : 'bg-rose-50 text-rose-800 border-rose-200';
                }
                return (
                  <button
                    key={q.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCurrentIndex(idx)}
                    className={`min-w-[2.5rem] h-10 px-2.5 rounded-xl border text-xs font-bold transition cursor-pointer shrink-0 tabular-nums ${cls}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          )}

          {/* Active Question Card */}
          {current ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 shadow-xs space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                <span className="tabular-nums">
                  Question {safeIndex + 1} sur {questions.length} · {current.subjectCode}
                </span>
                <span>Session {current.session}</span>
              </div>

              <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                {current.prompt}
              </h2>

              <div className="space-y-2.5">
                {current.options.map((option, idx) => {
                  const isPicked = selectedOption === idx;
                  const isRight = idx === current.correctIndex;
                  let buttonClasses =
                    'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100 hover:border-slate-300';

                  if (isAnswered) {
                    if (isRight) {
                      buttonClasses = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                    } else if (isPicked) {
                      buttonClasses = 'bg-rose-50 border-rose-500 text-rose-950';
                    } else {
                      buttonClasses = 'bg-white border-slate-200 text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={`${current.id}-${idx}`}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => onAnswerQuiz(current.id, idx)}
                      className={`w-full text-left flex items-start gap-3.5 p-4 rounded-xl border transition ${
                        isAnswered ? 'cursor-default' : 'cursor-pointer'
                      } ${buttonClasses}`}
                    >
                      <span
                        className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                          isAnswered && isRight
                            ? 'bg-emerald-600 text-white'
                            : isAnswered && isPicked
                            ? 'bg-rose-600 text-white'
                            : 'bg-white border border-slate-300 text-slate-700'
                        }`}
                      >
                        {OPTION_LETTERS[idx]}
                      </span>
                      <span className="flex-1 text-sm sm:text-base leading-relaxed">
                        {option}
                      </span>
                      {isAnswered && isRight && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                      )}
                      {isAnswered && isPicked && !isRight && (
                        <XCircle className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  className={`rounded-xl border p-4 animate-pop ${
                    selectedOption === current.correctIndex
                      ? 'bg-emerald-50 border-emerald-200'
                      : 'bg-rose-50 border-rose-200'
                  }`}
                >
                  <p
                    className={`text-sm font-bold flex items-center gap-2 ${
                      selectedOption === current.correctIndex
                        ? 'text-emerald-950'
                        : 'text-rose-950'
                    }`}
                  >
                    {selectedOption === current.correctIndex ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                        Bonne réponse
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-rose-700" />
                        Bonne réponse : {OPTION_LETTERS[current.correctIndex]}
                      </>
                    )}
                  </p>
                  <p className="text-sm text-slate-800 leading-relaxed mt-1.5">
                    {current.explanation}
                  </p>
                </div>
              )}

              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setCurrentIndex(Math.max(0, safeIndex - 1))}
                  disabled={safeIndex === 0}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Précédente
                </button>
                <button
                  type="button"
                  onClick={handleResetQuiz}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 transition cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Refaire ce QCM
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentIndex(Math.min(questions.length - 1, safeIndex + 1))}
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
              Aucun QCM disponible pour cette matière.
            </div>
          )}
        </div>
      )}
    </div>
  );
};
