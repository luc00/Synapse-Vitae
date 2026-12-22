import React from 'react';
import { CURATED_STACKS } from '../data/curatedStacks';
import { getSupplementById } from '../utils/checker';
import { Supplement } from '../types/supplement';
import { Clock, ShieldCheck, Plus, ArrowUpRight } from 'lucide-react';

interface CuratedStacksViewProps {
  onLoadStackInChecker: (ids: string[]) => void;
  onApplyStackToReminder: (supplements: Supplement[]) => void;
  onOpenDetail: (supplement: Supplement) => void;
}

export const CuratedStacksView: React.FC<CuratedStacksViewProps> = ({
  onLoadStackInChecker,
  onApplyStackToReminder,
  onOpenDetail
}) => {
  return (
    <div className="space-y-8">
      <div className="pb-6 border-b border-sky-200/60 dark:border-sky-900/50">
        <h2 className="font-brand text-3xl sm:text-4xl font-bold text-[#0a0f18] dark:text-white">
          Combinazioni consigliate
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
          Protocolli sinergici pronti all’uso con orari di assunzione e indicazioni per il fegato.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {CURATED_STACKS.map(stack => {
          const fullSupplements = stack.supplementIds
            .map(id => getSupplementById(id))
            .filter((s): s is Supplement => s !== undefined);

          return (
            <article
              key={stack.id}
              className="rounded-xl border border-sky-200/70 dark:border-sky-900/60 bg-white dark:bg-[#0b1728] p-6 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1.5">
                    <span className="font-semibold text-sky-700 dark:text-sky-400">{stack.category}</span>
                    <span className="font-mono tabular-nums">{stack.supplementIds.length} molecole</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#0a0f18] dark:text-white">{stack.title}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{stack.tagline}</p>
                </div>

                {/* Clickable supplement links */}
                <div className="flex flex-wrap gap-1.5">
                  {fullSupplements.map(sup => (
                    <button
                      key={sup.id}
                      onClick={() => onOpenDetail(sup)}
                      className="px-2.5 py-1 text-xs rounded-md bg-sky-50/70 hover:bg-sky-100 dark:bg-[#0f2036] dark:hover:bg-sky-950 text-[#0a0f18] dark:text-slate-200 font-medium transition-colors"
                    >
                      {sup.name}
                    </button>
                  ))}
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {stack.scientificRationale}
                </p>

                {/* Minimal hairline timeline */}
                <div className="pt-3 border-t border-sky-100 dark:border-sky-900/50 space-y-2">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                    <Clock className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                    <span>Orari</span>
                  </div>
                  <div className="divide-y divide-sky-100/70 dark:divide-sky-900/40 text-xs">
                    {stack.scheduleTimeline.map((item, idx) => (
                      <div key={idx} className="py-2 first:pt-0 flex flex-col gap-0.5">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="font-semibold text-[#0a0f18] dark:text-white">{item.timeOfDay}</span>
                          <span className="font-mono text-[11px] text-sky-700 dark:text-sky-400">
                            {item.items.join(', ')}
                          </span>
                        </div>
                        <span className="text-[11px] text-slate-500">{item.action}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Liver note */}
                <div className="pt-3 border-t border-sky-100 dark:border-sky-900/50 flex items-start gap-2 text-[11px] text-slate-600 dark:text-slate-300">
                  <ShieldCheck className="w-3.5 h-3.5 text-green-600 dark:text-green-400 shrink-0 mt-0.5" />
                  <span>
                    {stack.liverImpactSummary} · <strong className="text-[#0a0f18] dark:text-slate-200">{stack.cycleAdvice}</strong>
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-sky-100 dark:border-sky-900/50 flex items-center justify-between gap-3 text-xs">
                <button
                  onClick={() => onLoadStackInChecker(stack.supplementIds)}
                  className="font-medium text-sky-700 dark:text-sky-400 hover:underline flex items-center gap-1 whitespace-nowrap"
                >
                  <span>Apri nel verificatore</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => onApplyStackToReminder(fullSupplements)}
                  className="px-3.5 py-1.5 rounded-lg bg-[#0a0f18] hover:bg-sky-800 dark:bg-sky-600 dark:hover:bg-sky-500 text-white font-semibold transition-colors flex items-center gap-1 whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Promemoria</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
