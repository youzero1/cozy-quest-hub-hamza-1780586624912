import { useMemo } from 'react';
import { useApp } from '@/hooks/useAppState';
import AvatarView from '@/components/Avatar';
import Card from '@/components/Card';
import Button from '@/components/Button';
import TaskItem from '@/components/TaskItem';
import { levelFromTotalXP, pickEncouragement, todayISO } from '@/lib/utils';
import { Sparkles, Sun } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function HomePage() {
  const { state, dispatch } = useApp();
  const today = todayISO();
  const lv = levelFromTotalXP(state.xp);
  const pct = Math.min(100, Math.round((lv.intoLevel / lv.needed) * 100));

  const todaysTasks = useMemo(
    () => state.tasks.filter((t) => !t.completed && (!t.targetDate || t.targetDate <= today)).slice(0, 4),
    [state.tasks, today],
  );

  const todayHabits = useMemo(
    () => state.habits.filter((h) => h.lastCompletedDate !== today).slice(0, 3),
    [state.habits, today],
  );

  const message = useMemo(() => {
    if (state.lastCheckIn !== today) return 'Welcome back. We missed you.';
    if (state.streak >= 7) return 'A whole cozy week — beautifully done.';
    if (todaysTasks.length === 0) return 'Your garden is quiet today. Rest is also progress.';
    return pickEncouragement();
  }, [state.lastCheckIn, state.streak, today, todaysTasks.length]);

  const canCheckIn = state.lastCheckIn !== today;

  return (
    <div className="space-y-6">
      <Card className="relative overflow-hidden">
        <div className="absolute top-2 right-2 text-3xl animate-drift opacity-60">☁️</div>
        <div className="absolute top-10 right-20 text-2xl animate-float-slow opacity-50">☁️</div>
        <div className="flex flex-col md:flex-row gap-6 items-center">
          <div className="flex-shrink-0">
            <AvatarView avatar={state.avatar} mood={state.mood} size={160} />
          </div>
          <div className="flex-1 text-center md:text-left">
            <div className="text-sm uppercase tracking-wider text-[var(--color-moss-deep)] font-semibold flex items-center justify-center md:justify-start gap-2">
              <Sun size={16} /> Hello, friend
            </div>
            <h1 className="text-3xl font-bold text-[var(--color-bark)] mt-1">{message}</h1>
            <p className="text-[var(--color-bark)] opacity-70 mt-2">
              {state.avatar.name} is at level {lv.level}. {lv.needed - lv.intoLevel} XP until the next petal.
            </p>
            <div className="mt-4 max-w-md mx-auto md:mx-0">
              <div className="flex justify-between text-xs text-[var(--color-bark)] opacity-70 mb-1">
                <span>Level {lv.level}</span>
                <span>{lv.intoLevel}/{lv.needed} XP</span>
              </div>
              <div className="h-3 rounded-full bg-[#f0e1c2] overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[var(--color-moss)] via-[var(--color-leaf)] to-[var(--color-sun)] transition-all"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 justify-center md:justify-start">
              <Button
                disabled={!canCheckIn}
                onClick={() => dispatch({ type: 'DAILY_CHECKIN' })}
                variant="primary"
              >
                <Sparkles size={16} />
                {canCheckIn ? 'Daily check-in (+10 XP · +5🌰)' : `Checked in · streak ${state.streak}🔥`}
              </Button>
              <Link to="/quests">
                <Button variant="soft">See all quests</Button>
              </Link>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-[var(--color-bark)] text-lg">🌱 Today's quests</h2>
            <Link to="/quests" className="text-sm text-[var(--color-moss-deep)] font-semibold hover:underline">
              View all
            </Link>
          </div>
          {todaysTasks.length === 0 ? (
            <div className="text-[var(--color-bark)] opacity-70 text-sm py-6 text-center">
              Nothing pressing. Pour yourself a cup of tea. ☕
            </div>
          ) : (
            <div className="space-y-2">
              {todaysTasks.map((t) => (
                <TaskItem key={t.id} task={t} />
              ))}
            </div>
          )}
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-[var(--color-bark)] text-lg">🌿 Gentle habits</h2>
            <Link to="/habits" className="text-sm text-[var(--color-moss-deep)] font-semibold hover:underline">
              View all
            </Link>
          </div>
          {todayHabits.length === 0 ? (
            <div className="text-[var(--color-bark)] opacity-70 text-sm py-6 text-center">
              All habits tended for today. Lovely work. 🌷
            </div>
          ) : (
            <div className="space-y-2">
              {todayHabits.map((h) => (
                <div
                  key={h.id}
                  className="flex items-center gap-3 p-3 rounded-2xl bg-[var(--color-cream-deep)]"
                >
                  <button
                    onClick={() => dispatch({ type: 'CHECK_HABIT', id: h.id })}
                    className="w-9 h-9 rounded-full bg-white border-2 border-[var(--color-moss)] hover:bg-[#e6f0d8] flex items-center justify-center text-lg transition-all"
                    aria-label="Tend habit"
                  >
                    {h.emoji}
                  </button>
                  <div className="flex-1">
                    <div className="font-semibold text-[var(--color-bark)]">{h.title}</div>
                    <div className="text-xs text-[var(--color-bark)] opacity-70">
                      streak {h.streak} · best {h.bestStreak}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      <Card>
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-bold text-[var(--color-bark)] text-lg">🌸 Seasonal moment</h2>
          <span className="text-xs text-[var(--color-bark)] opacity-70">A gentle little event</span>
        </div>
        <div className="flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-br from-[#fbe2e7] to-[#f8e8c8]">
          <div className="text-5xl animate-bounce-soft">🌸</div>
          <div>
            <div className="font-bold text-[var(--color-bark)]">Spring Blossom Festival</div>
            <div className="text-sm text-[var(--color-bark)] opacity-80">
              Complete any 3 daily quests this week to receive a blossom hat. No pressure — flowers always wait.
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
