import React from 'react';
import { Moon, Sun, Bell } from 'lucide-react';

interface HeaderProps {
  activeTab: 'catalogo' | 'verificatore' | 'stacks' | 'fegato' | 'promemoria';
  setActiveTab: (tab: 'catalogo' | 'verificatore' | 'stacks' | 'fegato' | 'promemoria') => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  reminderCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  darkMode,
  setDarkMode,
  reminderCount
}) => {
  const navItems: Array<{ id: HeaderProps['activeTab']; label: string }> = [
    { id: 'catalogo', label: 'Enciclopedia' },
    { id: 'verificatore', label: 'Verificatore' },
    { id: 'stacks', label: 'Combinazioni' },
    { id: 'fegato', label: 'Fegato' }
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#f4f9fd]/90 dark:bg-[#060f1a]/90 backdrop-blur-md border-b border-sky-200/60 dark:border-sky-900/50 transition-colors">
      <div className="h-[2px] w-full mv-horizon-rule" aria-hidden="true" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-8">

        {/* Zone 1: Logo + Serif Wordmark */}
        <button
          onClick={() => setActiveTab('catalogo')}
          className="flex items-center gap-2.5 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-md shrink-0"
          aria-label="Home Medicine Vitae"
        >
          <span className="w-7 h-7 rounded-md overflow-hidden bg-white border border-sky-200/80 dark:border-sky-700/70 shrink-0 flex items-center justify-center">
            <img
              src="/assets/aistudio/logo_Medicine_Opintado_c3dbd164.png"
              alt="Medicine Vitae"
              className="w-full h-full object-cover scale-[1.35] object-[center_45%]"
              referrerPolicy="no-referrer"
            />
          </span>
          <span className="font-brand text-lg sm:text-xl font-bold tracking-[0.12em] text-[#0a0f18] dark:text-white uppercase whitespace-nowrap shrink-0">
            Medicine Vitae
          </span>
        </button>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium" aria-label="Navigazione principale">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`whitespace-nowrap shrink-0 transition-colors py-1 border-b-[1.5px] ${
                activeTab === item.id
                  ? item.id === 'fegato'
                    ? 'border-green-600 text-green-800 dark:text-green-400 dark:border-green-400 font-semibold'
                    : 'border-sky-600 text-[#0a0f18] dark:text-white dark:border-sky-400 font-semibold'
                  : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-[#0a0f18] dark:hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Theme switch + single Promemoria action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-sky-100/70 dark:hover:bg-sky-950/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            title={darkMode ? 'Attiva modalità chiara' : 'Attiva modalità scura'}
            aria-label="Cambia tema chiaro o scuro"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setActiveTab('promemoria')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
              activeTab === 'promemoria'
                ? 'bg-sky-700 text-white'
                : 'bg-[#0a0f18] hover:bg-sky-800 text-white dark:bg-sky-600 dark:hover:bg-sky-500'
            }`}
          >
            <Bell className="w-3.5 h-3.5" />
            <span>Promemoria</span>
            {reminderCount > 0 && (
              <span className="font-mono tabular-nums opacity-80">· {reminderCount}</span>
            )}
          </button>
        </div>
      </div>

      {/* Compact mobile nav strip */}
      <nav
        className="md:hidden border-t border-sky-200/50 dark:border-sky-900/50 px-3 py-1 flex items-center justify-between gap-1 overflow-x-auto text-xs"
        aria-label="Navigazione mobile"
      >
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`px-2.5 py-1.5 rounded-md whitespace-nowrap shrink-0 transition-colors ${
              activeTab === item.id
                ? item.id === 'fegato'
                  ? 'text-green-800 dark:text-green-300 font-semibold bg-green-100/70 dark:bg-green-950/60'
                  : 'text-sky-900 dark:text-sky-200 font-semibold bg-sky-100/80 dark:bg-sky-950/60'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </header>
  );
};
