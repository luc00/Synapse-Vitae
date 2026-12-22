import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  onOpenChecker: () => void;
  onOpenLiverGuide: () => void;
  totalSupplements: number;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenChecker,
  onOpenLiverGuide,
  totalSupplements
}) => {
  return (
    <section className="border-b border-sky-200/60 dark:border-sky-900/50 mv-hero-surface transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="font-brand text-3xl sm:text-5xl font-bold tracking-tight text-[#0a0f18] dark:text-white leading-[1.08] text-balance">
            Integratori, sinergie e sicurezza epatica
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            <span className="font-mono tabular-nums font-semibold text-sky-700 dark:text-sky-300">{totalSupplements}</span>{' '}
            molecole con combinazioni efficaci, conflitti, orari ideali e cicli di pausa.
          </p>
        </div>

        <div className="flex items-center gap-5 text-xs font-semibold shrink-0">
          <button
            onClick={onOpenChecker}
            className="text-sky-800 dark:text-sky-300 hover:underline flex items-center gap-1 whitespace-nowrap"
          >
            <span>Verifica combinazione</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={onOpenLiverGuide}
            className="text-green-800 dark:text-green-400 hover:underline whitespace-nowrap"
          >
            Guida fegato
          </button>
        </div>
      </div>
    </section>
  );
};
