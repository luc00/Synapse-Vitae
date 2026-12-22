import React, { useState } from 'react';
import { ReminderState, ReminderItem } from '../types/reminder';
import { playReminderChime } from '../utils/audioReminder';
import {
  Bell,
  Volume2,
  VolumeX,
  Check,
  Plus,
  Trash2,
  ShieldAlert
} from 'lucide-react';

interface ReminderViewProps {
  state: ReminderState;
  setState: React.Dispatch<React.SetStateAction<ReminderState>>;
  onOpenCatalog: () => void;
}

export const ReminderView: React.FC<ReminderViewProps> = ({
  state,
  setState,
  onOpenCatalog
}) => {
  const [testAlertToast, setTestAlertToast] = useState<string | null>(null);
  const [newItemModalOpen, setNewItemModalOpen] = useState(false);
  const [selectedSlotForNew, setSelectedSlotForNew] = useState<string>('colazione_pasti');
  const [newCustomName, setNewCustomName] = useState('');
  const [newCustomDosage, setNewCustomDosage] = useState('');
  const [newCustomInstructions, setNewCustomInstructions] = useState('');
  const [newCustomCycle, setNewCustomCycle] = useState(false);
  const [newCustomCycleWeeks, setNewCustomCycleWeeks] = useState(8);
  const [newCustomBreakWeeks, setNewCustomBreakWeeks] = useState(2);

  const allItems = state.slots.flatMap(s => s.items);
  const totalCount = allItems.length;
  const completedCount = allItems.filter(i => i.takenToday).length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const toggleTaken = (slotId: string, itemId: string) => {
    setState(prev => {
      const nextSlots = prev.slots.map(slot => {
        if (slot.slotId !== slotId) return slot;
        return {
          ...slot,
          items: slot.items.map(item =>
            item.id === itemId ? { ...item, takenToday: !item.takenToday } : item
          )
        };
      });

      const nextAll = nextSlots.flatMap(s => s.items);
      const allDone = nextAll.length > 0 && nextAll.every(i => i.takenToday);
      const todayStr = new Date().toISOString().split('T')[0];

      return {
        ...prev,
        slots: nextSlots,
        streakDays: allDone && prev.lastCompletedDate !== todayStr ? prev.streakDays + 1 : prev.streakDays,
        lastCompletedDate: allDone ? todayStr : prev.lastCompletedDate
      };
    });
  };

  const removeItem = (slotId: string, itemId: string) => {
    setState(prev => ({
      ...prev,
      slots: prev.slots.map(slot =>
        slot.slotId !== slotId
          ? slot
          : { ...slot, items: slot.items.filter(i => i.id !== itemId) }
      )
    }));
  };

  const updateSlotTime = (slotId: string, newTime: string) => {
    setState(prev => ({
      ...prev,
      slots: prev.slots.map(s => (s.slotId === slotId ? { ...s, timeString: newTime } : s))
    }));
  };

  const toggleSlotEnabled = (slotId: string) => {
    setState(prev => ({
      ...prev,
      slots: prev.slots.map(s => (s.slotId === slotId ? { ...s, enabled: !s.enabled } : s))
    }));
  };

  const handleTestChime = () => {
    if (state.soundEnabled) {
      playReminderChime();
    }

    if (typeof window !== 'undefined' && 'Notification' in window && state.notificationsEnabled) {
      if (Notification.permission === 'granted') {
        new Notification('Promemoria Integratori: Medicine Vitae', {
          body: 'È ora di assumere i tuoi integratori programmati!',
          icon: '/assets/aistudio/logo_Medicine_Opintado_c3dbd164.png'
        });
      } else if (Notification.permission !== 'denied') {
        Notification.requestPermission().then(permission => {
          if (permission === 'granted') {
            new Notification('Promemoria Integratori: Medicine Vitae', {
              body: 'Notifiche abilitate con successo!',
              icon: '/assets/aistudio/logo_Medicine_Opintado_c3dbd164.png'
            });
          }
        });
      }
    }

    setTestAlertToast('Segnale acustico promemoria verificato.');
    setTimeout(() => setTestAlertToast(null), 4000);
  };

  const handleAddCustomItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCustomName.trim()) return;

    const newItem: ReminderItem = {
      id: `custom-${Date.now()}`,
      supplementId: 'custom',
      supplementName: newCustomName.trim(),
      dosage: newCustomDosage.trim() || 'Dosaggio standard',
      instructions: newCustomInstructions.trim() || 'Assumere con acqua',
      takenToday: false,
      cycleStartDate: new Date().toISOString().split('T')[0],
      requiresCycle: newCustomCycle,
      cycleWeeks: newCustomCycle ? newCustomCycleWeeks : undefined,
      breakWeeks: newCustomCycle ? newCustomBreakWeeks : undefined
    };

    setState(prev => ({
      ...prev,
      slots: prev.slots.map(s =>
        s.slotId !== selectedSlotForNew ? s : { ...s, items: [...s.items, newItem] }
      )
    }));

    setNewCustomName('');
    setNewCustomDosage('');
    setNewCustomInstructions('');
    setNewCustomCycle(false);
    setNewItemModalOpen(false);
  };

  const getCycleStats = (item: ReminderItem) => {
    if (!item.requiresCycle || !item.cycleWeeks) return null;
    const start = new Date(item.cycleStartDate).getTime();
    const now = Date.now();
    const diffDays = Math.max(0, Math.floor((now - start) / (1000 * 60 * 60 * 24)));
    const totalCycleDays = item.cycleWeeks * 7;
    const daysLeft = Math.max(0, totalCycleDays - diffDays);
    return {
      currentDay: diffDays + 1,
      totalDays: totalCycleDays,
      daysLeft,
      isOverdue: daysLeft === 0
    };
  };

  return (
    <div className="space-y-8">
      {testAlertToast && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-lg bg-[#0a0f18] dark:bg-sky-700 text-white shadow-lg text-xs font-medium"
        >
          {testAlertToast}
        </div>
      )}

      {/* Minimal Header & Actions */}
      <div className="pb-6 border-b border-sky-200/60 dark:border-sky-900/50 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-brand text-3xl sm:text-4xl font-bold text-[#0a0f18] dark:text-white">
              Promemoria giornaliero
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Spunta le assunzioni quotidiane e monitora i giorni prima della pausa epatica.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleTestChime}
              className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-sky-700 hover:bg-sky-800 dark:bg-sky-600 dark:hover:bg-sky-500 text-white flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <Bell className="w-3.5 h-3.5" />
              <span>Testa avviso</span>
            </button>

            <button
              onClick={() => setState(prev => ({ ...prev, soundEnabled: !prev.soundEnabled }))}
              className="p-2 rounded-lg border border-sky-200 dark:border-sky-800 text-slate-600 dark:text-slate-300 hover:bg-sky-50 dark:hover:bg-sky-950 transition-colors"
              aria-label={state.soundEnabled ? 'Disattiva suono' : 'Attiva suono'}
              title={state.soundEnabled ? 'Suono attivo' : 'Suono spento'}
            >
              {state.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setNewItemModalOpen(true)}
              className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#0a0f18] hover:bg-sky-800 dark:bg-white dark:text-[#0a0f18] dark:hover:bg-sky-100 text-white flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Aggiungi</span>
            </button>
          </div>
        </div>

        {/* Clean inline progress strip */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-6 pt-2 text-xs">
          <div className="flex items-baseline gap-2">
            <span className="text-slate-500">Oggi</span>
            <span className="font-mono font-bold text-base text-[#0a0f18] dark:text-white tabular-nums">
              {completedCount}/{totalCount}
            </span>
            <span className="font-mono text-sky-700 dark:text-sky-400 tabular-nums">({progressPercent}%)</span>
          </div>

          <div className="flex-1 max-w-xs h-1.5 rounded-full bg-sky-100 dark:bg-sky-950 overflow-hidden">
            <div
              className="h-full mv-horizon-rule transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="flex items-baseline gap-2">
            <span className="text-slate-500">Costanza</span>
            <span className="font-mono font-bold text-[#0a0f18] dark:text-white tabular-nums">
              {state.streakDays} giorni
            </span>
          </div>

          <button
            onClick={onOpenCatalog}
            className="sm:ml-auto text-sky-700 dark:text-sky-400 font-medium hover:underline whitespace-nowrap text-left"
          >
            Scegli dall’enciclopedia
          </button>
        </div>
      </div>

      {/* Time Slots */}
      <div className="space-y-6">
        {state.slots.map(slot => (
          <section
            key={slot.slotId}
            className={`rounded-xl border bg-white dark:bg-[#0b1728] p-5 transition-opacity ${
              slot.enabled
                ? 'border-sky-200/70 dark:border-sky-900/60'
                : 'border-sky-100 dark:border-sky-900/30 opacity-60'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-sky-100 dark:border-sky-900/50">
              <div className="flex items-baseline gap-2">
                <h3 className="text-sm font-bold text-[#0a0f18] dark:text-white">{slot.label}</h3>
                <span className="text-xs font-mono text-slate-400 tabular-nums">{slot.items.length}</span>
              </div>

              <div className="flex items-center gap-3 text-xs">
                <input
                  type="time"
                  value={slot.timeString}
                  onChange={(e) => updateSlotTime(slot.slotId, e.target.value)}
                  aria-label={`Orario ${slot.label}`}
                  className="px-2.5 py-1 rounded-md border border-sky-200/80 dark:border-sky-900 bg-[#f4f9fd] dark:bg-[#07111f] font-mono font-semibold text-[#0a0f18] dark:text-white focus:outline-none focus:ring-1 focus:ring-sky-500"
                />
                <button
                  onClick={() => toggleSlotEnabled(slot.slotId)}
                  className={`font-medium whitespace-nowrap ${
                    slot.enabled ? 'text-sky-700 dark:text-sky-400' : 'text-slate-400'
                  }`}
                >
                  {slot.enabled ? 'Attivo' : 'Pausa'}
                </button>
              </div>
            </div>

            {slot.items.length === 0 ? (
              <p className="py-5 text-xs text-slate-400">Nessun integratore in questa fascia.</p>
            ) : (
              <ul className="divide-y divide-sky-100/70 dark:divide-sky-900/40">
                {slot.items.map(item => {
                  const cycleStats = getCycleStats(item);
                  return (
                    <li
                      key={item.id}
                      className="py-3.5 flex items-start justify-between gap-4"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <button
                          onClick={() => toggleTaken(slot.slotId, item.id)}
                          aria-label={`Segna ${item.supplementName} come assunto`}
                          className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center shrink-0 transition-colors ${
                            item.takenToday
                              ? 'bg-green-600 text-white'
                              : 'border border-sky-300 dark:border-sky-700 hover:border-sky-500'
                          }`}
                        >
                          {item.takenToday && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </button>

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                            <span className={`text-sm font-semibold ${
                              item.takenToday ? 'line-through text-slate-400' : 'text-[#0a0f18] dark:text-white'
                            }`}>
                              {item.supplementName}
                            </span>
                            <span className="text-xs font-mono text-sky-700 dark:text-sky-400">{item.dosage}</span>
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{item.instructions}</p>

                          {cycleStats && (
                            <p className="mt-1.5 text-[11px] text-amber-700 dark:text-amber-400 font-medium flex items-center gap-1">
                              <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                              <span>
                                Ciclo giorno {cycleStats.currentDay}/{cycleStats.totalDays} ·{' '}
                                {cycleStats.isOverdue
                                  ? 'Pausa consigliata ora'
                                  : `pausa tra ${cycleStats.daysLeft}g`}
                              </span>
                            </p>
                          )}
                        </div>
                      </div>

                      <button
                        onClick={() => removeItem(slot.slotId, item.id)}
                        className="p-1.5 rounded-md text-slate-400 hover:text-rose-600 transition-colors shrink-0"
                        aria-label={`Rimuovi ${item.supplementName}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        ))}
      </div>

      {/* Add Custom Item Modal */}
      {newItemModalOpen && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setNewItemModalOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white dark:bg-[#0b1728] rounded-xl border border-sky-200/70 dark:border-sky-900 p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-brand text-2xl font-bold text-[#0a0f18] dark:text-white">
              Nuovo promemoria
            </h3>

            <form onSubmit={handleAddCustomItem} className="space-y-4 text-xs">
              <div>
                <label className="font-medium text-slate-600 dark:text-slate-300 block mb-1">Nome</label>
                <input
                  type="text"
                  required
                  placeholder="Es. Magnesio, Creatina..."
                  value={newCustomName}
                  onChange={(e) => setNewCustomName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-sky-200 dark:border-sky-900 bg-[#f6fafe] dark:bg-[#07111f] text-[#0a0f18] dark:text-white focus:outline-none focus:ring-1 focus:ring-sky-500"
                />
              </div>

              <div>
                <label className="font-medium text-slate-600 dark:text-slate-300 block mb-1">Fascia oraria</label>
                <select
                  value={selectedSlotForNew}
                  onChange={(e) => setSelectedSlotForNew(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-sky-200 dark:border-sky-900 bg-[#f6fafe] dark:bg-[#07111f] text-[#0a0f18] dark:text-white focus:outline-none focus:ring-1 focus:ring-sky-500"
                >
                  {state.slots.map(s => (
                    <option key={s.slotId} value={s.slotId}>{s.label} ({s.timeString})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-medium text-slate-600 dark:text-slate-300 block mb-1">Dosaggio</label>
                  <input
                    type="text"
                    placeholder="Es. 300 mg"
                    value={newCustomDosage}
                    onChange={(e) => setNewCustomDosage(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-sky-200 dark:border-sky-900 bg-[#f6fafe] dark:bg-[#07111f] text-[#0a0f18] dark:text-white focus:outline-none focus:ring-1 focus:ring-sky-500"
                  />
                </div>
                <div>
                  <label className="font-medium text-slate-600 dark:text-slate-300 block mb-1">Note</label>
                  <input
                    type="text"
                    placeholder="Es. Con acqua"
                    value={newCustomInstructions}
                    onChange={(e) => setNewCustomInstructions(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-sky-200 dark:border-sky-900 bg-[#f6fafe] dark:bg-[#07111f] text-[#0a0f18] dark:text-white focus:outline-none focus:ring-1 focus:ring-sky-500"
                  />
                </div>
              </div>

              <div className="pt-2 border-t border-sky-100 dark:border-sky-900/50 space-y-3">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newCustomCycle}
                    onChange={(e) => setNewCustomCycle(e.target.checked)}
                    className="rounded text-sky-600 focus:ring-sky-500"
                  />
                  <span className="font-medium text-[#0a0f18] dark:text-slate-200">Richiede ciclo di pausa fegato</span>
                </label>

                {newCustomCycle && (
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <span className="text-slate-500 block mb-1">Settimane ON</span>
                      <input
                        type="number"
                        min="2"
                        max="24"
                        value={newCustomCycleWeeks}
                        onChange={(e) => setNewCustomCycleWeeks(Number(e.target.value))}
                        className="w-full px-3 py-1.5 rounded-lg border border-sky-200 dark:border-sky-900 bg-[#f6fafe] dark:bg-[#07111f] text-[#0a0f18] dark:text-white"
                      />
                    </div>
                    <div>
                      <span className="text-slate-500 block mb-1">Settimane OFF</span>
                      <input
                        type="number"
                        min="1"
                        max="12"
                        value={newCustomBreakWeeks}
                        onChange={(e) => setNewCustomBreakWeeks(Number(e.target.value))}
                        className="w-full px-3 py-1.5 rounded-lg border border-sky-200 dark:border-sky-900 bg-[#f6fafe] dark:bg-[#07111f] text-[#0a0f18] dark:text-white"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-sky-100 dark:border-sky-900/50">
                <button
                  type="button"
                  onClick={() => setNewItemModalOpen(false)}
                  className="text-slate-500 hover:text-[#0a0f18] dark:hover:text-white"
                >
                  Annulla
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-sky-700 text-white font-semibold hover:bg-sky-800 dark:bg-sky-600 dark:hover:bg-sky-500"
                >
                  Salva
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
