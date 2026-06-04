export type QuestType = 'daily' | 'weekly' | 'epic';
export type HabitFrequency = 'daily' | 'weekly' | 'monthly';
export type Mood = 'calm' | 'happy' | 'excited' | 'proud' | 'sleepy';

export type Avatar = {
  name: string;
  bodyType: 'round' | 'tall' | 'small';
  hairStyle: 'short' | 'long' | 'curly' | 'bun' | 'hat';
  hairColor: string;
  skinTone: string;
  outfitColor: string;
  accessory: 'none' | 'glasses' | 'flower' | 'scarf';
};

export type Task = {
  id: string;
  title: string;
  notes?: string;
  questType: QuestType;
  targetDate?: string;
  graceDays: number;
  completed: boolean;
  completedAt?: string;
  completionState: 'pending' | 'early' | 'ontime' | 'grace' | 'missed';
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

export type Habit = {
  id: string;
  title: string;
  emoji: string;
  frequency: HabitFrequency;
  streak: number;
  bestStreak: number;
  lastCompletedDate?: string;
  history: string[];
  createdAt: string;
};

export type Area = {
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
  lastCheckIn?: string;
  mood: Mood;
  tasks: Task[];
  projects: Project[];
  habits: Habit[];
  areas: Area[];
  achievements: Achievement[];
  shop: ShopItem[];
};
