import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  ClipboardCheck,
  FolderArchive,
  GraduationCap,
  Home,
  Layers,
  PenTool,
} from 'lucide-react';
import {
  ALL_SUBJECTS,
  ARCHIVE_DOCUMENTS,
  QUIZ_QUESTIONS,
} from './data/quizzesAndCards';
import type {
  CardStatus,
  EvalTab,
  Flashcard,
  NavView,
  QroAttemptRecord,
  RevisionProgress,
  StarterAttemptRecord,
} from './types/revision';
import {
  getDefaultProgress,
  hasRecordedActivity,
  loadProgress,
  saveProgress,
  todayISO,
  updateStreak,
} from './utils/storage';
import { WelcomeView } from './components/WelcomeView';
import { HomeView } from './components/HomeView';
import { CoursesView } from './components/CoursesView';
import { QuizView } from './components/QuizView';
import { StarterExerciseView } from './components/StarterExerciseView';
import { FlashcardsView } from './components/FlashcardsView';
import { ArchivesView } from './components/ArchivesView';
import { OfflineIndicator, PWAInstallButton } from './components/PWAControls';

const VALID_VIEWS: NavView[] = [
  'home',
  'starter',
  'courses',
  'quiz',
  'flashcards',
  'archives',
];

const VALID_EVAL_TABS: EvalTab[] = ['qcm', 'qro', 'starter'];

