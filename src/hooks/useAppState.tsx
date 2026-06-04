import { createContext, useContext, useEffect, useMemo, useReducer, type ReactNode } from 'react';
import type { AppState, Task, Habit, Project, Mood, Avatar } from '@/types';
import { createInitialState } from '@/lib/initialState';
import { loadState, saveState } from '@/lib/storage';
import { addDays, levelFromTotalXP, todayISO, uid } from '@/lib/utils';

type Action =
  | { type: 'ADD_TASK'; task: Task }
  | { type: 'COMPLETE_TASK'; id: string }
  | { type: 'DELETE_TASK'; id: string }
  | { type: 'ADD_PROJECT'; project: Project }
  | { type: 'DELETE_PROJECT'; id: string }
  | { type: 'ADD_HABIT'; habit: Habit }
  | { type: 'CHECK_HABIT'; id: string }
  | { type: 'DELETE_HABIT'; id: string }
  | { type: 'DAILY_CHECKIN' }
  | { type: 'BUY_ITEM'; id: string }
  | { type: 'UPDATE_AVATAR'; avatar: Partial<Avatar> }
  | { type: 'SET_MOOD'; mood: Mood }
  | { type: 'RESET' };

function computeTaskCompletionRewards(task: Task): { xp: number; coins: number; state: Task['completionState'] } {
  const today = todayISO();
  if (!task.targetDate) {
    return { xp: task.xpReward, coins: task.coinReward, state: 'ontime' };
  }
  const target = task.targetDate;
  const final = addDays(target, task.graceDays);
  if (today < target) {
    return { xp: Math.round(task.xpReward * 1.5), coins: Math.round(task.coinReward * 1.5), state: 'early' };
  }
  if (today === target) {
    return { xp: task.xpReward, coins: task.coinReward, state: 'ontime' };
  }
  if (today <= final) {
    return { xp: Math.round(task.xpReward * 0.6), coins: Math.round(task.coinReward * 0.6), state: 'grace' };
  }
  return { xp: Math.max(1, Math.round(task.xpReward * 0.25)), coins: Math.max(1, Math.round(task.coinReward * 0.25)), state: 'missed' };
}

function checkAchievements(state: AppState, completedCount: number): AppState {
  const updated = state.achievements.map((a) => {
    if (a.unlocked) return a;
    if (a.id === 'first-task' && completedCount >= 1) return { ...a, unlocked: true, unlockedAt: todayISO() };
    if (a.id === 'ten-tasks' && completedCount >= 10) return { ...a, unlocked: true, unlockedAt: todayISO() };
    if (a.id === 'hundred-tasks' && completedCount >= 100) return { ...a, unlocked: true, unlockedAt: todayISO() };
    if (a.id === 'streak-7' && state.streak >= 7) return { ...a, unlocked: true, unlockedAt: todayISO() };
    if (a.id === 'streak-30' && state.streak >= 30) return { ...a, unlocked: true, unlockedAt: todayISO() };
    if (a.id === 'streak-100' && state.streak >= 100) return { ...a, unlocked: true, unlockedAt: todayISO() };
    return a;
  });
  return { ...state, achievements: updated };
}

