export type QuestType = 'daily' | 'weekly' | 'epic';
export type CompletionState = 'pending' | 'early' | 'ontime' | 'grace' | 'missed';

export type Task = {
  id: string;
  title: string;
  notes?: string;
  questType: QuestType;
  targetDate?: string; // ISO date
  graceDays: number;
  completed: boolean;
  completedAt?: string;
  completionState: CompletionState;
  xpReward: number;
  coinReward: number;
  projectId?: string;
  createdAt: string;
};

export type Project = {
  id: string;
  title: string;
  description: string;
  emoji: string;
  color: string;
  createdAt: string;
};

export type HabitFrequency = 'daily' | 'weekly' | 'monthly';

export type Habit = {
  id: string;
  title: string;
  emoji: string;
  frequency: HabitFrequency;
  streak: number;
  bestStreak: number;
  lastCompletedDate?: string; // YYYY-MM-DD
  history: string[]; // list of YYYY-MM-DD
  createdAt: string;
};

export type Mood = 'happy' | 'excited' | 'sleepy' | 'proud' | 'encouraging' | 'calm';

export type Avatar = {
  name: string;
  bodyType: 'round' | 'tall' | 'small';
  hairStyle: 'short' | 'long' | 'curly' | 'bun' | 'hat';
  hairColor: string;
  skinTone: string;
  outfitColor: string;
  accessory: 'none' | 'glasses' | 'flower' | 'scarf';
};

export type WorldArea = {
  id: string;
  name: string;
  emoji: string;
  description: string;
  unlockLevel: number;
  unlocked: boolean;
};

export type Achievement = {
  id: string;
  title: string;
  description: string;
  emoji: string;
  category: 'productivity' | 'consistency' | 'exploration';
  unlocked: boolean;
  unlockedAt?: string;
};

export type ShopItem = {
  id: string;
  name: string;
  emoji: string;
  category: 'clothing' | 'accessory' | 'room';
  price: number;
  owned: boolean;
};

export type AppState = {
  avatar: Avatar;
  xp: number;
  level: number;
  coins: number;
  streak: number;
  lastCheckIn?: string; // YYYY-MM-DD
  tasks: Task[];
  projects: Project[];
  habits: Habit[];
  areas: WorldArea[];
  achievements: Achievement[];
  shop: ShopItem[];
  mood: Mood;
};