export default function App() {
  const [progress, setProgress] = useState<RevisionProgress>(() => loadProgress());
  const [view, setView] = useState<NavView>(() => {
    const params = new URLSearchParams(window.location.search);
    const paramView = params.get('view') as NavView | null;
    if (paramView && VALID_VIEWS.includes(paramView)) return paramView;
    return 'home';
  });
  const [evalTab, setEvalTab] = useState<EvalTab>(() => {
    const params = new URLSearchParams(window.location.search);
    const paramTab = params.get('tab') as EvalTab | null;
    if (paramTab && VALID_EVAL_TABS.includes(paramTab)) return paramTab;
    return 'qcm';
  });
  const [selectedSubjectCode, setSelectedSubjectCode] = useState<string>(() => {
    const params = new URLSearchParams(window.location.search);
    const paramSubject = params.get('subject');
    if (paramSubject && ALL_SUBJECTS.some((s) => s.code === paramSubject)) {
      return paramSubject;
    }
    const loaded = loadProgress();
    if (ALL_SUBJECTS.some((s) => s.code === loaded.lastSubjectCode)) {
      return loaded.lastSubjectCode;
    }
    return ALL_SUBJECTS[0].code;
  });

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const showWelcome =
    !progress.onboardingDone &&
    !hasRecordedActivity(progress) &&
    !new URLSearchParams(window.location.search).has('view');

  const handleSelectSubject = (code: string) => {
    setSelectedSubjectCode(code);
    setProgress((prev) => ({
      ...prev,
      lastSubjectCode: code,
    }));
  };

  const handleOpenCourse = (subjectCode: string) => {
    handleSelectSubject(subjectCode);
    setView('courses');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenEvalTab = (subjectCode: string, tab: EvalTab) => {
    handleSelectSubject(subjectCode);
    setEvalTab(tab);
    setView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenFlashcards = (subjectCode: string) => {
    handleSelectSubject(subjectCode);
    setView('flashcards');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartFromWelcome = (subjectCode: string) => {
    setProgress((prev) => ({
      ...prev,
      onboardingDone: true,
      lastSubjectCode: subjectCode,
    }));
    setSelectedSubjectCode(subjectCode);
    setView('courses');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExploreFromWelcome = () => {
    setProgress((prev) => ({ ...prev, onboardingDone: true }));
    setView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSection = (sectionId: string) => {
    setProgress((prev) => {
      const exists = prev.completedSections.includes(sectionId);
      const completedSections = exists
        ? prev.completedSections.filter((id) => id !== sectionId)
        : [...prev.completedSections, sectionId];
      const next = { ...prev, completedSections };
      return exists ? next : updateStreak(next);
    });
  };

  const handleAnswerQuiz = (questionId: string, optionIndex: number) => {
    setProgress((prev) =>
      updateStreak({
        ...prev,
        quizAnswers: {
          ...prev.quizAnswers,
          [questionId]: optionIndex,
        },
      })
    );
  };

  const handleResetSubjectQuiz = (subjectCode: string) => {
    const idsToRemove = new Set(
      QUIZ_QUESTIONS.filter((q) => q.subjectCode === subjectCode).map((q) => q.id)
    );
    setProgress((prev) => {
      const quizAnswers: Record<string, number> = {};
      for (const [id, ans] of Object.entries(prev.quizAnswers)) {
        if (!idsToRemove.has(id)) quizAnswers[id] = ans;
      }
      return { ...prev, quizAnswers };
    });
  };

  const handleSaveQroAttempt = (questionId: string, attempt: QroAttemptRecord) => {
    setProgress((prev) =>
      updateStreak({
        ...prev,
        qroAttempts: {
          ...prev.qroAttempts,
          [questionId]: attempt,
        },
      })
    );
  };

  const handleResetSubjectQro = (subjectCode: string) => {
    setProgress((prev) => {
      const qroAttempts: Record<string, QroAttemptRecord> = {};
      const prefix = `${subjectCode.toLowerCase().replace(/[^a-z0-9]/g, '')}-qro-`;
      for (const [id, att] of Object.entries(prev.qroAttempts)) {
        const lower = id.toLowerCase();
        if (
          !lower.startsWith(prefix) &&
          !lower.includes(subjectCode.toLowerCase().replace(/\s+/g, '-'))
        ) {
          qroAttempts[id] = att;
        }
      }
      return { ...prev, qroAttempts };
    });
  };

  const handleSaveStarterAttempt = (
    exerciseId: string,
    attempt: StarterAttemptRecord
  ) => {
    setProgress((prev) =>
      updateStreak({
        ...prev,
        starterAttempts: {
          ...prev.starterAttempts,
          [exerciseId]: attempt,
        },
      })
    );
  };

  const handleCompleteStarter = (
    subjectCode: string,
    score: number,
    total: number
  ) => {
    setProgress((prev) =>
      updateStreak({
        ...prev,
        starterScores: {
          ...prev.starterScores,
          [subjectCode]: {
            score,
            total,
            lastDate: todayISO(),
          },
        },
      })
    );
  };

  const handleUpdateCardStatus = (cardId: string, status: CardStatus) => {
    setProgress((prev) =>
      updateStreak({
        ...prev,
        cardStatuses: {
          ...prev.cardStatuses,
          [cardId]: status,
        },
      })
    );
  };

  const handleAddCustomCard = (card: Flashcard) => {
    setProgress((prev) =>
      updateStreak({
        ...prev,
        customCards: [card, ...prev.customCards],
      })
    );
  };

  const handleDeleteCustomCard = (cardId: string) => {
    setProgress((prev) => ({
      ...prev,
      customCards: prev.customCards.filter((c) => c.id !== cardId),
    }));
  };

  const handleImportProgress = (next: RevisionProgress) => {
    setProgress({ ...next, onboardingDone: true });
    if (ALL_SUBJECTS.some((s) => s.code === next.lastSubjectCode)) {
      setSelectedSubjectCode(next.lastSubjectCode);
    }
  };

  const handleResetProgress = () => {
    const fresh = { ...getDefaultProgress(), onboardingDone: true };
    setProgress(fresh);
    setSelectedSubjectCode(fresh.lastSubjectCode);
    setView('home');
  };

  if (showWelcome) {
    return (
      <>
        <WelcomeView
          onStartSubject={handleStartFromWelcome}
          onExploreHome={handleExploreFromWelcome}
        />
        <OfflineIndicator />
      </>
    );
  }

  const navItems: {
    id: NavView;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'home', label: 'Accueil', icon: Home },
    { id: 'courses', label: 'Cours', icon: BookOpen },
    { id: 'quiz', label: 'Évaluations', icon: ClipboardCheck },
    { id: 'starter', label: 'Démarrage', icon: PenTool },
    { id: 'flashcards', label: 'Fiches', icon: Layers },
    { id: 'archives', label: 'PDF', icon: FolderArchive },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Desktop Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={() => setView('home')}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-bold leading-none text-slate-900">
                Révision GI
              </div>
              <div className="mt-1 text-[11px] font-medium leading-none text-slate-500">
                DUT 2 · IUT de Douala
              </div>
            </div>
          </button>

          <nav
            className="hidden items-center gap-1 md:flex"
            aria-label="Navigation principale"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = view === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setView(item.id)}
                  className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-indigo-50 text-indigo-700'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <PWAInstallButton variant="subtle" showFallbackInfo={false} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 pb-24 sm:px-6 md:pb-10">
        {view === 'home' && (
          <HomeView
            progress={progress}
            onOpenCourse={handleOpenCourse}
            onOpenEvalTab={handleOpenEvalTab}
            onOpenFlashcards={handleOpenFlashcards}
            onOpenArchives={() => setView('archives')}
          />
        )}

        {view === 'courses' && (
          <CoursesView
            selectedSubjectCode={selectedSubjectCode}
            onSelectSubject={handleSelectSubject}
            completedSections={progress.completedSections}
            onToggleSection={handleToggleSection}
            quizAnswers={progress.quizAnswers}
            qroAttempts={progress.qroAttempts}
            starterAttempts={progress.starterAttempts}
            progress={progress}
            onOpenEvalTab={handleOpenEvalTab}
          />
        )}

        {view === 'quiz' && (
          <QuizView
            selectedSubjectCode={selectedSubjectCode}
            onSelectSubject={handleSelectSubject}
            initialTab={evalTab}
            onChangeTab={setEvalTab}
            quizAnswers={progress.quizAnswers}
            onAnswerQuiz={handleAnswerQuiz}
            onResetSubjectQuiz={handleResetSubjectQuiz}
            qroAttempts={progress.qroAttempts}
            onSaveQroAttempt={handleSaveQroAttempt}
            onResetSubjectQro={handleResetSubjectQro}
            starterAttempts={progress.starterAttempts}
            onSaveStarterAttempt={handleSaveStarterAttempt}
            onCompleteStarter={handleCompleteStarter}
            onGoToCourse={handleOpenCourse}
          />
        )}

        {view === 'starter' && (
          <StarterExerciseView
            selectedSubjectCode={selectedSubjectCode}
            onSelectSubject={handleSelectSubject}
            starterAttempts={progress.starterAttempts}
            onSaveStarterAttempt={handleSaveStarterAttempt}
            onCompleteStarter={handleCompleteStarter}
            onGoToCourses={handleOpenCourse}
            onGoToQuiz={(code) => handleOpenEvalTab(code, 'qcm')}
            onGoToQro={(code) => handleOpenEvalTab(code, 'qro')}
          />
        )}

        {view === 'flashcards' && (
          <FlashcardsView
            selectedSubjectCode={selectedSubjectCode}
            onSelectSubject={handleSelectSubject}
            cardStatuses={progress.cardStatuses}
            customCards={progress.customCards}
            onUpdateCardStatus={handleUpdateCardStatus}
            onAddCustomCard={handleAddCustomCard}
            onDeleteCustomCard={handleDeleteCustomCard}
          />
        )}

        {view === 'archives' && (
          <ArchivesView
            progress={progress}
            onImportProgress={handleImportProgress}
            onResetProgress={handleResetProgress}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="hidden border-t border-slate-200 bg-white md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 text-xs text-slate-500">
          <span>
            DUT 2 Génie Informatique — IUT de Douala · {ARCHIVE_DOCUMENTS.length} supports PDF
          </span>
          <span>
            Cours uniquement · QCM, QRO et exercices de démarrage corrigés hors ligne
          </span>
        </div>
      </footer>

      {/* Mobile Bottom Navigation */}
      <nav
        className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-sm pb-safe md:hidden"
        aria-label="Navigation mobile"
      >
        <div className="grid grid-cols-6">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setView(item.id)}
                className={`flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-medium transition-colors ${
                  active ? 'text-indigo-700' : 'text-slate-500'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <OfflineIndicator />
    </div>
  );
}
