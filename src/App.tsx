import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from '@/components/Layout';
import HomePage from '@/pages/HomePage';
import QuestsPage from '@/pages/QuestsPage';
import HabitsPage from '@/pages/HabitsPage';
import WorldPage from '@/pages/WorldPage';
import ShopPage from '@/pages/ShopPage';
import { AppProvider } from '@/hooks/useAppState';
import { useApp } from '@/hooks/useAppState';
import AvatarView from '@/components/Avatar';
import Card from '@/components/Card';
import Button from '@/components/Button';
import { cn, levelFromTotalXP } from '@/lib/utils';
import { useState } from 'react';
import type { Avatar, Mood } from '@/types';

function AchievementsPage() {
  const { state } = useApp();
  const unlocked = state.achievements.filter((a) => a.unlocked).length;
  return (
    <div className="space-y-6">
      <Card>
        <h1 className="text-2xl font-bold text-[var(--color-bark)]">🏅 Badges</h1>
        <p className="text-[var(--color-bark)] opacity-70 mt-1">
          {unlocked} of {state.achievements.length} bloomed. Each one is a small celebration.
        </p>
      </Card>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {state.achievements.map((a) => (
          <Card key={a.id} className={cn(!a.unlocked && 'opacity-60')}>
            <div className="flex items-start gap-3">
              <div className="text-4xl">{a.emoji}</div>
              <div className="flex-1">
                <div className="font-bold text-[var(--color-bark)]">{a.title}</div>
                <div className="text-sm text-[var(--color-bark)] opacity-70">{a.description}</div>
                <div className="text-xs mt-2 uppercase tracking-wider">
                  {a.unlocked ? (
                    <span className="text-[var(--color-moss-deep)] font-semibold">✨ Unlocked</span>
                  ) : (
                    <span className="text-[var(--color-bark)] opacity-60">Locked · {a.category}</span>
                  )}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function StatsPage() {
  const { state } = useApp();
  const lv = levelFromTotalXP(state.xp);
  const completed = state.tasks.filter((t) => t.completed).length;
  const habitTotal = state.habits.reduce((s, h) => s + h.history.length, 0);
  const owned = state.shop.filter((s) => s.owned).length;

  const stats = [
    { label: 'Level', value: lv.level, emoji: '🌟' },
    { label: 'Total XP', value: state.xp, emoji: '✨' },
    { label: 'Acorns', value: state.coins, emoji: '🌰' },
    { label: 'Streak', value: state.streak, emoji: '🔥' },
    { label: 'Quests done', value: completed, emoji: '🌳' },
    { label: 'Habit checks', value: habitTotal, emoji: '🌿' },
    { label: 'Items owned', value: owned, emoji: '🛍️' },
    { label: 'Areas unlocked', value: state.areas.filter((a) => a.unlocked).length, emoji: '🗺️' },
  ];

  return (
    <div className="space-y-6">
      <Card>
        <h1 className="text-2xl font-bold text-[var(--color-bark)]">🌷 Your Garden</h1>
        <p className="text-[var(--color-bark)] opacity-70 mt-1">A quiet look at how you've grown.</p>
      </Card>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {stats.map((s) => (
          <Card key={s.label} className="text-center">
            <div className="text-3xl mb-1">{s.emoji}</div>
            <div className="text-2xl font-bold text-[var(--color-bark)]">{s.value}</div>
            <div className="text-xs text-[var(--color-bark)] opacity-70 uppercase tracking-wider">{s.label}</div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function CharacterPage() {
  const { state, dispatch } = useApp();
  const [name, setName] = useState(state.avatar.name);

  const update = (patch: Partial<Avatar>) => dispatch({ type: 'UPDATE_AVATAR', avatar: patch });

  const hairStyles: Avatar['hairStyle'][] = ['short', 'long', 'curly', 'bun', 'hat'];
  const bodyTypes: Avatar['bodyType'][] = ['round', 'tall', 'small'];
  const accessories: Avatar['accessory'][] = ['none', 'glasses', 'flower', 'scarf'];
  const skinTones = ['#f1c9a5', '#e0a878', '#c08458', '#8a5a3b', '#fadcc0'];
  const hairColors = ['#2b1f15', '#6b4f3a', '#c98a3a', '#d96a7a', '#c9b8e8', '#f4c75c'];
  const outfitColors = ['#7fa86b', '#c98a3a', '#d96a7a', '#a8d8ea', '#c9b8e8', '#f4c75c'];
  const moods: Mood[] = ['calm', 'happy', 'excited', 'proud', 'sleepy'];

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex flex-col md:flex-row gap-6 items-center">
          <AvatarView avatar={state.avatar} mood={state.mood} size={180} />
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-[var(--color-bark)]">Your Cozy Companion</h1>
            <p className="text-[var(--color-bark)] opacity-70 mt-1">Style your character to feel like home.</p>
            <div className="mt-3">
              <label className="text-sm font-semibold text-[var(--color-bark)]">Name</label>
              <input
                value={name}
                onChange={(e: any) => setName(e.target.value)}
                onBlur={() => update({ name: name.trim() || 'Acorn' })}
                className="block mt-1 bg-[var(--color-cream-deep)] rounded-xl px-3 py-2 outline-none border-2 border-transparent focus:border-[var(--color-moss)]"
              />
            </div>
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="font-bold text-[var(--color-bark)] mb-3">Mood</h2>
        <div className="flex flex-wrap gap-2">
          {moods.map((m) => (
            <Button
              key={m}
              variant={state.mood === m ? 'primary' : 'soft'}
              onClick={() => dispatch({ type: 'SET_MOOD', mood: m })}
            >
              {m}
            </Button>
          ))}
        </div>
      </Card>

      <Card>
        <h2 className="font-bold text-[var(--color-bark)] mb-3">Body</h2>
        <div className="flex flex-wrap gap-2">
          {bodyTypes.map((b) => (
            <Button
              key={b}
              variant={state.avatar.bodyType === b ? 'primary' : 'soft'}
              onClick={() => update({ bodyType: b })}
            >
              {b}
            </Button>
          ))}
        </div>
      </Card>

      <Card>
        <h2 className="font-bold text-[var(--color-bark)] mb-3">Hair</h2>
        <div className="flex flex-wrap gap-2 mb-3">
          {hairStyles.map((h) => (
            <Button
              key={h}
              variant={state.avatar.hairStyle === h ? 'primary' : 'soft'}
              onClick={() => update({ hairStyle: h })}
            >
              {h}
            </Button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {hairColors.map((c) => (
            <button
              key={c}
              onClick={() => update({ hairColor: c })}
              className={cn(
                'w-10 h-10 rounded-full border-4 transition-all',
                state.avatar.hairColor === c ? 'border-[var(--color-moss)] scale-110' : 'border-white',
              )}
              style={{ background: c }}
              aria-label={`hair ${c}`}
            />
          ))}
        </div>
      </Card>

      <Card>
        <h2 className="font-bold text-[var(--color-bark)] mb-3">Skin</h2>
        <div className="flex flex-wrap gap-2">
          {skinTones.map((c) => (
            <button
              key={c}
              onClick={() => update({ skinTone: c })}
              className={cn(
                'w-10 h-10 rounded-full border-4 transition-all',
                state.avatar.skinTone === c ? 'border-[var(--color-moss)] scale-110' : 'border-white',
              )}
              style={{ background: c }}
              aria-label={`skin ${c}`}
            />
          ))}
        </div>
      </Card>

      <Card>
        <h2 className="font-bold text-[var(--color-bark)] mb-3">Outfit color</h2>
        <div className="flex flex-wrap gap-2">
          {outfitColors.map((c) => (
            <button
              key={c}
              onClick={() => update({ outfitColor: c })}
              className={cn(
                'w-10 h-10 rounded-full border-4 transition-all',
                state.avatar.outfitColor === c ? 'border-[var(--color-moss)] scale-110' : 'border-white',
              )}
              style={{ background: c }}
              aria-label={`outfit ${c}`}
            />
          ))}
        </div>
      </Card>

      <Card>
        <h2 className="font-bold text-[var(--color-bark)] mb-3">Accessory</h2>
        <div className="flex flex-wrap gap-2">
          {accessories.map((a) => (
            <Button
              key={a}
              variant={state.avatar.accessory === a ? 'primary' : 'soft'}
              onClick={() => update({ accessory: a })}
            >
              {a}
            </Button>
          ))}
        </div>
      </Card>

      <Card>
        <h2 className="font-bold text-[var(--color-bark)] mb-3">Reset</h2>
        <p className="text-sm text-[var(--color-bark)] opacity-70 mb-3">
          Starting fresh is also a kind choice. This clears all progress.
        </p>
        <Button
          variant="berry"
          onClick={() => {
            if (confirm('Reset all CozyQuest progress? This cannot be undone.')) {
              dispatch({ type: 'RESET' });
            }
          }}
        >
          Reset everything
        </Button>
      </Card>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/quests" element={<QuestsPage />} />
          <Route path="/habits" element={<HabitsPage />} />
          <Route path="/world" element={<WorldPage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/achievements" element={<AchievementsPage />} />
          <Route path="/stats" element={<StatsPage />} />
          <Route path="/character" element={<CharacterPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </AppProvider>
  );
}
