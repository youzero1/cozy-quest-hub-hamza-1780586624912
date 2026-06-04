import { clsx, type ClassValue } from 'clsx';

export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

export function todayISO(): string {
  const d = new Date();
  return d.toISOString().slice(0, 10);
}

export function daysBetween(a: string, b: string): number {
  const da = new Date(a).getTime();
  const db = new Date(b).getTime();
  return Math.round((db - da) / (1000 * 60 * 60 * 24));
}

export function addDays(iso: string, days: number): string {
  const d = new Date(iso);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export function formatFriendlyDate(iso?: string): string {
  if (!iso) return 'No deadline';
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

export function xpForLevel(level: number): number {
  return 100 + (level - 1) * 50;
}

export function levelFromTotalXP(totalXP: number): { level: number; intoLevel: number; needed: number } {
  let level = 1;
  let remaining = totalXP;
  while (remaining >= xpForLevel(level)) {
    remaining -= xpForLevel(level);
    level += 1;
  }
  return { level, intoLevel: remaining, needed: xpForLevel(level) };
}

export function uid(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

export const encouragements: string[] = [
  'You made progress today.',
  'Every little step counts.',
  'Your future self appreciates this.',
  'Welcome back. We missed you.',
  'Soft progress is still progress.',
  'Be kind to yourself today.',
  'Tiny steps, mighty journey.',
  'You showed up — that matters.',
];

export function pickEncouragement(seed?: number): string {
  const i = (seed ?? Date.now()) % encouragements.length;
  return encouragements[Math.abs(i)];
}
