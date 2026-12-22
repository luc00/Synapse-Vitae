import React from 'react';
import { LIVER_SAFETY_RULES, LIVER_PHYSIOLOGY_GUIDE } from '../data/liverGuide';
import { ShieldCheck, AlertTriangle } from 'lucide-react';

interface LiverGuideViewProps {
  onLoadLiverStack: () => void;
  onOpenDetailByName: (name: string) => void;
}

export const LiverGuideView: React.FC<LiverGuideViewProps> = ({
  onLoadLiverStack,
  onOpenDetailByName
}) => {
  return (
    <div className="space-y-10">
      {/* Clean unboxed heading */}
      <div className="pb-6 border-b border-sky-200/60 dark:border-sky-900/50 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h2 className="font-brand text-3xl sm:text-4xl font-bold text-[#0a0f18] dark:text-white">
            Fegato e pause cicliche
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Come ciclicizzare gli integratori (ON / OFF) per proteggere gli epatociti e favorire il recupero.
          </p>
        </div>

        <button
          onClick={onLoadLiverStack}
          className="px-4 py-2 text-xs font-semibold text-white bg-green-700 hover:bg-green-800 dark:bg-green-600 dark:hover:bg-green-500 rounded-lg transition-colors flex items-center gap-2 shrink-0 whitespace-nowrap"
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Attiva scudo epatico</span>
        </button>
      </div>

      {/* 3 Phases with clean top hairline rules */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {LIVER_PHYSIOLOGY_GUIDE.phases.map((phase, idx) => (
          <div key={idx} className="pt-4 border-t border-sky-200/70 dark:border-sky-900/60 flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono font-semibold text-sky-700 dark:text-sky-400">
                {phase.phaseName}
              </span>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                {phase.description}
              </p>
            </div>
            <p className="mt-3 text-[11px] text-slate-500 dark:text-slate-400">
              <strong className="text-[#0a0f18] dark:text-slate-200">Nutrienti:</strong> {phase.nutrientsRequired}
            </p>
          </div>
        ))}
      </section>

      {/* Clean ON / OFF Matrix Table */}
      <section className="rounded-xl border border-sky-200/70 dark:border-sky-900/60 bg-white dark:bg-[#0b1728] overflow-hidden">
        <div className="px-5 py-4 border-b border-sky-100 dark:border-sky-900/50">
          <h3 className="text-sm font-bold text-[#0a0f18] dark:text-white">
            Matrice cicli ON / OFF
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-sky-100 dark:border-sky-900/60 text-slate-500 font-mono">
                <th className="py-3 px-5">Integratore</th>
                <th className="py-3 px-4">Profilo</th>
                <th className="py-3 px-4">Impatto epatico</th>
                <th className="py-3 px-4 whitespace-nowrap">ON</th>
                <th className="py-3 px-4 whitespace-nowrap">OFF</th>
                <th className="py-3 px-5">Regola chiave</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sky-100/70 dark:divide-sky-900/40">
              {LIVER_SAFETY_RULES.map((rule, idx) => (
                <tr key={idx} className="hover:bg-sky-50/40 dark:hover:bg-sky-950/30 transition-colors">
                  <td className="py-3.5 px-5 font-semibold text-[#0a0f18] dark:text-white whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onOpenDetailByName(rule.supplementName)}
                      className="hover:text-sky-700 dark:hover:text-sky-300 hover:underline text-left"
                    >
                      {rule.supplementName}
                    </button>
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap font-medium">
                    <span className={
                      rule.riskCategory === 'Epatoprotettivo Primario'
                        ? 'text-green-700 dark:text-green-400'
                        : rule.riskCategory === 'Alto Rischio / Cicli Obbligatori'
                        ? 'text-rose-700 dark:text-rose-400'
                        : 'text-amber-700 dark:text-amber-400'
                    }>
                      {rule.riskCategory}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300 max-w-xs">
                    {rule.whyItStressesLiver}
                  </td>
                  <td className="py-3.5 px-4 font-mono font-semibold text-[#0a0f18] dark:text-slate-200 whitespace-nowrap tabular-nums">
                    {rule.onPeriod}
                  </td>
                  <td className="py-3.5 px-4 font-mono font-semibold text-sky-700 dark:text-sky-400 whitespace-nowrap tabular-nums">
                    {rule.offPeriod}
                  </td>
                  <td className="py-3.5 px-5 text-slate-700 dark:text-slate-200">
                    {rule.goldenRule}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Warning Signs & Reset Protocol */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-rose-700 dark:text-rose-400 flex items-center gap-2 border-b border-rose-200/70 dark:border-rose-900/50 pb-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>Segnali di stress epatico</span>
          </h3>
          <ul className="divide-y divide-sky-100/70 dark:divide-sky-900/40 text-xs text-slate-700 dark:text-slate-300">
            {LIVER_PHYSIOLOGY_GUIDE.warningSigns.map((sign, i) => (
              <li key={i} className="py-2.5">{sign}</li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <div className="flex items-baseline justify-between gap-2 border-b border-green-200/70 dark:border-green-900/50 pb-2">
            <h3 className="text-sm font-bold text-green-800 dark:text-green-400 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Protocollo di scarico</span>
            </h3>
            <span className="text-xs font-mono text-green-700 dark:text-green-400">
              {LIVER_PHYSIOLOGY_GUIDE.detoxResetProtocol.duration}
            </span>
          </div>
          <ul className="divide-y divide-sky-100/70 dark:divide-sky-900/40 text-xs text-slate-700 dark:text-slate-300">
            {LIVER_PHYSIOLOGY_GUIDE.detoxResetProtocol.steps.map((step, i) => (
              <li key={i} className="py-2.5">{step}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
};
