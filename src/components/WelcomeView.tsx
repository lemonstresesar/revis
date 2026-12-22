import React from 'react';
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  MessageSquareText,
  PenTool,
} from 'lucide-react';
import {
  ALL_SUBJECTS,
  ARCHIVE_DOCUMENTS,
  QRO_QUESTIONS,
  QUIZ_QUESTIONS,
  UES,
} from '../data/quizzesAndCards';
import { STARTER_EXERCISES } from '../data/starterExercises';
import { PWAInstallButton } from './PWAControls';

interface WelcomeViewProps {
  onStartSubject: (subjectCode: string) => void;
  onExploreHome: () => void;
}

export function WelcomeView({
  onStartSubject,
  onExploreHome,
}: WelcomeViewProps) {
  return (
    <div className="min-h-screen bg-slate-50 study-grid">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 space-y-10">
        {/* Hero */}
        <header className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-10 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs font-semibold uppercase tracking-wide text-indigo-700">
              DUT 2 Génie Informatique · IUT de Douala
            </div>
            <PWAInstallButton variant="subtle" showFallbackInfo={false} />
          </div>

          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Réviser et valider chaque leçon directement à partir des cours officiels
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
            Tout le contenu provient exclusivement des parties cours de vos{' '}
            <strong className="font-semibold text-slate-900">
              {ARCHIVE_DOCUMENTS.filter((d) => Boolean(d.pdfUrl)).length} supports PDF
            </strong>{' '}
            ({ALL_SUBJECTS.length} matières). Chaque leçon suit un parcours complet corrigé
            sur place avant d’être marquée comprise.
          </p>

          {/* 4-Step Mastery Workflow */}
          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <BookOpen className="h-5 w-5 text-indigo-600" />
              <h2 className="mt-2.5 text-sm font-bold text-slate-900">
                1. Cours magistral
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Uniquement les notions théoriques, formules et exemples Java/NoSQL du cours.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <ClipboardCheck className="h-5 w-5 text-sky-600" />
              <h2 className="mt-2.5 text-sm font-bold text-slate-900">
                2. QCM (min 10)
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {QUIZ_QUESTIONS.length} questions claires et expliquées (12 à 15 par matière).
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <MessageSquareText className="h-5 w-5 text-violet-600" />
              <h2 className="mt-2.5 text-sm font-bold text-slate-900">
                3. QRO (10 / leçon)
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {QRO_QUESTIONS.length} questions ouvertes avec correction par notions clés et corrigé type.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <PenTool className="h-5 w-5 text-emerald-600" />
              <h2 className="mt-2.5 text-sm font-bold text-slate-900">
                4. Démarrage (4 / leçon)
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {STARTER_EXERCISES.length} exercices complets faits sans aide, avec calculatrice et correction détaillée.
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onStartSubject('GI 321')}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
            >
              Commencer par GI 321 (POO Java)
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onExploreHome}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              Voir le tableau des {ALL_SUBJECTS.length} matières
            </button>
          </div>
        </header>

        {/* Choose a Subject Directly */}
        <section className="space-y-5">
          <div className="flex items-end justify-between">
            <h2 className="text-lg font-bold text-slate-900">
              Choisir une matière pour démarrer
            </h2>
            <span className="text-xs font-medium text-slate-500">
              {UES.length} UE · {ALL_SUBJECTS.length} matières
            </span>
          </div>

          <div className="space-y-4">
            {UES.map((ue) => {
              const ueSubjects = ALL_SUBJECTS.filter((s) => s.ueId === ue.id);
              return (
                <div key={ue.id} className="space-y-2.5">
                  <div className={`text-xs font-bold uppercase tracking-wide ${ue.textClass}`}>
                    {ue.code} · {ue.title}
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {ueSubjects.map((s) => (
                      <button
                        key={s.code}
                        type="button"
                        onClick={() => onStartSubject(s.code)}
                        className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-indigo-400 hover:bg-indigo-50/30"
                      >
                        <div>
                          <div className="flex items-center justify-between text-xs text-slate-500">
                            <span className="font-mono font-semibold text-slate-800">
                              {s.code}
                            </span>
                            <span>{s.credits} crédits</span>
                          </div>
                          <h3 className="mt-1.5 text-sm font-bold text-slate-900 group-hover:text-indigo-700">
                            {s.title}
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600 line-clamp-2">
                            {s.tagline}
                          </p>
                        </div>
                        <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-indigo-700">
                          Ouvrir la leçon
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
