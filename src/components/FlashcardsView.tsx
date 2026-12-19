import React, { useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Plus,
  Trash2,
  CheckCircle2,
  Clock,
  Sparkles,
  X,
} from 'lucide-react';
import { ALL_SUBJECTS, INITIAL_FLASHCARDS, UES } from '../data/quizzesAndCards';
import { CardStatus, Flashcard } from '../types/revision';

interface FlashcardsViewProps {
  selectedSubjectCode: string;
  onSelectSubject: (code: string) => void;
  cardStatuses: Record<string, CardStatus>;
  customCards: Flashcard[];
  onUpdateCardStatus: (cardId: string, status: CardStatus) => void;
  onAddCustomCard: (card: Flashcard) => void;
  onDeleteCustomCard: (cardId: string) => void;
}

export const FlashcardsView: React.FC<FlashcardsViewProps> = ({
  selectedSubjectCode,
  onSelectSubject,
  cardStatuses,
  customCards,
  onUpdateCardStatus,
  onAddCustomCard,
  onDeleteCustomCard,
}) => {
  const [filterMode, setFilterMode] = useState<'all' | CardStatus>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newFront, setNewFront] = useState('');
  const [newBack, setNewBack] = useState('');
  const [formError, setFormError] = useState('');

  const activeSubject = useMemo(
    () => ALL_SUBJECTS.find((s) => s.code === selectedSubjectCode) ?? ALL_SUBJECTS[0],
    [selectedSubjectCode]
  );

  const subjectCards = useMemo(
    () =>
      [...INITIAL_FLASHCARDS, ...customCards].filter(
        (c) => c.subjectCode === activeSubject.code
      ),
    [customCards, activeSubject.code]
  );

  const filteredCards = useMemo(() => {
    if (filterMode === 'all') return subjectCards;
    return subjectCards.filter((c) => (cardStatuses[c.id] ?? 'new') === filterMode);
  }, [subjectCards, cardStatuses, filterMode]);

  const counts = useMemo(() => {
    let known = 0;
    let review = 0;
    let fresh = 0;
    for (const c of subjectCards) {
      const st = cardStatuses[c.id] ?? 'new';
      if (st === 'known') known += 1;
      else if (st === 'review') review += 1;
      else fresh += 1;
    }
    return { known, review, new: fresh, total: subjectCards.length };
  }, [subjectCards, cardStatuses]);

  const safeIndex = Math.min(currentIndex, Math.max(0, filteredCards.length - 1));
  const currentCard = filteredCards[safeIndex];
  const currentStatus: CardStatus = currentCard ? cardStatuses[currentCard.id] ?? 'new' : 'new';

  const handleSubjectChange = (code: string) => {
    onSelectSubject(code);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleStatus = (status: CardStatus) => {
    if (!currentCard) return;
    onUpdateCardStatus(currentCard.id, status);
    setIsFlipped(false);
    if (safeIndex < filteredCards.length - 1) {
      setCurrentIndex(safeIndex + 1);
    }
  };

  const handleCreateCard = (e: React.FormEvent) => {
    e.preventDefault();
    const front = newFront.trim();
    const back = newBack.trim();
    if (!front || !back) {
      setFormError('Renseigne la question (recto) et la réponse (verso).');
      return;
    }
    onAddCustomCard({
      id: `custom-${Date.now()}`,
      subjectCode: activeSubject.code,
      ueId: activeSubject.ueId,
      front,
      back,
      isCustom: true,
    });
    setNewFront('');
    setNewBack('');
    setFormError('');
    setShowAddForm(false);
    setFilterMode('all');
  };

  return (
    <div className="space-y-6 animate-enter">
      {/* Header & Subject Selector */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Cartes de révision
            </p>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
              {activeSubject.code} — {activeSubject.shortTitle}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setShowAddForm((prev) => !prev)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition cursor-pointer self-start sm:self-center"
          >
            {showAddForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            {showAddForm ? 'Fermer' : 'Ajouter une carte'}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-sm tabular-nums">
          <span className="text-emerald-700 font-semibold">
            {counts.known} sue{counts.known > 1 ? 's' : ''}
          </span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span className="text-amber-700 font-semibold">
            {counts.review} à revoir
          </span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span className="text-slate-600">
            {counts.new} nouvelle{counts.new > 1 ? 's' : ''}
          </span>
        </div>

        <progress
          value={counts.known}
          max={Math.max(1, counts.total)}
          aria-label="Progression cartes de révision"
          className="w-full h-2 rounded-full overflow-hidden [&::-webkit-progress-bar]:bg-slate-100 [&::-webkit-progress-value]:bg-emerald-600 [&::-webkit-progress-value]:transition-all [&::-moz-progress-bar]:bg-emerald-600"
        />

        <div className="flex flex-wrap gap-2">
          {UES.map((ue) =>
            ue.subjectCodes.map((code) => {
              const subj = ALL_SUBJECTS.find((s) => s.code === code);
              if (!subj) return null;
              const isSelected = subj.code === activeSubject.code;
              return (
                <button
                  key={subj.code}
                  type="button"
                  onClick={() => handleSubjectChange(subj.code)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                    isSelected
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {subj.code}
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Add Card Form */}
      {showAddForm && (
        <form
          onSubmit={handleCreateCard}
          className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4 animate-pop"
        >
          <h2 className="text-base font-bold text-slate-900">
            Nouvelle carte pour {activeSubject.code}
          </h2>
          <div>
            <label htmlFor="fc-front" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
              Question (recto)
            </label>
            <textarea
              id="fc-front"
              rows={2}
              value={newFront}
              onChange={(e) => setNewFront(e.target.value)}
              placeholder="Ex : Quelle est la différence entre abstract class et interface en Java ?"
              className="w-full rounded-xl border border-slate-300 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label htmlFor="fc-back" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
              Réponse (verso)
            </label>
            <textarea
              id="fc-back"
              rows={3}
              value={newBack}
              onChange={(e) => setNewBack(e.target.value)}
              placeholder="Synthèse concise issue du cours..."
              className="w-full rounded-xl border border-slate-300 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          {formError && <p className="text-xs font-medium text-rose-700">{formError}</p>}
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Enregistrer la carte
          </button>
        </form>
      )}

      {/* Status filters */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: 'all', label: `Toutes (${counts.total})` },
            { id: 'new', label: `Nouvelles (${counts.new})` },
            { id: 'review', label: `À revoir (${counts.review})` },
            { id: 'known', label: `Sues (${counts.known})` },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setFilterMode(item.id);
              setCurrentIndex(0);
              setIsFlipped(false);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer tabular-nums ${
              filterMode === item.id
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Flip Card */}
      {currentCard ? (
        <div className="space-y-4">
          <div className="perspective-1200">
            <div
              role="button"
              tabIndex={0}
              onClick={() => setIsFlipped((prev) => !prev)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setIsFlipped((prev) => !prev);
                }
              }}
              aria-label="Retourner la carte"
              className={`relative min-h-[260px] w-full rounded-2xl transition-transform duration-500 preserve-3d cursor-pointer ${
                isFlipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* Front */}
              <div className="absolute inset-0 backface-hidden bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  <span>{currentCard.subjectCode} · Question</span>
                  <span className="tabular-nums">
                    {safeIndex + 1} / {filteredCards.length}
                  </span>
                </div>
                <p className="text-lg sm:text-xl font-bold text-slate-900 leading-snug text-center my-6">
                  {currentCard.front}
                </p>
                <div className="flex items-center justify-center gap-2 text-xs font-medium text-slate-500">
                  <RotateCw className="w-3.5 h-3.5" />
                  Cliquer pour afficher la réponse
                </div>
              </div>

              {/* Back */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 bg-slate-900 text-white border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xs flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  <span>{currentCard.subjectCode} · Réponse</span>
                  <span className="tabular-nums">
                    {safeIndex + 1} / {filteredCards.length}
                  </span>
                </div>
                <p className="text-base sm:text-lg leading-relaxed text-center my-6 whitespace-pre-line">
                  {currentCard.back}
                </p>
                <div className="flex items-center justify-center gap-2 text-xs text-slate-300">
                  <RotateCw className="w-3.5 h-3.5" />
                  Cliquer pour revoir la question
                </div>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setCurrentIndex(Math.max(0, safeIndex - 1));
                  setIsFlipped(false);
                }}
                disabled={safeIndex === 0}
                aria-label="Carte précédente"
                className="p-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setCurrentIndex(Math.min(filteredCards.length - 1, safeIndex + 1));
                  setIsFlipped(false);
                }}
                disabled={safeIndex >= filteredCards.length - 1}
                aria-label="Carte suivante"
                className="p-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleStatus('review')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border text-sm font-semibold transition cursor-pointer ${
                  currentStatus === 'review'
                    ? 'bg-amber-600 text-white border-amber-600'
                    : 'bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-100'
                }`}
              >
                <Clock className="w-4 h-4" />
                À revoir
              </button>
              <button
                type="button"
                onClick={() => handleStatus('known')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border text-sm font-semibold transition cursor-pointer ${
                  currentStatus === 'known'
                    ? 'bg-emerald-700 text-white border-emerald-700'
                    : 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                Je maîtrise
              </button>
              {currentCard.isCustom && (
                <button
                  type="button"
                  onClick={() => onDeleteCustomCard(currentCard.id)}
                  aria-label="Supprimer cette carte"
                  className="p-2 rounded-xl border border-rose-200 text-rose-700 hover:bg-rose-50 transition cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-2">
          <Sparkles className="w-6 h-6 text-slate-400 mx-auto" />
          <p className="text-sm font-semibold text-slate-700">
            Aucune carte dans ce filtre pour {activeSubject.code}.
          </p>
          <button
            type="button"
            onClick={() => setFilterMode('all')}
            className="text-sm font-semibold text-indigo-700 hover:underline cursor-pointer"
          >
            Afficher toutes les cartes
          </button>
        </div>
      )}
    </div>
  );
};
