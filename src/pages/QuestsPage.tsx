import { useMemo, useState } from 'react';
import { useApp } from '@/hooks/useAppState';
import Card from '@/components/Card';
import TaskItem from '@/components/TaskItem';
import AddTaskForm from '@/components/AddTaskForm';
import type { QuestType } from '@/types';
import { cn } from '@/lib/utils';

export default function QuestsPage() {
  const { state } = useApp();
  const [filter, setFilter] = useState<'all' | QuestType>('all');
  const [showDone, setShowDone] = useState(false);

  const filtered = useMemo(() => {
    return state.tasks.filter((t) => {
      if (!showDone && t.completed) return false;
      if (filter !== 'all' && t.questType !== filter) return false;
      return true;
    });
  }, [state.tasks, filter, showDone]);

  const counts = useMemo(
    () => ({
      all: state.tasks.filter((t) => !t.completed).length,
      daily: state.tasks.filter((t) => !t.completed && t.questType === 'daily').length,
      weekly: state.tasks.filter((t) => !t.completed && t.questType === 'weekly').length,
      epic: state.tasks.filter((t) => !t.completed && t.questType === 'epic').length,
    }),
    [state.tasks],
  );

  const tabs: { id: 'all' | QuestType; label: string; emoji: string; count: number }[] = [
    { id: 'all', label: 'All', emoji: '🌳', count: counts.all },
    { id: 'daily', label: 'Daily', emoji: '🌱', count: counts.daily },
    { id: 'weekly', label: 'Weekly', emoji: '🌼', count: counts.weekly },
    { id: 'epic', label: 'Epic', emoji: '⚔️', count: counts.epic },
  ];

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[var(--color-bark)]">🗒️ Your Quest Log</h1>
            <p className="text-[var(--color-bark)] opacity-70 mt-1">
              Every quest is a little seed. Plant when you're ready.
            </p>
          </div>
          <AddTaskForm />
        </div>
      </Card>

      <div className="flex flex-wrap gap-2 items-center">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setFilter(t.id)}
            className={cn(
              'px-4 py-2 rounded-full font-semibold text-sm transition-all',
              filter === t.id
                ? 'bg-[var(--color-moss)] text-white shadow-md'
                : 'bg-[var(--color-cream-deep)] text-[var(--color-bark)] hover:bg-[#ecddb8]',
            )}
          >
            <span className="mr-1">{t.emoji}</span>
            {t.label}
            <span className="ml-2 opacity-70 text-xs">{t.count}</span>
          </button>
        ))}
        <div className="flex-1" />
        <label className="text-sm flex items-center gap-2 text-[var(--color-bark)]">
          <input type="checkbox" checked={showDone} onChange={(e: any) => setShowDone(e.target.checked)} />
          Show completed
        </label>
      </div>

      <div className="space-y-2">
        {filtered.length === 0 ? (
          <Card>
            <div className="py-10 text-center text-[var(--color-bark)] opacity-70">
              <div className="text-5xl mb-2">🍃</div>
              The meadow is calm here. Plant a new quest above.
            </div>
          </Card>
        ) : (
          filtered.map((task) => <TaskItem key={task.id} task={task} />)
        )}
      </div>
    </div>
  );
}
