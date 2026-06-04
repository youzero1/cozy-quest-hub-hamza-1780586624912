import { Check, Trash2, Calendar, Sparkles } from 'lucide-react';
import type { Task } from '@/types';
import { useApp } from '@/hooks/useAppState';
import { addDays, formatFriendlyDate, todayISO } from '@/lib/utils';
import { cn } from '@/lib/utils';

type Props = { task: Task };

export default function TaskItem({ task }: Props) {
  const { dispatch } = useApp();
  const today = todayISO();
  const finalDate = task.targetDate ? addDays(task.targetDate, task.graceDays) : undefined;

  let status: 'upcoming' | 'today' | 'grace' | 'overdue' | 'done' = 'upcoming';
  if (task.completed) status = 'done';
  else if (task.targetDate) {
    if (today < task.targetDate) status = 'upcoming';
    else if (today === task.targetDate) status = 'today';
    else if (finalDate && today <= finalDate) status = 'grace';
    else status = 'overdue';
  }

  const statusLabel: Record<string, { text: string; color: string }> = {
    upcoming: { text: 'Ahead of time', color: 'text-[var(--color-moss-deep)] bg-[#e6f0d8]' },
    today: { text: 'Due today', color: 'text-[var(--color-acorn-deep)] bg-[#f8e8c8]' },
    grace: { text: 'Grace window', color: 'text-[var(--color-berry)] bg-[#fbe2e7]' },
    overdue: { text: 'A little late — still cozy', color: 'text-[#8a6a3a] bg-[#f0e1c2]' },
    done: { text: 'Complete', color: 'text-white bg-[var(--color-moss)]' },
  };

  const questEmoji = task.questType === 'epic' ? '⚔️' : task.questType === 'weekly' ? '🌼' : '🌱';

  return (
    <div
      className={cn(
        'cozy-card rounded-2xl p-4 flex items-start gap-3 group',
        task.completed && 'opacity-70',
      )}
    >
      <button
        onClick={() => !task.completed && dispatch({ type: 'COMPLETE_TASK', id: task.id })}
        className={cn(
          'mt-1 w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all flex-shrink-0',
          task.completed
            ? 'bg-[var(--color-moss)] border-[var(--color-moss)] text-white'
            : 'border-[var(--color-moss)] hover:bg-[#e6f0d8]',
        )}
        aria-label="Complete task"
      >
        {task.completed && <Check size={16} />}
      </button>

      <div className="flex-1 min-w-0">
        <div className="flex items-start gap-2">
          <span className="text-lg">{questEmoji}</span>
          <div className="flex-1">
            <div
              className={cn(
                'font-semibold text-[var(--color-bark)]',
                task.completed && 'line-through opacity-60',
              )}
            >
              {task.title}
            </div>
            {task.notes && (
              <div className="text-sm text-[var(--color-bark)] opacity-70 mt-0.5">{task.notes}</div>
            )}
            <div className="flex flex-wrap items-center gap-2 mt-2">
              <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium', statusLabel[status].color)}>
                {statusLabel[status].text}
              </span>
              {task.targetDate && (
                <span className="text-xs flex items-center gap-1 text-[var(--color-bark)] opacity-70">
                  <Calendar size={12} />
                  {formatFriendlyDate(task.targetDate)}
                  {task.graceDays > 0 && (
                    <span className="opacity-70">→ {formatFriendlyDate(finalDate)}</span>
                  )}
                </span>
              )}
              <span className="text-xs flex items-center gap-1 text-[var(--color-acorn-deep)]">
                <Sparkles size={12} />
                +{task.xpReward} XP · +{task.coinReward}🌰
              </span>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={() => dispatch({ type: 'DELETE_TASK', id: task.id })}
        className="opacity-0 group-hover:opacity-60 hover:opacity-100 transition-opacity text-[var(--color-bark)]"
        aria-label="Delete task"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}
