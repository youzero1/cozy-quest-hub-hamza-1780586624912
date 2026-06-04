import { useState } from 'react';
import { Plus } from 'lucide-react';
import Button from './Button';
import type { QuestType } from '@/types';
import { useApp } from '@/hooks/useAppState';
import { todayISO } from '@/lib/utils';

export default function AddTaskForm() {
  const { addTask } = useApp();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [questType, setQuestType] = useState<QuestType>('daily');
  const [targetDate, setTargetDate] = useState(todayISO());
  const [graceDays, setGraceDays] = useState(2);

  function handleSubmit(e: any) {
    e.preventDefault();
    if (!title.trim()) return;
    addTask({ title: title.trim(), questType, targetDate, graceDays });
    setTitle('');
    setQuestType('daily');
    setTargetDate(todayISO());
    setGraceDays(2);
    setOpen(false);
  }

  if (!open) {
    return (
      <Button onClick={() => setOpen(true)} variant="primary" className="w-full sm:w-auto">
        <Plus size={18} /> Add a gentle quest
      </Button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="cozy-card rounded-3xl p-5 space-y-3 animate-pop-in">
      <input
        autoFocus
        value={title}
        onChange={(e: any) => setTitle(e.target.value)}
        placeholder="What would you like to grow today?"
        className="w-full bg-transparent border-b-2 border-[#e6d6b8] focus:border-[var(--color-moss)] outline-none py-2 text-lg font-medium text-[var(--color-bark)]"
      />
      <div className="flex flex-wrap gap-3 items-center">
        <div className="flex gap-2">
          {(['daily', 'weekly', 'epic'] as QuestType[]).map((qt) => (
            <button
              type="button"
              key={qt}
              onClick={() => setQuestType(qt)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${
                questType === qt
                  ? 'bg-[var(--color-moss)] text-white'
                  : 'bg-[var(--color-cream-deep)] text-[var(--color-bark)]'
              }`}
            >
              {qt === 'epic' ? '⚔️ Epic' : qt === 'weekly' ? '🌼 Weekly' : '🌱 Daily'}
            </button>
          ))}
        </div>
        <label className="text-sm text-[var(--color-bark)] flex items-center gap-2">
          Target
          <input
            type="date"
            value={targetDate}
            onChange={(e: any) => setTargetDate(e.target.value)}
            className="bg-[var(--color-cream-deep)] rounded-xl px-2 py-1"
          />
        </label>
        <label className="text-sm text-[var(--color-bark)] flex items-center gap-2">
          Grace
          <input
            type="number"
            min={0}
            max={14}
            value={graceDays}
            onChange={(e: any) => setGraceDays(Number(e.target.value))}
            className="bg-[var(--color-cream-deep)] rounded-xl px-2 py-1 w-16"
          />
          days
        </label>
      </div>
      <div className="flex gap-2 justify-end">
        <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
          Maybe later
        </Button>
        <Button type="submit" variant="primary">
          Plant this quest
        </Button>
      </div>
    </form>
  );
}
