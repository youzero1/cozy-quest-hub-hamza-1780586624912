import { useState } from 'react';
import { useApp } from '@/hooks/useAppState';
import Card from '@/components/Card';
import Button from '@/components/Button';
import type { HabitFrequency } from '@/types';
import { todayISO } from '@/lib/utils';
import { Flame, Plus, Trash2 } from 'lucide-react';

const emojiChoices = ['🌿', '🌙', '💧', '📚', '🧘', '🏃', '🍎', '✍️', '🎨', '☀️'];

export default function HabitsPage() {
  const { state, addHabit, dispatch } = useApp();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [emoji, setEmoji] = useState('🌿');
  const [frequency, setFrequency] = useState<HabitFrequency>('daily');
  const today = todayISO();

  function submit(e: any) {
    e.preventDefault();
    if (!title.trim()) return;
    addHabit({ title: title.trim(), emoji, frequency });
    setTitle('');
    setOpen(false);
  }

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[var(--color-bark)]">🌿 Your Cozy Habits</h1>
            <p className="text-[var(--color-bark)] opacity-70 mt-1">
              Tend them gently. Streaks bloom over time.
            </p>
          </div>
          {!open && (
            <Button onClick={() => setOpen(true)}>
              <Plus size={18} /> New habit
            </Button>
          )}
        </div>
        {open && (
          <form onSubmit={submit} className="mt-4 space-y-3 animate-pop-in">
            <input
              autoFocus
              value={title}
              onChange={(e: any) => setTitle(e.target.value)}
              placeholder="e.g. Drink water, Read 10 pages"
              className="w-full bg-transparent border-b-2 border-[#e6d6b8] focus:border-[var(--color-moss)] outline-none py-2 text-lg font-medium text-[var(--color-bark)]"
            />
            <div className="flex flex-wrap gap-2">
              {emojiChoices.map((em) => (
                <button
                  type="button"
                  key={em}
                  onClick={() => setEmoji(em)}
                  className={`w-10 h-10 rounded-full text-xl flex items-center justify-center transition-all ${
                    emoji === em ? 'bg-[var(--color-moss)] scale-110' : 'bg-[var(--color-cream-deep)] hover:bg-[#ecddb8]'
                  }`}
                >
                  {em}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              {(['daily', 'weekly', 'monthly'] as HabitFrequency[]).map((f) => (
                <button
                  type="button"
                  key={f}
                  onClick={() => setFrequency(f)}
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    frequency === f
                      ? 'bg-[var(--color-moss)] text-white'
                      : 'bg-[var(--color-cream-deep)] text-[var(--color-bark)]'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
            <div className="flex gap-2 justify-end">
              <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Plant habit</Button>
            </div>
          </form>
        )}
      </Card>

      <div className="grid sm:grid-cols-2 gap-4">
        {state.habits.length === 0 && (
          <Card className="sm:col-span-2">
            <div className="py-10 text-center text-[var(--color-bark)] opacity-70">
              <div className="text-5xl mb-2">🌱</div>
              No habits yet. Plant one above — even the smallest seed grows.
            </div>
          </Card>
        )}
        {state.habits.map((h) => {
          const doneToday = h.lastCompletedDate === today;
          return (
            <Card key={h.id} className="flex items-center gap-4 group">
              <button
                onClick={() => dispatch({ type: 'CHECK_HABIT', id: h.id })}
                disabled={doneToday}
                className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl transition-all flex-shrink-0 ${
                  doneToday
                    ? 'bg-[var(--color-moss)] text-white'
                    : 'bg-[var(--color-cream-deep)] hover:bg-[#ecddb8] hover:scale-105'
                }`}
              >
                {h.emoji}
              </button>
              <div className="flex-1">
                <div className="font-bold text-[var(--color-bark)] text-lg">{h.title}</div>
                <div className="text-xs text-[var(--color-bark)] opacity-70 uppercase tracking-wider">
                  {h.frequency}
                </div>
                <div className="flex gap-3 mt-2 text-sm">
                  <span className="flex items-center gap-1 text-[var(--color-berry)] font-semibold">
                    <Flame size={14} /> {h.streak}
                  </span>
                  <span className="text-[var(--color-bark)] opacity-70">Best: {h.bestStreak}</span>
                  <span className="text-[var(--color-bark)] opacity-70">Total: {h.history.length}</span>
                </div>
              </div>
              <button
                onClick={() => dispatch({ type: 'DELETE_HABIT', id: h.id })}
                className="opacity-0 group-hover:opacity-60 hover:opacity-100 transition-opacity text-[var(--color-bark)]"
                aria-label="Delete habit"
              >
                <Trash2 size={16} />
              </button>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
