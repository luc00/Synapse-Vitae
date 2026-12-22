import React, { useState } from 'react';
import { SUPPLEMENTS_DATABASE } from '../data/supplements';
import { analyzeSupplementStack } from '../utils/checker';
import { Supplement } from '../types/supplement';
import {
  Sparkles,
  AlertTriangle,
  ShieldAlert,
  Clock,
  Plus,
  X,
  CheckCircle2,
  Calendar,
  Search
} from 'lucide-react';

interface StackCheckerProps {
  selectedIds: string[];
  setSelectedIds: React.Dispatch<React.SetStateAction<string[]>>;
  onOpenDetail: (supplement: Supplement) => void;
  onApplyToReminder: (supplements: Supplement[]) => void;
}

export const StackChecker: React.FC<StackCheckerProps> = ({
  selectedIds,
  setSelectedIds,
  onOpenDetail,
  onApplyToReminder
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const toggleSupplement = (id: string) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const analysis = analyzeSupplementStack(selectedIds);

  const filteredCatalog = SUPPLEMENTS_DATABASE.filter(s => {
    if (!searchQuery) return true;
    return (
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <div className="space-y-8">
      {/* Clean unboxed heading & quick presets */}
      <div className="pb-6 border-b border-sky-200/60 dark:border-sky-900/50 space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="font-brand text-3xl sm:text-4xl font-bold text-[#0a0f18] dark:text-white">
              Verificatore combinazioni
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Simula l’assunzione congiunta: sinergie, conflitti, orari e carico epatico.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
            <button
              onClick={() => setSelectedIds(['vitamina-d3', 'vitamina-k2', 'magnesio-bisglicinato'])}
              className="text-sky-700 dark:text-sky-400 hover:underline whitespace-nowrap"
            >
              D3 + K2 + Mg
            </button>
            <button
              onClick={() => setSelectedIds(['ferro-bisglicinato', 'calcio-citrato'])}
              className="text-rose-700 dark:text-rose-400 hover:underline whitespace-nowrap"
            >
              Ferro + Calcio
            </button>
            <button
              onClick={() => setSelectedIds(['berberina-hcl', 'egcg-te-verde'])}
              className="text-amber-700 dark:text-amber-400 hover:underline whitespace-nowrap"
            >
              Berberina + EGCG
            </button>
            <button
              onClick={() => setSelectedIds(['cardo-mariano-silimarina', 'nac-n-acetilcisteina', 'taurina'])}
              className="text-green-700 dark:text-green-400 hover:underline whitespace-nowrap"
            >
              Scudo Epatico
            </button>
            {selectedIds.length > 0 && (
              <button
                onClick={() => setSelectedIds([])}
                className="text-slate-500 hover:text-[#0a0f18] dark:hover:text-white underline whitespace-nowrap"
              >
                Azzera
              </button>
            )}
          </div>
        </div>

        {/* Selected stack chips */}
        {selectedIds.length === 0 ? (
          <p className="text-xs text-slate-500">
            Nessun integratore selezionato. Scegli un esempio rapido o aggiungine dal catalogo qui sotto.
          </p>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            {analysis.supplements.map(sup => (
              <span
                key={sup.id}
                className="inline-flex items-center gap-1.5 pl-3 pr-1.5 py-1 rounded-lg bg-white dark:bg-[#0b1728] border border-sky-200 dark:border-sky-800 text-xs font-medium text-[#0a0f18] dark:text-slate-100"
              >
                <button
                  type="button"
                  onClick={() => onOpenDetail(sup)}
                  className="hover:underline"
                >
                  {sup.name}
                </button>
                <button
                  onClick={() => toggleSupplement(sup.id)}
                  className="p-0.5 rounded hover:bg-sky-100 dark:hover:bg-sky-900 text-slate-500"
                  aria-label={`Rimuovi ${sup.name}`}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}
          </div>
        )}

        {/* Quick add selector */}
        <div className="space-y-3">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Aggiungi integratore allo stack..."
              aria-label="Cerca integratore da aggiungere"
              className="w-full pl-9 pr-4 py-2 text-xs rounded-lg border border-sky-200/80 dark:border-sky-900 bg-white dark:bg-[#0b1728] text-[#0a0f18] dark:text-white focus:outline-none focus:ring-1 focus:ring-sky-500"
            />
          </div>

          <div className="max-h-28 overflow-y-auto flex flex-wrap gap-1.5">
            {filteredCatalog.map(sup => {
              const isSelected = selectedIds.includes(sup.id);
              return (
                <button
                  key={sup.id}
                  onClick={() => toggleSupplement(sup.id)}
                  className={`px-2.5 py-1 text-xs rounded-md border transition-colors whitespace-nowrap ${
                    isSelected
                      ? 'bg-sky-700 text-white border-sky-700 font-medium'
                      : 'bg-white dark:bg-[#0b1728] border-sky-100 dark:border-sky-900 text-slate-600 dark:text-slate-300 hover:border-sky-400'
                  }`}
                >
                  {isSelected ? '✓ ' : '+ '}
                  {sup.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Analysis results */}
      {selectedIds.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-8">
            {/* Synergies */}
            <section className="space-y-3">
              <div className="flex items-center justify-between border-b border-sky-200/60 dark:border-sky-900/50 pb-2">
                <h3 className="text-sm font-bold text-[#0a0f18] dark:text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-green-600 dark:text-green-400" />
                  <span>Sinergie ({analysis.synergiesFound.length})</span>
                </h3>
              </div>

              {analysis.synergiesFound.length === 0 ? (
                <p className="text-xs text-slate-500">Nessuna sinergia diretta rilevata tra gli elementi selezionati.</p>
              ) : (
                <div className="divide-y divide-sky-100 dark:divide-sky-900/50">
                  {analysis.synergiesFound.map((item, idx) => (
                    <div key={idx} className="py-3.5 first:pt-1">
                      <div className="flex items-baseline justify-between gap-2 text-xs">
                        <span className="font-semibold text-green-900 dark:text-green-300">
                          {item.supA.name} + {item.supB.name}
                        </span>
                        <span className="font-mono text-[11px] text-green-700 dark:text-green-400">
                          {item.synergy.synergyType}
                        </span>
                      </div>
                      <p className="text-xs text-slate-700 dark:text-slate-300 mt-1">{item.synergy.description}</p>
                      <p className="text-[11px] text-slate-500 mt-0.5 italic">{item.synergy.mechanism}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Conflicts */}
            <section className="space-y-3">
              <div className="flex items-center justify-between border-b border-sky-200/60 dark:border-sky-900/50 pb-2">
                <h3 className="text-sm font-bold text-[#0a0f18] dark:text-white flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                  <span>Conflitti ({analysis.conflictsFound.length})</span>
                </h3>
              </div>

              {analysis.conflictsFound.length === 0 ? (
                <p className="text-xs text-green-800 dark:text-green-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Nessun conflitto di assorbimento rilevato.</span>
                </p>
              ) : (
                <div className="space-y-3">
                  {analysis.conflictsFound.map((item, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-rose-50/60 dark:bg-rose-950/25 border border-rose-200/80 dark:border-rose-900/50 text-xs space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-rose-900 dark:text-rose-300">
                          {item.supA.name} vs {item.supB.name}
                        </span>
                        <span className="font-mono text-[11px] uppercase font-semibold text-rose-700 dark:text-rose-300">
                          {item.conflict.severity}
                        </span>
                      </div>
                      <p className="text-slate-700 dark:text-slate-300">{item.conflict.reason}</p>
                      <p className="font-medium text-rose-900 dark:text-rose-200">{item.conflict.recommendation}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Chrono Schedule */}
            <section className="space-y-3">
              <div className="border-b border-sky-200/60 dark:border-sky-900/50 pb-2">
                <h3 className="text-sm font-bold text-[#0a0f18] dark:text-white flex items-center gap-2">
                  <Clock className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                  <span>Orari consigliati</span>
                </h3>
              </div>

              <div className="divide-y divide-sky-100 dark:divide-sky-900/50">
                {analysis.chronoSchedule.map((slot, idx) => (
                  <div key={idx} className="py-3.5 first:pt-1 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="sm:w-48 shrink-0">
                      <div className="text-xs font-bold text-sky-800 dark:text-sky-300">{slot.slotLabel}</div>
                      <div className="text-[11px] text-slate-500 mt-0.5">{slot.description}</div>
                    </div>
                    <div className="flex flex-wrap gap-2 flex-1">
                      {slot.items.map(sup => (
                        <button
                          key={sup.id}
                          onClick={() => onOpenDetail(sup)}
                          className="px-2.5 py-1 rounded-md bg-white dark:bg-[#0b1728] border border-sky-200/70 dark:border-sky-800 text-xs hover:border-sky-500 transition-colors"
                        >
                          <span className="font-medium text-[#0a0f18] dark:text-white">{sup.name}</span>
                          <span className="text-[11px] font-mono text-slate-500 ml-1.5">{sup.recommendedDosage}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right sidebar: Liver Score */}
          <aside className="lg:col-span-4 lg:sticky lg:top-20 rounded-xl bg-white dark:bg-[#0b1728] border border-sky-200/70 dark:border-sky-900/60 p-6 space-y-5">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <h3 className="text-sm font-bold text-[#0a0f18] dark:text-white">Carico epatico</h3>
            </div>

            <div>
              <div className="text-4xl font-bold font-mono text-[#0a0f18] dark:text-white tabular-nums">
                {analysis.liverAssessment.hepaticLoadScore}
                <span className="text-sm font-normal text-slate-500"> / 10</span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden mt-3">
                <div
                  className={`h-full transition-all duration-500 ${
                    analysis.liverAssessment.hepaticLoadScore <= 3
                      ? 'bg-green-500 w-[30%]'
                      : analysis.liverAssessment.hepaticLoadScore <= 6
                      ? 'bg-amber-500 w-[60%]'
                      : 'bg-rose-500 w-[95%]'
                  }`}
                />
              </div>
              <p className="mt-2 text-xs font-medium text-slate-600 dark:text-slate-300">
                {analysis.liverAssessment.hepaticLoadScore <= 3
                  ? 'Basso · Alta tollerabilità'
                  : analysis.liverAssessment.hepaticLoadScore <= 6
                  ? 'Medio · Consigliata ciclizzazione'
                  : 'Alto · Pause obbligatorie'}
              </p>
            </div>

            {analysis.liverAssessment.warnings.length > 0 && (
              <div className="space-y-2 pt-3 border-t border-sky-100 dark:border-sky-900/50">
                {analysis.liverAssessment.warnings.map((warn, i) => (
                  <p key={i} className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
                    {warn}
                  </p>
                ))}
              </div>
            )}

            <div className="space-y-2 pt-3 border-t border-sky-100 dark:border-sky-900/50">
              <h4 className="text-xs font-semibold text-slate-500">Cicli e pause</h4>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                {analysis.liverAssessment.cycleAdvice.map((adv, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Calendar className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
                    <span>{adv}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => onApplyToReminder(analysis.supplements)}
              className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-[#0a0f18] hover:bg-sky-800 dark:bg-sky-600 dark:hover:bg-sky-500 rounded-lg transition-colors flex items-center justify-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Salva nel promemoria</span>
            </button>
          </aside>
        </div>
      )}
    </div>
  );
};
