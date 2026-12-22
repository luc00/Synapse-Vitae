import React from 'react';
import { Supplement } from '../types/supplement';
import {
  X,
  Clock,
  ShieldCheck,
  ShieldAlert,
  Sparkles,
  AlertTriangle,
  Plus,
  Check
} from 'lucide-react';

interface SupplementDetailModalProps {
  supplement: Supplement | null;
  onClose: () => void;
  onAddToStack: (id: string) => void;
  isInStack: boolean;
  onAddToReminder: (supplement: Supplement) => void;
}

export const SupplementDetailModal: React.FC<SupplementDetailModalProps> = ({
  supplement,
  onClose,
  onAddToStack,
  isInStack,
  onAddToReminder
}) => {
  if (!supplement) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="supplement-detail-title"
        className="relative w-full max-w-2xl bg-white dark:bg-[#0b1728] rounded-xl border border-sky-200/80 dark:border-sky-900 shadow-2xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-sky-100 dark:border-sky-900/60 flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-sky-700 dark:text-sky-400">{supplement.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{supplement.scientificName}</span>
            </div>
            <h2 id="supplement-detail-title" className="font-brand text-3xl font-bold text-[#0a0f18] dark:text-white mt-0.5">
              {supplement.name}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{supplement.shortTagline}</p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-[#0a0f18] dark:hover:text-white transition-colors"
            aria-label="Chiudi scheda"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-6 max-h-[70vh] overflow-y-auto text-xs">
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {supplement.description}
          </p>

          {/* Benefits */}
          <div className="pt-4 border-t border-sky-100 dark:border-sky-900/50 space-y-2">
            <h3 className="font-semibold text-slate-500">Benefici principali</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-slate-700 dark:text-slate-200">
              {supplement.primaryBenefits.map((b, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-sky-600 dark:text-sky-400 font-bold">·</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Timing & Dosage */}
          <div className="pt-4 border-t border-sky-100 dark:border-sky-900/50 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 font-semibold text-slate-500">
                <Clock className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                <span>Orario ideale</span>
              </div>
              <p className="text-slate-800 dark:text-slate-200 leading-relaxed">{supplement.timing.instructions}</p>
              {supplement.timing.avoidTimes && (
                <p className="text-rose-700 dark:text-rose-400 mt-1">Evitare: {supplement.timing.avoidTimes}</p>
              )}
            </div>

            <div className="space-y-1">
              <span className="font-semibold text-slate-500 block">Dosaggio e forme</span>
              <div className="font-mono font-bold text-[#0a0f18] dark:text-white">{supplement.recommendedDosage}</div>
              <p className="text-slate-600 dark:text-slate-300">{supplement.bestForms.join(' · ')}</p>
            </div>
          </div>

          {/* Liver */}
          <div className="pt-4 border-t border-sky-100 dark:border-sky-900/50 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 font-semibold text-[#0a0f18] dark:text-white">
                {supplement.liverSafety.hepatoprotective ? (
                  <ShieldCheck className="w-4 h-4 text-green-600 dark:text-green-400" />
                ) : (
                  <ShieldAlert className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                )}
                <span>Fegato e pause</span>
              </div>
              <span className={`font-medium ${
                supplement.liverSafety.hepatoprotective
                  ? 'text-green-700 dark:text-green-400'
                  : supplement.liverSafety.riskLevel === 'alto_richiede_cicli'
                  ? 'text-rose-700 dark:text-rose-400'
                  : 'text-amber-700 dark:text-amber-400'
              }`}>
                {supplement.liverSafety.hepatoprotective
                  ? 'Epatoprotettivo'
                  : supplement.liverSafety.riskLevel === 'alto_richiede_cicli'
                  ? 'Ciclo obbligatorio'
                  : 'Sicurezza standard'}
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{supplement.liverSafety.impactDescription}</p>
            <p className="font-medium text-[#0a0f18] dark:text-slate-200">{supplement.liverSafety.cycleProtocol.description}</p>
          </div>

          {/* Synergies */}
          {supplement.positiveSynergies.length > 0 && (
            <div className="pt-4 border-t border-sky-100 dark:border-sky-900/50 space-y-2">
              <div className="flex items-center gap-1.5 font-semibold text-green-800 dark:text-green-400">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Sinergie consigliate</span>
              </div>
              <div className="divide-y divide-sky-100/70 dark:divide-sky-900/40">
                {supplement.positiveSynergies.map((syn, idx) => (
                  <div key={idx} className="py-2 first:pt-0">
                    <div className="font-semibold text-[#0a0f18] dark:text-white">
                      {syn.targetSupplementName} <span className="font-normal text-green-700 dark:text-green-400">· {syn.synergyType}</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 mt-0.5">{syn.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Incompatibilities */}
          {supplement.incompatibilities.length > 0 && (
            <div className="pt-4 border-t border-sky-100 dark:border-sky-900/50 space-y-2">
              <div className="flex items-center gap-1.5 font-semibold text-rose-800 dark:text-rose-400">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Incompatibilità</span>
              </div>
              <div className="divide-y divide-sky-100/70 dark:divide-sky-900/40">
                {supplement.incompatibilities.map((inc, idx) => (
                  <div key={idx} className="py-2 first:pt-0">
                    <div className="font-semibold text-rose-900 dark:text-rose-300">
                      {inc.targetSupplementName} <span className="font-normal">· {inc.severity}</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 mt-0.5">{inc.reason} — {inc.recommendation}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-sky-100 dark:border-sky-900/60 flex flex-wrap items-center justify-between gap-3 text-xs">
          <button
            onClick={() => onAddToStack(supplement.id)}
            className={`px-3.5 py-2 rounded-lg font-semibold transition-colors flex items-center gap-1.5 ${
              isInStack
                ? 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300'
                : 'border border-sky-200 dark:border-sky-800 text-[#0a0f18] dark:text-slate-200 hover:bg-sky-50 dark:hover:bg-sky-950'
            }`}
          >
            {isInStack ? <Check className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />}
            <span>{isInStack ? 'Nel verificatore' : 'Aggiungi al verificatore'}</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onAddToReminder(supplement)}
              className="px-4 py-2 rounded-lg bg-[#0a0f18] hover:bg-sky-800 dark:bg-sky-600 dark:hover:bg-sky-500 text-white font-semibold transition-colors flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Promemoria</span>
            </button>
            <button
              onClick={onClose}
              className="text-slate-500 hover:text-[#0a0f18] dark:hover:text-white"
            >
              Chiudi
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
