import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ClipboardCheck,
  FlaskConical,
  Lightbulb,
  MessageSquareText,
  PenTool,
  AlertTriangle,
  Info,
  Target,
} from 'lucide-react';
import {
  ALL_SUBJECTS,
  QRO_QUESTIONS,
  QUIZ_QUESTIONS,
  UES,
} from '../data/quizzesAndCards';
import { STARTER_EXERCISES } from '../data/starterExercises';
import type {
  EvalTab,
  QroAttemptRecord,
  RevisionProgress,
  StarterAttemptRecord,
  StudyBlock,
  StudySection,
} from '../types/revision';
import { computeLessonMastery } from '../utils/lessonProgress';
import { ExamDiagram } from './ExamDiagrams';
import { InteractiveLab } from './InteractiveLabs';

interface CoursesViewProps {
  selectedSubjectCode: string;
  onSelectSubject: (code: string) => void;
  completedSections: string[];
  onToggleSection: (sectionId: string) => void;
  quizAnswers: Record<string, number>;
  qroAttempts: Record<string, QroAttemptRecord>;
  starterAttempts: Record<string, StarterAttemptRecord>;
  progress: RevisionProgress;
  onOpenEvalTab: (subjectCode: string, tab: EvalTab) => void;
}

function BlockRenderer({ block }: { block: StudyBlock }) {
  switch (block.kind) {
    case 'text':
      return (
        <div className="space-y-1.5">
          {block.title && (
            <h4 className="text-sm font-semibold text-slate-900">{block.title}</h4>
          )}
          {block.body && (
            <p className="text-[15px] leading-relaxed text-slate-700 whitespace-pre-line">
              {block.body}
            </p>
          )}
        </div>
      );

    case 'list':
      return (
        <div className="space-y-2">
          {block.title && (
            <h4 className="text-sm font-semibold text-slate-900">{block.title}</h4>
          )}
          {block.body && (
            <p className="text-[15px] leading-relaxed text-slate-700">{block.body}</p>
          )}
          {block.items && block.items.length > 0 && (
            <ul className="space-y-1.5 pl-5 list-disc marker:text-indigo-500 text-[15px] leading-relaxed text-slate-700">
              {block.items.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          )}
        </div>
      );

    case 'formula':
      return (
        <div className="rounded-xl border border-indigo-200/80 bg-indigo-50/70 px-4 py-3.5">
          {block.title && (
            <div className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-indigo-800">
              {block.title}
            </div>
          )}
          <div className="overflow-x-auto font-mono text-sm font-medium text-indigo-950 whitespace-pre-wrap">
            {block.formula ?? block.body}
          </div>
          {block.body && block.formula && (
            <p className="mt-2 text-xs leading-relaxed text-indigo-900/80">{block.body}</p>
          )}
        </div>
      );

    case 'code':
      return (
        <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
          {block.title && (
            <div className="border-b border-slate-800 bg-slate-900/90 px-4 py-2 text-xs font-medium text-slate-300">
              {block.title}
            </div>
          )}
          <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-slate-100">
            <code>{block.code ?? block.body}</code>
          </pre>
        </div>
      );

    case 'table':
      if (!block.table) return null;
      return (
        <div className="space-y-2">
          {block.title && (
            <h4 className="text-sm font-semibold text-slate-900">{block.title}</h4>
          )}
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full min-w-[460px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  {block.table.headers.map((header, i) => (
                    <th
                      key={i}
                      className="px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-slate-600"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {block.table.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-slate-50/70">
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className="px-4 py-2.5 align-top text-slate-700 leading-relaxed"
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );

    case 'callout': {
      const tone = block.callout?.tone ?? 'info';
      const styles =
        tone === 'warning'
          ? 'border-amber-200 bg-amber-50/80 text-amber-950'
          : tone === 'tip'
            ? 'border-emerald-200 bg-emerald-50/80 text-emerald-950'
            : 'border-sky-200 bg-sky-50/80 text-sky-950';
      const Icon =
        tone === 'warning' ? AlertTriangle : tone === 'tip' ? Lightbulb : Info;
      const iconColor =
        tone === 'warning'
          ? 'text-amber-700'
          : tone === 'tip'
            ? 'text-emerald-700'
            : 'text-sky-700';

      return (
        <div className={`flex gap-3 rounded-xl border px-4 py-3.5 ${styles}`}>
          <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${iconColor}`} />
          <div className="min-w-0 space-y-1">
            {block.title && <p className="text-sm font-semibold">{block.title}</p>}
            <p className="text-sm leading-relaxed whitespace-pre-line">
              {block.callout?.text ?? block.body}
            </p>
          </div>
        </div>
      );
    }

    case 'diagram':
      if (!block.diagramId) return null;
      return (
        <div className="space-y-2 rounded-xl border border-slate-200 bg-white p-4">
          {block.title && (
            <h4 className="text-sm font-semibold text-slate-900">{block.title}</h4>
          )}
          <ExamDiagram diagramId={block.diagramId} />
          {block.body && (
            <p className="text-xs leading-relaxed text-slate-600">{block.body}</p>
          )}
        </div>
      );

    default:
      return null;
  }
}

export function CoursesView({
  selectedSubjectCode,
  onSelectSubject,
  completedSections,
  onToggleSection,
  progress,
  onOpenEvalTab,
}: CoursesViewProps) {
  const [contentMode, setContentMode] = useState<'cours' | 'lab'>('cours');
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);

  const subject = useMemo(
    () =>
      ALL_SUBJECTS.find((s) => s.code === selectedSubjectCode) ?? ALL_SUBJECTS[0],
    [selectedSubjectCode]
  );

  const ue = useMemo(
    () => UES.find((u) => u.id === subject.ueId) ?? UES[0],
    [subject.ueId]
  );

  const courseSections: StudySection[] = useMemo(
    () => subject.sections.filter((sec) => sec.kind === 'cours'),
    [subject]
  );

  const mastery = useMemo(
    () =>
      computeLessonMastery(
        subject,
        QUIZ_QUESTIONS,
        QRO_QUESTIONS,
        STARTER_EXERCISES,
        progress
      ),
    [subject, progress]
  );

  const activeSection = useMemo(() => {
    if (activeSectionId) {
      const found = courseSections.find((s) => s.id === activeSectionId);
      if (found) return found;
    }
    return courseSections[0] ?? null;
  }, [activeSectionId, courseSections]);

  const activeIndex = activeSection
    ? courseSections.findIndex((s) => s.id === activeSection.id)
    : 0;
  const isSectionRead = activeSection
    ? completedSections.includes(activeSection.id)
    : false;

  const handleSelectSubjectCode = (code: string) => {
    onSelectSubject(code);
    setActiveSectionId(null);
    setContentMode('cours');
  };

  const handleNextStep = () => {
    if (mastery.nextStep === 'courses') {
      const firstUnread = courseSections.find(
        (sec) => !completedSections.includes(sec.id)
      );
      if (firstUnread) {
        setContentMode('cours');
        setActiveSectionId(firstUnread.id);
      }
      return;
    }
    if (mastery.nextStep === 'qcm') {
      onOpenEvalTab(subject.code, 'qcm');
      return;
    }
    if (mastery.nextStep === 'qro') {
      onOpenEvalTab(subject.code, 'qro');
      return;
    }
    if (mastery.nextStep === 'starter') {
      onOpenEvalTab(subject.code, 'starter');
      return;
    }
    onOpenEvalTab(subject.code, 'qcm');
  };

  const gateItems = [
    {
      label: 'Cours lu',
      value: `${mastery.sectionsRead}/${mastery.totalSections}`,
      done: mastery.isCourseDone,
      icon: BookOpen,
      onClick: () => setContentMode('cours'),
    },
    {
      label: 'QCM (min 10)',
      value: `${mastery.qcmAnswered}/${mastery.totalQcm}`,
      done: mastery.isQcmDone,
      icon: ClipboardCheck,
      onClick: () => onOpenEvalTab(subject.code, 'qcm'),
    },
    {
      label: 'QRO (10)',
      value: `${mastery.qroCompleted}/${mastery.qroTotal}`,
      done: mastery.isQroDone,
      icon: MessageSquareText,
      onClick: () => onOpenEvalTab(subject.code, 'qro'),
    },
    {
      label: `Démarrage (${mastery.startersTotal})`,
      value: `${mastery.startersCompleted}/${mastery.startersTotal}`,
      done: mastery.isStarterDone,
      icon: PenTool,
      onClick: () => onOpenEvalTab(subject.code, 'starter'),
    },
  ];

  const completedGatesCount = gateItems.filter((g) => g.done).length;

  return (
    <div className="space-y-6 animate-enter">
      {/* Subject Selector Strip */}
      <div className="overflow-x-auto no-scrollbar pb-1">
        <div className="flex min-w-max items-center gap-2">
          {ALL_SUBJECTS.map((subj) => {
            const active = subj.code === subject.code;
            const subjMastery = computeLessonMastery(
              subj,
              QUIZ_QUESTIONS,
              QRO_QUESTIONS,
              STARTER_EXERCISES,
              progress
            );
            return (
              <button
                key={subj.code}
                type="button"
                onClick={() => handleSelectSubjectCode(subj.code)}
                className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${
                  active
                    ? 'border-indigo-600 bg-indigo-600 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <span className="font-mono font-semibold">{subj.code}</span>
                <span className={active ? 'text-indigo-100' : 'text-slate-500'}>
                  {subj.shortTitle}
                </span>
                {subjMastery.isMastered && (
                  <CheckCircle2
                    className={`h-3.5 w-3.5 shrink-0 ${
                      active ? 'text-emerald-200' : 'text-emerald-600'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Subject Header & Mastery Checklist */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-2 max-w-3xl">
            <div className="text-xs font-medium text-slate-500">
              <span className={`font-semibold ${ue.textClass}`}>{ue.code}</span>
              {' · '}
              <span className="font-mono font-semibold text-slate-700">
                {subject.code}
              </span>
              {' · '}
              <span>{subject.credits} crédits</span>
              {' · '}
              <span>{courseSections.length} chapitres de cours</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              {subject.title}
            </h1>
            <p className="text-sm leading-relaxed text-slate-600">{subject.tagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {subject.hasLab && (
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1">
                <button
                  type="button"
                  onClick={() => setContentMode('cours')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    contentMode === 'cours'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Cours
                </button>
                <button
                  type="button"
                  onClick={() => setContentMode('lab')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    contentMode === 'lab'
                      ? 'bg-white text-indigo-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <FlaskConical className="h-3.5 w-3.5" />
                  Simulateur
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={handleNextStep}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                mastery.isMastered
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700'
              }`}
            >
              {mastery.isMastered ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  Revoir les QCM
                </>
              ) : (
                <>
                  {mastery.nextStep === 'courses' && 'Lire le cours'}
                  {mastery.nextStep === 'qcm' && 'Passer aux QCM'}
                  {mastery.nextStep === 'qro' && 'Passer aux QRO'}
                  {mastery.nextStep === 'starter' && 'Exercices de démarrage'}
                  {mastery.nextStep === 'done' && 'Consolider le score'}
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Mastery Status Bar */}
        <div className="mt-5 border-t border-slate-100 pt-5 space-y-3">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              {mastery.isMastered ? (
                <span className="inline-flex items-center gap-1.5 text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" />
                  Leçon comprise & terminée
                </span>
              ) : mastery.isComplete ? (
                <span className="inline-flex items-center gap-1.5 text-amber-700">
                  <AlertTriangle className="h-4 w-4" />
                  Parcours complété — à consolider (QCM/QRO ≥ 60 %, démarrage ≥ 70 %)
                </span>
              ) : (
                <span>
                  Progression de la leçon · {completedGatesCount}/4 étapes validées
                </span>
              )}
            </div>
            <div className="text-xs text-slate-500 tabular-nums">
              {mastery.qcmAnswered > 0 && (
                <span>
                  QCM {mastery.qcmCorrect}/{mastery.qcmAnswered}
                </span>
              )}
              {mastery.qroCompleted > 0 && (
                <span>
                  {mastery.qcmAnswered > 0 ? ' · ' : ''}
                  QRO moy. {mastery.qroAverageScore}/100
                </span>
              )}
              {mastery.startersCompleted > 0 && (
                <span>
                  {' · '}
                  Démarrage {mastery.startersPassed}/{mastery.startersTotal} réussis
                </span>
              )}
            </div>
          </div>

          <progress
            className="h-2 w-full overflow-hidden rounded-full [&::-webkit-progress-bar]:rounded-full [&::-webkit-progress-bar]:bg-slate-100 [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-indigo-600 [&::-moz-progress-bar]:rounded-full [&::-moz-progress-bar]:bg-indigo-600"
            value={completedGatesCount}
            max={4}
            aria-label="Étapes de maîtrise de la leçon"
          />

          <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {gateItems.map((gate) => {
              const Icon = gate.icon;
              return (
                <button
                  key={gate.label}
                  type="button"
                  onClick={gate.onClick}
                  className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                    gate.done
                      ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900 hover:bg-emerald-50'
                      : 'border-slate-200 bg-slate-50/60 text-slate-700 hover:border-indigo-200 hover:bg-indigo-50/40'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        gate.done ? 'text-emerald-600' : 'text-slate-400'
                      }`}
                    />
                    <span className="truncate text-xs font-medium">{gate.label}</span>
                  </div>
                  <span
                    className={`ml-2 font-mono text-xs font-semibold tabular-nums ${
                      gate.done ? 'text-emerald-700' : 'text-slate-600'
                    }`}
                  >
                    {gate.value}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content Area: Lab or Course Reader */}
      {contentMode === 'lab' && subject.hasLab ? (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Simulateur interactif · {subject.code}
              </h2>
              <p className="text-sm text-slate-600">
                Manipulez directement les notions clés du cours pour vérifier vos intuitions.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setContentMode('cours')}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Retour au cours
            </button>
          </div>
          <InteractiveLab labType={subject.hasLab} />
        </section>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[290px_minmax(0,1fr)]">
          {/* Course Chapter Outline */}
          <aside className="space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Plan du cours uniquement
                </h2>
                <span className="font-mono text-xs text-slate-500 tabular-nums">
                  {mastery.sectionsRead}/{mastery.totalSections}
                </span>
              </div>
              <nav className="space-y-1.5" aria-label="Chapitres du cours">
                {courseSections.map((sec, idx) => {
                  const selected = activeSection?.id === sec.id;
                  const read = completedSections.includes(sec.id);
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => setActiveSectionId(sec.id)}
                      className={`flex w-full items-start gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-colors ${
                        selected
                          ? 'border-indigo-200 bg-indigo-50/70 text-indigo-950'
                          : 'border-transparent hover:border-slate-200 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold tabular-nums ${
                          read
                            ? 'border-emerald-500 bg-emerald-500 text-white'
                            : selected
                              ? 'border-indigo-500 text-indigo-700'
                              : 'border-slate-300 text-slate-500'
                        }`}
                      >
                        {read ? <Check className="h-3 w-3" /> : idx + 1}
                      </span>
                      <span className="min-w-0 text-xs font-medium leading-snug">
                        {sec.title}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {subject.objectives.length > 0 && (
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <Target className="h-3.5 w-3.5 text-indigo-600" />
                  Objectifs de maîtrise
                </div>
                <ul className="space-y-2 text-xs leading-relaxed text-slate-600">
                  {subject.objectives.map((obj, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>

          {/* Active Course Section Reader */}
          <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
            {activeSection ? (
              <div className="space-y-6">
                <header className="border-b border-slate-100 pb-5 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wide text-indigo-700">
                      Chapitre {activeIndex + 1} sur {courseSections.length} · Cours magistral
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleSection(activeSection.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        isSectionRead
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:text-indigo-700'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" />
                      {isSectionRead ? 'Chapitre lu' : 'Marquer comme lu'}
                    </button>
                  </div>
                  <h2 className="text-xl font-bold tracking-tight text-slate-900">
                    {activeSection.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {activeSection.summary}
                  </p>
                </header>

                <div className="space-y-5">
                  {activeSection.blocks.map((block, idx) => (
                    <BlockRenderer key={idx} block={block} />
                  ))}
                </div>

                {/* Chapter Footer Navigation */}
                <footer className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-2">
                    {activeIndex > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          setActiveSectionId(courseSections[activeIndex - 1].id)
                        }
                        className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                      >
                        Précédent
                      </button>
                    )}
                    {!isSectionRead && (
                      <button
                        type="button"
                        onClick={() => {
                          onToggleSection(activeSection.id);
                          if (activeIndex < courseSections.length - 1) {
                            setActiveSectionId(courseSections[activeIndex + 1].id);
                          }
                        }}
                        className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
                      >
                        <Check className="h-4 w-4" />
                        {activeIndex < courseSections.length - 1
                          ? 'Marquer lu et suivant'
                          : 'Marquer ce dernier chapitre lu'}
                      </button>
                    )}
                  </div>

                  {activeIndex < courseSections.length - 1 ? (
                    <button
                      type="button"
                      onClick={() =>
                        setActiveSectionId(courseSections[activeIndex + 1].id)
                      }
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100"
                    >
                      Chapitre suivant
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onOpenEvalTab(subject.code, 'qcm')}
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
                    >
                      Évaluer : QCM (min 10)
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  )}
                </footer>
              </div>
            ) : (
              <p className="text-sm text-slate-500">
                Aucun chapitre de cours disponible pour cette matière.
              </p>
            )}
          </article>
        </div>
      )}
    </div>
  );
}
