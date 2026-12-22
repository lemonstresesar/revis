import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Flame,
  FolderArchive,
  Layers,
  MessageSquareText,
  PenTool,
  X,
  AlertTriangle,
} from 'lucide-react';
import {
  ALL_SUBJECTS,
  ARCHIVE_DOCUMENTS,
  INITIAL_FLASHCARDS,
  QRO_QUESTIONS,
  QUIZ_QUESTIONS,
  UES,
} from '../data/quizzesAndCards';
import { STARTER_EXERCISES } from '../data/starterExercises';
import type { EvalTab, RevisionProgress, Subject } from '../types/revision';
import { computeLessonMastery } from '../utils/lessonProgress';

interface HomeViewProps {
  progress: RevisionProgress;
  onOpenCourse: (subjectCode: string) => void;
  onOpenEvalTab: (subjectCode: string, tab: EvalTab) => void;
  onOpenFlashcards: (subjectCode: string) => void;
  onOpenArchives: () => void;
}

export function HomeView({
  progress,
  onOpenCourse,
  onOpenEvalTab,
  onOpenFlashcards,
  onOpenArchives,
}: HomeViewProps) {
  const [modalSubject, setModalSubject] = useState<Subject | null>(null);

  const masteryByCode = useMemo(() => {
    const map: Record<string, ReturnType<typeof computeLessonMastery>> = {};
    for (const subj of ALL_SUBJECTS) {
      map[subj.code] = computeLessonMastery(
        subj,
        QUIZ_QUESTIONS,
        QRO_QUESTIONS,
        STARTER_EXERCISES,
        progress
      );
    }
    return map;
  }, [progress]);

  const totals = useMemo(() => {
    let sectionsRead = 0;
    let totalSections = 0;
    let qcmAnswered = 0;
    let qcmCorrect = 0;
    let qroCompleted = 0;
    let startersCompleted = 0;
    let masteredLessons = 0;

    for (const subj of ALL_SUBJECTS) {
      const m = masteryByCode[subj.code];
      sectionsRead += m.sectionsRead;
      totalSections += m.totalSections;
      qcmAnswered += m.qcmAnswered;
      qcmCorrect += m.qcmCorrect;
      qroCompleted += m.qroCompleted;
      startersCompleted += m.startersCompleted;
      if (m.isMastered) masteredLessons += 1;
    }

    const totalCards = INITIAL_FLASHCARDS.length + progress.customCards.length;
    const knownCards = Object.values(progress.cardStatuses).filter(
      (st) => st === 'known'
    ).length;

    return {
      sectionsRead,
      totalSections,
      qcmAnswered,
      qcmCorrect,
      qroCompleted,
      totalQro: QRO_QUESTIONS.length,
      startersCompleted,
      totalStarters: STARTER_EXERCISES.length,
      masteredLessons,
      knownCards,
      totalCards,
    };
  }, [masteryByCode, progress.cardStatuses, progress.customCards.length]);

  const resumeSubject = useMemo(
    () =>
      ALL_SUBJECTS.find((s) => s.code === progress.lastSubjectCode) ??
      ALL_SUBJECTS[0],
    [progress.lastSubjectCode]
  );

  const resumeMastery = masteryByCode[resumeSubject.code];

  const handleResumeNextStep = () => {
    if (resumeMastery.nextStep === 'courses') {
      onOpenCourse(resumeSubject.code);
    } else if (resumeMastery.nextStep === 'qcm') {
      onOpenEvalTab(resumeSubject.code, 'qcm');
    } else if (resumeMastery.nextStep === 'qro') {
      onOpenEvalTab(resumeSubject.code, 'qro');
    } else if (resumeMastery.nextStep === 'starter') {
      onOpenEvalTab(resumeSubject.code, 'starter');
    } else {
      onOpenCourse(resumeSubject.code);
    }
  };

  const nextStepLabel = (step: ReturnType<typeof computeLessonMastery>['nextStep']) => {
    switch (step) {
      case 'courses':
        return 'Lire le cours';
      case 'qcm':
        return 'Faire les QCM';
      case 'qro':
        return 'Faire les QRO';
      case 'starter':
        return 'Exercices sans aide';
      default:
        return 'Leçon maîtrisée';
    }
  };

  const modalMastery = modalSubject ? masteryByCode[modalSubject.code] : null;
  const modalUe = modalSubject
    ? UES.find((u) => u.id === modalSubject.ueId)
    : null;

  return (
    <div className="space-y-8 animate-enter">
      {/* Compact Hero */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wide text-indigo-700">
              DUT 2 GI · IUT de Douala · {ALL_SUBJECTS.length} matières ·{' '}
              {ARCHIVE_DOCUMENTS.filter((d) => Boolean(d.pdfUrl)).length} PDF
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Tableau de maîtrise par leçon
            </h1>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              Uniquement le contenu des cours officiels. Une leçon est validée lorsque le
              cours est lu, au moins 10 QCM sont faits, les 10 QRO sont corrigées et les
              exercices de démarrage sont résolus sur le site sans aide.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col lg:min-w-[260px]">
            <button
              type="button"
              onClick={handleResumeNextStep}
              className="inline-flex items-center justify-between gap-3 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
            >
              <span className="truncate">
                {resumeSubject.code} · {nextStepLabel(resumeMastery.nextStep)}
              </span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>
            <button
              type="button"
              onClick={onOpenArchives}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
            >
              <FolderArchive className="h-4 w-4 text-slate-500" />
              Ouvrir les {ARCHIVE_DOCUMENTS.filter((d) => Boolean(d.pdfUrl)).length} PDF sources
            </button>
          </div>
        </div>

        {/* Summary Metrics */}
        <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-100 pt-6 lg:grid-cols-5">
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Leçons comprises</span>
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">
              {totals.masteredLessons}
              <span className="text-sm font-medium text-slate-400">
                /{ALL_SUBJECTS.length}
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Chapitres lus</span>
              <BookOpen className="h-4 w-4 text-indigo-600" />
            </div>
            <div className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">
              {totals.sectionsRead}
              <span className="text-sm font-medium text-slate-400">
                /{totals.totalSections}
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>QCM répondus</span>
              <ClipboardCheck className="h-4 w-4 text-sky-600" />
            </div>
            <div className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">
              {totals.qcmAnswered}
              <span className="text-sm font-medium text-slate-400">
                /{QUIZ_QUESTIONS.length}
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>QRO corrigées</span>
              <MessageSquareText className="h-4 w-4 text-violet-600" />
            </div>
            <div className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">
              {totals.qroCompleted}
              <span className="text-sm font-medium text-slate-400">
                /{totals.totalQro}
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 col-span-2 lg:col-span-1">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Série & fiches</span>
              <Flame className="h-4 w-4 text-amber-600" />
            </div>
            <div className="mt-1 flex items-baseline gap-2 font-mono text-2xl font-bold text-slate-900 tabular-nums">
              {progress.streakDays}j
              <span className="text-xs font-medium text-slate-500">
                · {totals.knownCards}/{totals.totalCards} fiches
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* UE Shelves */}
      <div className="space-y-8">
        {UES.map((ue) => {
          const ueSubjects = ALL_SUBJECTS.filter((s) => s.ueId === ue.id);
          const ueMastered = ueSubjects.filter(
            (s) => masteryByCode[s.code].isMastered
          ).length;

          return (
            <section key={ue.id} className="space-y-4">
              <div
                className={`flex flex-col gap-1 rounded-xl border px-4 py-3 sm:flex-row sm:items-center sm:justify-between ${ue.accentBg} ${ue.borderClass}`}
              >
                <div>
                  <div className={`text-xs font-bold uppercase tracking-wide ${ue.textClass}`}>
                    {ue.code} · {ueSubjects.length} matières
                  </div>
                  <h2 className="text-lg font-bold text-slate-900">{ue.title}</h2>
                </div>
                <span className="font-mono text-xs font-semibold text-slate-700 tabular-nums">
                  {ueMastered}/{ueSubjects.length} maîtrisées
                </span>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {ueSubjects.map((subj) => {
                  const m = masteryByCode[subj.code];
                  const gatesDone = [
                    m.isCourseDone,
                    m.isQcmDone,
                    m.isQroDone,
                    m.isStarterDone,
                  ].filter(Boolean).length;

                  return (
                    <article
                      key={subj.code}
                      className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-indigo-300"
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="text-xs font-medium text-slate-500">
                              <span className="font-mono font-semibold text-slate-800">
                                {subj.code}
                              </span>
                              {' · '}
                              <span>{subj.credits} crédits</span>
                              {' · '}
                              <span>{m.totalSections} chapitres</span>
                            </div>
                            <h3 className="mt-1 text-base font-bold text-slate-900">
                              {subj.title}
                            </h3>
                          </div>
                          <button
                            type="button"
                            onClick={() => setModalSubject(subj)}
                            className="shrink-0 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                          >
                            Détails
                          </button>
                        </div>

                        <p className="text-sm leading-relaxed text-slate-600">
                          {subj.tagline}
                        </p>

                        {/* 4 Mastery Gates */}
                        <div className="space-y-2 pt-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-slate-700">
                              {m.isMastered ? (
                                <span className="inline-flex items-center gap-1 text-emerald-700">
                                  <CheckCircle2 className="h-3.5 w-3.5" />
                                  Leçon comprise & terminée
                                </span>
                              ) : m.isComplete ? (
                                <span className="inline-flex items-center gap-1 text-amber-700">
                                  <AlertTriangle className="h-3.5 w-3.5" />
                                  À consolider
                                </span>
                              ) : (
                                `${gatesDone}/4 étapes validées`
                              )}
                            </span>
                            <span className="font-mono text-slate-500 tabular-nums">
                              {gatesDone * 25}%
                            </span>
                          </div>
                          <progress
                            className="h-1.5 w-full overflow-hidden rounded-full [&::-webkit-progress-bar]:rounded-full [&::-webkit-progress-bar]:bg-slate-100 [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-indigo-600 [&::-moz-progress-bar]:rounded-full [&::-moz-progress-bar]:bg-indigo-600"
                            value={gatesDone}
                            max={4}
                            aria-label={`Progression ${subj.code}`}
                          />
                          <div className="grid grid-cols-2 gap-1.5 text-[11px] text-slate-600 sm:grid-cols-4">
                            <span className={m.isCourseDone ? 'font-semibold text-emerald-700' : ''}>
                              Cours {m.sectionsRead}/{m.totalSections}
                            </span>
                            <span className={m.isQcmDone ? 'font-semibold text-emerald-700' : ''}>
                              QCM {m.qcmAnswered}/{m.totalQcm}
                            </span>
                            <span className={m.isQroDone ? 'font-semibold text-emerald-700' : ''}>
                              QRO {m.qroCompleted}/{m.qroTotal}
                            </span>
                            <span className={m.isStarterDone ? 'font-semibold text-emerald-700' : ''}>
                              Dém. {m.startersCompleted}/{m.startersTotal}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
                        <button
                          type="button"
                          onClick={() => onOpenCourse(subj.code)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                        >
                          <BookOpen className="h-3.5 w-3.5" />
                          Cours
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenEvalTab(subj.code, 'qcm')}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-indigo-300 hover:text-indigo-700"
                        >
                          <ClipboardCheck className="h-3.5 w-3.5" />
                          QCM
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenEvalTab(subj.code, 'qro')}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-indigo-300 hover:text-indigo-700"
                        >
                          <MessageSquareText className="h-3.5 w-3.5" />
                          QRO
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenEvalTab(subj.code, 'starter')}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-indigo-300 hover:text-indigo-700"
                        >
                          <PenTool className="h-3.5 w-3.5" />
                          Démarrage
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenFlashcards(subj.code)}
                          className="ml-auto inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                          title="Fiches mémo"
                        >
                          <Layers className="h-3.5 w-3.5" />
                          Fiches
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Subject Detail Modal */}
      {modalSubject && modalMastery && modalUe && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="subject-modal-title"
          onClick={() => setModalSubject(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-slate-500">
                  <span className={modalUe.textClass}>{modalUe.code}</span>
                  {' · '}
                  <span className="font-mono text-slate-700">{modalSubject.code}</span>
                  {' · '}
                  <span>{modalSubject.credits} crédits</span>
                </div>
                <h2
                  id="subject-modal-title"
                  className="mt-1 text-xl font-bold text-slate-900"
                >
                  {modalSubject.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setModalSubject(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                aria-label="Fermer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {modalSubject.tagline}
            </p>

            <div className="mt-5 space-y-2">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Objectifs du cours
              </h3>
              <ul className="space-y-1.5 text-sm text-slate-700">
                {modalSubject.objectives.map((obj, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="text-xs text-slate-500">Cours lu</div>
                <div className="font-mono text-base font-bold text-slate-900 tabular-nums">
                  {modalMastery.sectionsRead}/{modalMastery.totalSections}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="text-xs text-slate-500">QCM (min 10)</div>
                <div className="font-mono text-base font-bold text-slate-900 tabular-nums">
                  {modalMastery.qcmAnswered}/{modalMastery.totalQcm}
                  {modalMastery.qcmAnswered > 0 && (
                    <span className="ml-1.5 text-xs font-normal text-slate-500">
                      ({modalMastery.qcmCorrect} justes)
                    </span>
                  )}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="text-xs text-slate-500">QRO (10)</div>
                <div className="font-mono text-base font-bold text-slate-900 tabular-nums">
                  {modalMastery.qroCompleted}/{modalMastery.qroTotal}
                  {modalMastery.qroCompleted > 0 && (
                    <span className="ml-1.5 text-xs font-normal text-slate-500">
                      (moy. {modalMastery.qroAverageScore}/100)
                    </span>
                  )}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="text-xs text-slate-500">Démarrage sans aide</div>
                <div className="font-mono text-base font-bold text-slate-900 tabular-nums">
                  {modalMastery.startersCompleted}/{modalMastery.startersTotal}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  const code = modalSubject.code;
                  setModalSubject(null);
                  onOpenCourse(code);
                }}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Lire le cours
              </button>
              <button
                type="button"
                onClick={() => {
                  const code = modalSubject.code;
                  const target = modalMastery.nextStep;
                  setModalSubject(null);
                  if (target === 'courses') onOpenCourse(code);
                  else if (target === 'done') onOpenEvalTab(code, 'qcm');
                  else onOpenEvalTab(code, target);
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                {nextStepLabel(modalMastery.nextStep)}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
