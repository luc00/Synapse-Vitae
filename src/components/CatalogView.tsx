import React, { useState } from 'react';
import { Supplement } from '../types/supplement';
import {
  Search,
  Clock,
  ShieldCheck,
  ShieldAlert,
  Plus,
  Check,
  ArrowUpRight
} from 'lucide-react';

interface CatalogViewProps {
  supplements: Supplement[];
  selectedStackIds: string[];
  onToggleStack: (id: string) => void;
  onOpenDetail: (supplement: Supplement) => void;
  onAddToReminder: (supplement: Supplement) => void;
}

export const CatalogView: React.FC<CatalogViewProps> = ({
  supplements,
  selectedStackIds,
  onToggleStack,
  onOpenDetail,
  onAddToReminder
}) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('tutti');
  const [selectedGoal, setSelectedGoal] = useState<string>('tutti');
  const [selectedLiverFilter, setSelectedLiverFilter] = useState<string>('tutti');
  const [visibleCount, setVisibleCount] = useState(24);

  const categories = [
    { id: 'tutti', label: 'Tutti' },
    { id: 'vitamine', label: 'Vitamine' },
    { id: 'minerali', label: 'Minerali' },
    { id: 'acidi_grassi', label: 'Omega-3' },
    { id: 'nootropi', label: 'Nootropi' },
    { id: 'aminoacidi', label: 'Aminoacidi' },
    { id: 'erbe_adattogeni', label: 'Erbe' },
    { id: 'digestione', label: 'Intestino' },
    { id: 'longevita', label: 'Longevità' },
    { id: 'articolazioni', label: 'Articolazioni' }
  ];

  const goals = [
    { id: 'tutti', label: 'Tutti gli obiettivi' },
    { id: 'sonno', label: 'Sonno' },
    { id: 'energia', label: 'Energia' },
    { id: 'fegato_detox', label: 'Fegato' },
    { id: 'focus_memoria', label: 'Focus' },
    { id: 'massa_recupero', label: 'Sport' },
    { id: 'immunita', label: 'Immunità' },
    { id: 'articolazioni', label: 'Articolazioni' },
    { id: 'longevita', label: 'Longevità' }
  ];

  const filtered = supplements.filter(sup => {
    if (search.trim()) {
      const q = search.toLowerCase();
      const match =
        sup.name.toLowerCase().includes(q) ||
        sup.scientificName.toLowerCase().includes(q) ||
        sup.shortTagline.toLowerCase().includes(q) ||
        sup.description.toLowerCase().includes(q) ||
        sup.primaryBenefits.some(b => b.toLowerCase().includes(q));
      if (!match) return false;
    }
    if (selectedCategory !== 'tutti' && sup.category !== selectedCategory) return false;
    if (selectedGoal !== 'tutti' && !sup.targetGoals.includes(selectedGoal)) return false;
    if (selectedLiverFilter === 'protettivo' && !sup.liverSafety.hepatoprotective) return false;
    if (selectedLiverFilter === 'cicli' && sup.liverSafety.riskLevel !== 'alto_richiede_cicli') return false;
    return true;
  });

  const handleSearchChange = (val: string) => {
    setSearch(val);
    setVisibleCount(24);
  };

  const handleCategoryChange = (catId: string) => {
    setSelectedCategory(catId);
    setVisibleCount(24);
  };

  const handleGoalChange = (goalId: string) => {
    setSelectedGoal(goalId);
    setVisibleCount(24);
  };

  const handleLiverChange = (liverId: string) => {
    setSelectedLiverFilter(liverId);
    setVisibleCount(24);
  };

  const visibleSupplements = search.trim() ? filtered : filtered.slice(0, visibleCount);

  return (
    <div className="space-y-7">
      {/* Open, unboxed Search & Filter Bar */}
      <div className="space-y-4 pb-5 border-b border-sky-200/60 dark:border-sky-900/50">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Cerca integratore, principio attivo o beneficio..."
            aria-label="Cerca integratore"
            className="w-full pl-10 pr-16 py-2.5 text-sm rounded-xl border border-sky-200/80 dark:border-sky-900 bg-white dark:bg-[#0b1728] text-[#0a0f18] dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/50 transition-shadow"
          />
          {search && (
            <button
              onClick={() => handleSearchChange('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-500 hover:text-[#0a0f18] dark:hover:text-white"
            >
              Azzera
            </button>
          )}
        </div>

        {/* Clean underline category filter tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`text-xs pb-1 border-b-[1.5px] whitespace-nowrap transition-colors ${
                  selectedCategory === cat.id
                    ? 'border-sky-600 text-[#0a0f18] dark:text-white dark:border-sky-400 font-semibold'
                    : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-[#0a0f18] dark:hover:text-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <select
              value={selectedGoal}
              onChange={(e) => handleGoalChange(e.target.value)}
              aria-label="Filtra per obiettivo"
              className="px-2.5 py-1.5 rounded-lg border border-sky-200/80 dark:border-sky-900 bg-white dark:bg-[#0b1728] text-[#0a0f18] dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-sky-500"
            >
              {goals.map(g => (
                <option key={g.id} value={g.id}>{g.label}</option>
              ))}
            </select>

            <select
              value={selectedLiverFilter}
              onChange={(e) => handleLiverChange(e.target.value)}
              aria-label="Filtra per profilo fegato"
              className="px-2.5 py-1.5 rounded-lg border border-sky-200/80 dark:border-sky-900 bg-white dark:bg-[#0b1728] text-[#0a0f18] dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-sky-500"
            >
              <option value="tutti">Fegato: Tutti</option>
              <option value="protettivo">Epatoprotettivi</option>
              <option value="cicli">Richiede ciclo</option>
            </select>

            <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap">
              {visibleSupplements.length}/{filtered.length}
            </span>
          </div>
        </div>
      </div>

      {/* Essential Cards Grid */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center space-y-3">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Nessun integratore corrisponde ai filtri selezionati.
          </p>
          <button
            onClick={() => {
              setSearch('');
              setSelectedCategory('tutti');
              setSelectedGoal('tutti');
              setSelectedLiverFilter('tutti');
              setVisibleCount(24);
            }}
            className="text-xs font-semibold text-sky-700 dark:text-sky-400 hover:underline"
          >
            Ripristina filtri
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleSupplements.map(supplement => {
              const isSelectedInStack = selectedStackIds.includes(supplement.id);

              return (
                <article
                  key={supplement.id}
                  className="rounded-xl border border-sky-200/70 dark:border-sky-900/60 bg-white dark:bg-[#0b1728] p-5 hover:border-sky-400/80 dark:hover:border-sky-700 transition-colors flex flex-col justify-between group"
                >
                  <div>
                    {/* Quiet unboxed kicker */}
                    <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400 mb-2">
                      <span className="truncate font-medium text-sky-700 dark:text-sky-400">
                        {supplement.categoryLabel}
                      </span>
                      {supplement.liverSafety.hepatoprotective ? (
                        <span className="text-green-700 dark:text-green-400 font-medium flex items-center gap-1 shrink-0 whitespace-nowrap">
                          <ShieldCheck className="w-3 h-3" />
                          Protettivo
                        </span>
                      ) : supplement.liverSafety.riskLevel === 'alto_richiede_cicli' ? (
                        <span className="text-rose-700 dark:text-rose-400 font-medium flex items-center gap-1 shrink-0 whitespace-nowrap">
                          <ShieldAlert className="w-3 h-3" />
                          Ciclo
                        </span>
                      ) : null}
                    </div>

                    {/* Title & 1-line tagline */}
                    <h3 className="text-base font-bold text-[#0a0f18] dark:text-white leading-snug">
                      <button
                        type="button"
                        onClick={() => onOpenDetail(supplement)}
                        className="text-left hover:text-sky-700 dark:hover:text-sky-300 transition-colors"
                      >
                        {supplement.name}
                      </button>
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                      {supplement.shortTagline}
                    </p>

                    {/* Essential quick facts */}
                    <div className="mt-4 pt-3 border-t border-sky-100/80 dark:border-sky-900/50 space-y-1.5 text-xs">
                      <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300 min-w-0">
                        <Clock className="w-3 h-3 text-slate-400 shrink-0" />
                        <span className="font-medium text-slate-500 whitespace-nowrap shrink-0">Orario:</span>
                        <span className="truncate">{supplement.timing.instructions}</span>
                      </div>
                      {supplement.positiveSynergies.length > 0 && (
                        <div className="flex items-center gap-1.5 text-green-800 dark:text-green-400 min-w-0">
                          <span className="font-medium whitespace-nowrap shrink-0">Con:</span>
                          <span className="truncate">{supplement.positiveSynergies.map(s => s.targetSupplementName).join(', ')}</span>
                        </div>
                      )}
                      {supplement.incompatibilities.length > 0 && (
                        <div className="flex items-center gap-1.5 text-rose-800 dark:text-rose-400 min-w-0">
                          <span className="font-medium whitespace-nowrap shrink-0">Evita:</span>
                          <span className="truncate">{supplement.incompatibilities.map(i => i.targetSupplementName).join(', ')}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Minimal action row */}
                  <div className="mt-4 pt-3 border-t border-sky-100/80 dark:border-sky-900/50 flex items-center justify-between gap-2 text-xs">
                    <button
                      onClick={() => onOpenDetail(supplement)}
                      className="font-medium text-slate-600 dark:text-slate-300 hover:text-sky-700 dark:hover:text-sky-300 flex items-center gap-1 whitespace-nowrap"
                    >
                      <span>Scheda</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onAddToReminder(supplement)}
                        className="px-2.5 py-1 rounded-md text-slate-600 dark:text-slate-300 hover:bg-sky-50 dark:hover:bg-sky-950/70 transition-colors whitespace-nowrap"
                        title="Aggiungi al promemoria"
                      >
                        Promemoria
                      </button>
                      <button
                        onClick={() => onToggleStack(supplement.id)}
                        className={`px-2.5 py-1 rounded-md font-semibold transition-colors flex items-center gap-1 whitespace-nowrap ${
                          isSelectedInStack
                            ? 'bg-sky-700 text-white'
                            : 'bg-sky-50 dark:bg-sky-950 text-sky-800 dark:text-sky-300 hover:bg-sky-100 dark:hover:bg-sky-900'
                        }`}
                      >
                        {isSelectedInStack ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                        <span>{isSelectedInStack ? 'Stack' : 'Verifica'}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {!search.trim() && visibleCount < filtered.length && (
            <div className="flex items-center justify-center gap-4 pt-4">
              <button
                onClick={() => setVisibleCount(prev => prev + 24)}
                className="px-4 py-2 rounded-lg border border-sky-200 dark:border-sky-800 bg-white dark:bg-[#0b1728] text-xs font-semibold text-[#0a0f18] dark:text-slate-200 hover:border-sky-400 transition-colors"
              >
                Altri 24 ({filtered.length - visibleCount} rimanenti)
              </button>
              <button
                onClick={() => setVisibleCount(filtered.length)}
                className="text-xs font-semibold text-sky-700 dark:text-sky-400 hover:underline"
              >
                Mostra tutti
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};
