import React, { useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  FolderArchive,
  RotateCcw,
  Search,
  Upload,
} from 'lucide-react';
import {
  ARCHIVE_DOCUMENTS,
  ALL_SUBJECTS,
  UES,
} from '../data/quizzesAndCards';
import type { ArchiveDocument, RevisionProgress } from '../types/revision';
import { exportProgressJSON, parseImportedProgress } from '../utils/storage';

interface ArchivesViewProps {
  progress: RevisionProgress;
  onImportProgress: (next: RevisionProgress) => void;
  onResetProgress: () => void;
}

export function ArchivesView({
  progress,
  onImportProgress,
  onResetProgress,
}: ArchivesViewProps) {
  const [query, setQuery] = useState('');
  const [selectedUe, setSelectedUe] = useState<string>('ALL');
  const [selectedSession, setSelectedSession] = useState<string>('ALL');
  const [statusMessage, setStatusMessage] = useState<{
    tone: 'success' | 'error';
    text: string;
  } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredDocs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARCHIVE_DOCUMENTS.filter((doc) => {
      if (selectedUe !== 'ALL' && doc.ueCode !== selectedUe) return false;
      if (selectedSession !== 'ALL' && doc.session !== selectedSession) return false;
      if (!q) return true;
      return (
        doc.title.toLowerCase().includes(q) ||
        (doc.subjectCode ?? '').toLowerCase().includes(q) ||
        doc.ueCode.toLowerCase().includes(q) ||
        doc.contents.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [query, selectedUe, selectedSession]);

  const groupedByUe = useMemo(() => {
    const map = new Map<string, ArchiveDocument[]>();
    for (const doc of filteredDocs) {
      const list = map.get(doc.ueCode) ?? [];
      list.push(doc);
      map.set(doc.ueCode, list);
    }
    return Array.from(map.entries());
  }, [filteredDocs]);

  const handleExport = () => {
    const json = exportProgressJSON(progress);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `revision-dut2-sauvegarde-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMessage({
      tone: 'success',
      text: 'Sauvegarde exportée avec vos réponses QCM, QRO et exercices de démarrage.',
    });
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const raw = await file.text();
      const parsed = parseImportedProgress(raw);
      if (!parsed) {
        setStatusMessage({
          tone: 'error',
          text: 'Fichier de sauvegarde invalide. Sélectionnez un fichier JSON exporté depuis cette application.',
        });
        return;
      }
      onImportProgress(parsed);
      setStatusMessage({
        tone: 'success',
        text: 'Progression importée avec succès (cours, QCM, QRO, exercices de démarrage et fiches).',
      });
    } catch {
      setStatusMessage({
        tone: 'error',
        text: 'Impossible de lire le fichier sélectionné.',
      });
    } finally {
      e.target.value = '';
    }
  };

  const subjectLabel = (code?: string) => {
    if (!code) return null;
    return ALL_SUBJECTS.find((s) => s.code === code)?.shortTitle ?? code;
  };

  return (
    <div className="space-y-6 animate-enter">
      {/* Header */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-indigo-700">
              <FolderArchive className="h-4 w-4" />
              Bibliothèque officielle ·{' '}
              {ARCHIVE_DOCUMENTS.filter((d) => Boolean(d.pdfUrl)).length} PDF disponibles
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Supports de cours & sauvegarde
            </h1>
            <p className="text-sm text-slate-600">
              Les documents PDF importés sont accessibles directement hors ligne et
              indexés par unité d’enseignement.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Download className="h-3.5 w-3.5" />
              Exporter JSON
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Upload className="h-3.5 w-3.5" />
              Importer JSON
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              className="hidden"
              onChange={handleImportFile}
            />
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Réinitialiser
              </button>
            ) : (
              <div className="flex items-center gap-1.5 rounded-lg border border-rose-300 bg-rose-50 px-2.5 py-1.5">
                <span className="text-xs font-medium text-rose-800">Confirmer ?</span>
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                    setStatusMessage({
                      tone: 'success',
                      text: 'Toute la progression locale a été réinitialisée.',
                    });
                  }}
                  className="rounded bg-rose-600 px-2 py-1 text-xs font-semibold text-white hover:bg-rose-700"
                >
                  Oui
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded bg-white px-2 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  Non
                </button>
              </div>
            )}
          </div>
        </div>

        {statusMessage && (
          <div
            className={`mt-4 flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm ${
              statusMessage.tone === 'success'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-rose-200 bg-rose-50 text-rose-900'
            }`}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{statusMessage.text}</span>
          </div>
        )}

        {/* Filters */}
        <div className="mt-5 grid gap-3 border-t border-slate-100 pt-5 md:grid-cols-[minmax(0,1fr)_auto_auto]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher un PDF, une matière ou un chapitre…"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:outline-none"
            />
          </div>

          <select
            value={selectedUe}
            onChange={(e) => setSelectedUe(e.target.value)}
            aria-label="Filtrer par UE"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 focus:border-indigo-400 focus:outline-none"
          >
            <option value="ALL">Toutes les UE</option>
            {UES.map((ue) => (
              <option key={ue.id} value={ue.code}>
                {ue.code} · {ue.shortTitle}
              </option>
            ))}
          </select>

          <select
            value={selectedSession}
            onChange={(e) => setSelectedSession(e.target.value)}
            aria-label="Filtrer par type"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 focus:border-indigo-400 focus:outline-none"
          >
            <option value="ALL">Tous les types</option>
            <option value="COURS">Cours</option>
            <option value="TP">Cahier TP / Théorie</option>
          </select>
        </div>
      </section>

      {/* PDF List */}
      {groupedByUe.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
          Aucun document PDF ne correspond à votre recherche.
        </div>
      ) : (
        <div className="space-y-6">
          {groupedByUe.map(([ueCode, docs]) => {
            const ue = UES.find((u) => u.code === ueCode);
            return (
              <section key={ueCode} className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-bold uppercase tracking-wide text-slate-700">
                    {ueCode}
                    {ue ? ` · ${ue.title}` : ''}
                  </h2>
                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    {docs.length} PDF
                  </span>
                </div>

                <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                  {docs.map((doc) => (
                    <article
                      key={doc.id}
                      className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-indigo-300"
                    >
                      <div className="space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <div className="text-[11px] font-medium text-slate-500">
                            <span className="font-mono font-semibold text-slate-700">
                              {doc.subjectCode ?? doc.ueCode}
                            </span>
                            {' · '}
                            <span>{doc.session}</span>
                            {doc.pages > 0 && (
                              <>
                                {' · '}
                                <span>{doc.pages} p.</span>
                              </>
                            )}
                          </div>
                          <FileText className="h-4 w-4 shrink-0 text-indigo-500" />
                        </div>

                        <h3 className="text-sm font-bold leading-snug text-slate-900">
                          {doc.title}
                        </h3>

                        {doc.subjectCode && (
                          <p className="text-xs font-medium text-indigo-700">
                            {subjectLabel(doc.subjectCode)}
                          </p>
                        )}

                        {doc.contents.length > 0 && (
                          <ul className="space-y-1 pt-1 text-xs text-slate-600">
                            {doc.contents.slice(0, 3).map((item, idx) => (
                              <li key={idx} className="truncate">
                                • {item}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      <div className="mt-4 flex items-center justify-end border-t border-slate-100 pt-3">
                        {doc.pdfUrl ? (
                          <a
                            href={doc.pdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-600"
                          >
                            Ouvrir le PDF
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-800">
                            PDF source non importé
                          </span>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