function unlockAreasForLevel(state: AppState): AppState {
  let didUnlock = false;
  const areas = state.areas.map((a) => {
    if (!a.unlocked && state.level >= a.unlockLevel) {
      didUnlock = true;
      return { ...a, unlocked: true };
    }
    return a;
  });
  let achievements = state.achievements;
  if (didUnlock) {
    achievements = achievements.map((a) =>
      a.id === 'unlock-area' && !a.unlocked ? { ...a, unlocked: true, unlockedAt: todayISO() } : a,
    );
  }
  return { ...state, areas, achievements };
}

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'ADD_TASK':
      return { ...state, tasks: [action.task, ...state.tasks] };
    case 'COMPLETE_TASK': {
      const task = state.tasks.find((t) => t.id === action.id);
      if (!task || task.completed) return state;
      const reward = computeTaskCompletionRewards(task);
      const tasks = state.tasks.map((t) =>
        t.id === action.id
          ? { ...t, completed: true, completedAt: todayISO(), completionState: reward.state }
          : t,
      );
      const newXP = state.xp + reward.xp;
      const lv = levelFromTotalXP(newXP);
      const completedCount = tasks.filter((t) => t.completed).length;
      let next: AppState = {
        ...state,
        tasks,
        xp: newXP,
        level: lv.level,
        coins: state.coins + reward.coins,
        mood: 'happy',
      };
      next = unlockAreasForLevel(next);
      next = checkAchievements(next, completedCount);
      return next;
    }
    case 'DELETE_TASK':
      return { ...state, tasks: state.tasks.filter((t) => t.id !== action.id) };
    case 'ADD_PROJECT':
      return { ...state, projects: [action.project, ...state.projects] };
    case 'DELETE_PROJECT':
      return {
        ...state,
        projects: state.projects.filter((p) => p.id !== action.id),
        tasks: state.tasks.map((t) => (t.projectId === action.id ? { ...t, projectId: undefined } : t)),
      };
    case 'ADD_HABIT':
      return { ...state, habits: [action.habit, ...state.habits] };
    case 'CHECK_HABIT': {
      const today = todayISO();
      const habits = state.habits.map((h) => {
        if (h.id !== action.id) return h;
        if (h.lastCompletedDate === today) return h;
        const yesterday = addDays(today, -1);
        const newStreak = h.lastCompletedDate === yesterday ? h.streak + 1 : 1;
        return {
          ...h,
          lastCompletedDate: today,
          streak: newStreak,
          bestStreak: Math.max(h.bestStreak, newStreak),
          history: [...h.history, today],
        };
      });
      const xpGain = 15;
      const coinGain = 4;
      const newXP = state.xp + xpGain;
      const lv = levelFromTotalXP(newXP);
      let next: AppState = {
        ...state,
        habits,
        xp: newXP,
        level: lv.level,
        coins: state.coins + coinGain,
        mood: 'proud',
      };
      next = unlockAreasForLevel(next);
      return next;
    }
    case 'DELETE_HABIT':
      return { ...state, habits: state.habits.filter((h) => h.id !== action.id) };
    case 'DAILY_CHECKIN': {
      const today = todayISO();
      if (state.lastCheckIn === today) return state;
      const yesterday = addDays(today, -1);
      const newStreak = state.lastCheckIn === yesterday ? state.streak + 1 : 1;
      let next: AppState = {
        ...state,
        lastCheckIn: today,
        streak: newStreak,
        coins: state.coins + 5,
        xp: state.xp + 10,
        mood: 'excited',
      };
      const lv = levelFromTotalXP(next.xp);
      next = { ...next, level: lv.level };
      next = unlockAreasForLevel(next);
      next = checkAchievements(next, next.tasks.filter((t) => t.completed).length);
      return next;
    }
    case 'BUY_ITEM': {
      const item = state.shop.find((s) => s.id === action.id);
      if (!item || item.owned || state.coins < item.price) return state;
      const shop = state.shop.map((s) => (s.id === action.id ? { ...s, owned: true } : s));
      const achievements = state.achievements.map((a) =>
        a.id === 'decorate' && !a.unlocked ? { ...a, unlocked: true, unlockedAt: todayISO() } : a,
      );
      return { ...state, shop, coins: state.coins - item.price, achievements, mood: 'excited' };
    }
    case 'UPDATE_AVATAR':
      return { ...state, avatar: { ...state.avatar, ...action.avatar } };
    case 'SET_MOOD':
      return { ...state, mood: action.mood };
    case 'RESET':
      return createInitialState();
    default:
      return state;
  }
}

type Ctx = {
  state: AppState;
  dispatch: React.Dispatch<Action>;
  addTask: (partial: Partial<Task> & { title: string }) => void;
  addHabit: (partial: Partial<Habit> & { title: string }) => void;
  addProject: (partial: Partial<Project> & { title: string }) => void;
};

const AppContext = createContext<Ctx | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, () => {
    const saved = loadState<AppState>();
    return saved ?? createInitialState();
  });

  useEffect(() => {
    saveState(state);
  }, [state]);

  const value = useMemo<Ctx>(
    () => ({
      state,
      dispatch,
      addTask: (partial) => {
        const today = todayISO();
        const task: Task = {
          id: uid(),
          title: partial.title,
          notes: partial.notes,
          questType: partial.questType ?? 'daily',
          targetDate: partial.targetDate ?? today,
          graceDays: partial.graceDays ?? 2,
          completed: false,
          completionState: 'pending',
          xpReward: partial.xpReward ?? (partial.questType === 'epic' ? 60 : partial.questType === 'weekly' ? 25 : 12),
          coinReward: partial.coinReward ?? (partial.questType === 'epic' ? 20 : partial.questType === 'weekly' ? 8 : 4),
          projectId: partial.projectId,
          createdAt: today,
        };
        dispatch({ type: 'ADD_TASK', task });
      },
      addHabit: (partial) => {
        const today = todayISO();
        const habit: Habit = {
          id: uid(),
          title: partial.title,
          emoji: partial.emoji ?? '🌿',
          frequency: partial.frequency ?? 'daily',
          streak: 0,
          bestStreak: 0,
          history: [],
          createdAt: today,
        };
        dispatch({ type: 'ADD_HABIT', habit });
      },
      addProject: (partial) => {
        const today = todayISO();
        const project: Project = {
          id: uid(),
          title: partial.title,
          description: partial.description ?? '',
          emoji: partial.emoji ?? '🌟',
          color: partial.color ?? '#c98a3a',
          createdAt: today,
        };
        dispatch({ type: 'ADD_PROJECT', project });
      },
    }),
    [state],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): Ctx {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
