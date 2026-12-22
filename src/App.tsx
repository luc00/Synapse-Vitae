import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'motion/react';
import { SUPPLEMENTS_DATABASE } from './data/supplements';
import { Supplement } from './types/supplement';
import { ReminderState, ReminderItem } from './types/reminder';
import { loadReminderState, saveReminderState } from './utils/reminderStorage';
import { playReminderChime } from './utils/audioReminder';
import { SplashScreen } from './components/SplashScreen';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CatalogView } from './components/CatalogView';
import { StackChecker } from './components/StackChecker';
import { CuratedStacksView } from './components/CuratedStacksView';
import { LiverGuideView } from './components/LiverGuideView';
import { ReminderView } from './components/ReminderView';
import { SupplementDetailModal } from './components/SupplementDetailModal';

const LOGO_SRC = '/assets/aistudio/logo_Medicine_Opintado_c3dbd164.png';

export default function App() {
  const [showSplash, setShowSplash] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    return params.get('autostart') !== '1';
  });

  const [activeTab, setActiveTab] = useState<'catalogo' | 'verificatore' | 'stacks' | 'fegato' | 'promemoria'>('catalogo');
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  const [selectedStackIds, setSelectedStackIds] = useState<string[]>(['vitamina-d3', 'vitamina-k2', 'magnesio-bisglicinato']);
  const [activeDetailSupplement, setActiveDetailSupplement] = useState<Supplement | null>(null);
  const [reminderState, setReminderState] = useState<ReminderState>(loadReminderState);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
  }, []);

  // Sync dark mode class on documentElement
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Persist reminder state
  useEffect(() => {
    saveReminderState(reminderState);
  }, [reminderState]);

  // Background reminder scheduler checker (checks every 30s)
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const currentHours = String(now.getHours()).padStart(2, '0');
      const currentMinutes = String(now.getMinutes()).padStart(2, '0');
      const currentTime = `${currentHours}:${currentMinutes}`;

      reminderState.slots.forEach(slot => {
        if (slot.enabled && slot.timeString === currentTime && slot.items.some(i => !i.takenToday)) {
          if (reminderState.soundEnabled) {
            playReminderChime();
          }
          if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
            new Notification(`Medicine Vitae · ${slot.label}`, {
              body: `È il momento di assumere: ${slot.items.map(i => i.supplementName).join(', ')}`,
              icon: LOGO_SRC
            });
          }
        }
      });
    }, 30000);

    return () => clearInterval(interval);
  }, [reminderState]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  const handleToggleStack = (id: string) => {
    setSelectedStackIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const handleAddToReminder = (supplement: Supplement) => {
    const rawSlot = String(supplement.timing.idealTimes[0] || 'colazione_pasti');
    const targetSlotId = rawSlot === 'sera' ? 'cena' : rawSlot === 'notte' ? 'prima_dormire' : rawSlot;
    const todayStr = new Date().toISOString().split('T')[0];

    const newItem: ReminderItem = {
      id: `rem-${supplement.id}-${Date.now()}`,
      supplementId: supplement.id,
      supplementName: supplement.name,
      dosage: supplement.recommendedDosage,
      instructions: supplement.timing.instructions,
      takenToday: false,
      cycleStartDate: todayStr,
      requiresCycle: supplement.liverSafety.cycleProtocol.required,
      cycleWeeks: supplement.liverSafety.cycleProtocol.recommendedCycleWeeks,
      breakWeeks: supplement.liverSafety.cycleProtocol.recommendedBreakWeeks
    };

    setReminderState(prev => {
      let slotFound = false;
      const nextSlots = prev.slots.map(s => {
        if (s.slotId === targetSlotId) {
          slotFound = true;
          if (s.items.some(item => item.supplementId === supplement.id)) {
            return s;
          }
          return { ...s, items: [...s.items, newItem] };
        }
        return s;
      });

      if (!slotFound && nextSlots.length > 0) {
        nextSlots[0].items.push(newItem);
      }

      return { ...prev, slots: nextSlots };
    });

    showToast(`"${supplement.name}" aggiunto al promemoria`);
  };

  const handleApplySupplementsToReminder = (supplements: Supplement[]) => {
    supplements.forEach(sup => handleAddToReminder(sup));
    showToast(`${supplements.length} integratori aggiunti al promemoria`);
    setActiveTab('promemoria');
  };

  const handleLoadStackInChecker = (ids: string[]) => {
    setSelectedStackIds(ids);
    setActiveTab('verificatore');
  };

  const handleOpenDetailByName = (name: string) => {
    const found = SUPPLEMENTS_DATABASE.find(s => s.name.toLowerCase().includes(name.toLowerCase()));
    if (found) {
      setActiveDetailSupplement(found);
    }
  };

  const totalReminderItems = reminderState.slots.flatMap(s => s.items).length;

  return (
    <>
      <SplashScreen visible={showSplash} onComplete={handleSplashComplete} />

      <motion.div
        initial={false}
        animate={{
          opacity: showSplash ? 0 : 1,
          scale: showSplash ? 0.99 : 1
        }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="min-h-screen flex flex-col bg-[#f4f9fd] dark:bg-[#060f1a] text-[#0b1220] dark:text-slate-100 transition-colors"
      >
        {/* Minimal Toast */}
        {toastMessage && (
          <div
            role="status"
            className="fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-lg bg-[#0a0f18] dark:bg-sky-700 text-white shadow-lg text-xs font-medium"
          >
            {toastMessage}
          </div>
        )}

        {/* Essential 3-Zone Top Bar */}
        <Header
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          reminderCount={totalReminderItems}
        />

        {/* Whisper-Minimal Opening on Encyclopedia */}
        {activeTab === 'catalogo' && (
          <HeroSection
            onOpenChecker={() => setActiveTab('verificatore')}
            onOpenLiverGuide={() => setActiveTab('fegato')}
            totalSupplements={SUPPLEMENTS_DATABASE.length}
          />
        )}

        {/* Main Workspace */}
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {activeTab === 'catalogo' && (
            <CatalogView
              supplements={SUPPLEMENTS_DATABASE}
              selectedStackIds={selectedStackIds}
              onToggleStack={handleToggleStack}
              onOpenDetail={setActiveDetailSupplement}
              onAddToReminder={handleAddToReminder}
            />
          )}

          {activeTab === 'verificatore' && (
            <StackChecker
              selectedIds={selectedStackIds}
              setSelectedIds={setSelectedStackIds}
              onOpenDetail={setActiveDetailSupplement}
              onApplyToReminder={handleApplySupplementsToReminder}
            />
          )}

          {activeTab === 'stacks' && (
            <CuratedStacksView
              onLoadStackInChecker={handleLoadStackInChecker}
              onApplyStackToReminder={handleApplySupplementsToReminder}
              onOpenDetail={setActiveDetailSupplement}
            />
          )}

          {activeTab === 'fegato' && (
            <LiverGuideView
              onLoadLiverStack={() => {
                const liverSups = SUPPLEMENTS_DATABASE.filter(s =>
                  ['cardo-mariano-silimarina', 'nac-n-acetilcisteina', 'acido-alfa-lipoico', 'taurina'].includes(s.id)
                );
                handleApplySupplementsToReminder(liverSups);
              }}
              onOpenDetailByName={handleOpenDetailByName}
            />
          )}

          {activeTab === 'promemoria' && (
            <ReminderView
              state={reminderState}
              setState={setReminderState}
              onOpenCatalog={() => setActiveTab('catalogo')}
            />
          )}
        </main>

        {/* Full Clinical Detail Modal */}
        <SupplementDetailModal
          supplement={activeDetailSupplement}
          onClose={() => setActiveDetailSupplement(null)}
          onAddToStack={(id) => handleToggleStack(id)}
          isInStack={activeDetailSupplement ? selectedStackIds.includes(activeDetailSupplement.id) : false}
          onAddToReminder={(sup) => {
            handleAddToReminder(sup);
            setActiveDetailSupplement(null);
          }}
        />

        {/* Essential Footer */}
        <footer className="border-t border-sky-200/60 dark:border-sky-900/50 text-xs text-slate-500 dark:text-slate-400 mt-10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-md overflow-hidden bg-white border border-sky-200/80 dark:border-sky-800 shrink-0 flex items-center justify-center">
                <img
                  src={LOGO_SRC}
                  alt="Medicine Vitae"
                  className="w-full h-full object-cover scale-[1.35] object-[center_45%]"
                  referrerPolicy="no-referrer"
                />
              </span>
              <span className="font-brand text-sm font-bold tracking-[0.12em] text-[#0a0f18] dark:text-white uppercase">
                Medicine Vitae
              </span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
              <span className="text-[11px]">Scopo informativo, non sostituisce il parere medico.</span>
            </div>

            <div className="flex items-center gap-5 font-medium shrink-0">
              <button onClick={() => setActiveTab('catalogo')} className="hover:text-[#0a0f18] dark:hover:text-white transition-colors whitespace-nowrap">Enciclopedia</button>
              <button onClick={() => setActiveTab('verificatore')} className="hover:text-[#0a0f18] dark:hover:text-white transition-colors whitespace-nowrap">Verificatore</button>
              <button onClick={() => setActiveTab('fegato')} className="hover:text-[#0a0f18] dark:hover:text-white transition-colors whitespace-nowrap">Fegato</button>
              <button onClick={() => setActiveTab('promemoria')} className="hover:text-[#0a0f18] dark:hover:text-white transition-colors whitespace-nowrap">Promemoria</button>
            </div>
          </div>
        </footer>
      </motion.div>
    </>
  );
}
