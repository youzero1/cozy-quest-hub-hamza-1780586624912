import { NavLink, Outlet } from 'react-router-dom';
import { Home, ListChecks, Sprout, Trophy, ShoppingBag, User, BarChart3, Map } from 'lucide-react';
import { useApp } from '@/hooks/useAppState';
import AvatarView from '@/components/Avatar';
import { cn, levelFromTotalXP } from '@/lib/utils';

const navItems = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/quests', label: 'Quests', icon: ListChecks },
  { to: '/habits', label: 'Habits', icon: Sprout },
  { to: '/world', label: 'World', icon: Map },
  { to: '/shop', label: 'Shop', icon: ShoppingBag },
  { to: '/achievements', label: 'Badges', icon: Trophy },
  { to: '/stats', label: 'Garden', icon: BarChart3 },
  { to: '/character', label: 'Me', icon: User },
];

export default function Layout() {
  const { state } = useApp();
  const lv = levelFromTotalXP(state.xp);
  const pct = Math.min(100, Math.round((lv.intoLevel / lv.needed) * 100));

  return (
    <div className="min-h-screen flex flex-col">
      {/* Decorative ambient shapes */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
        <div className="absolute -top-20 -left-16 w-72 h-72 rounded-full bg-[var(--color-leaf)] opacity-30 blur-3xl" />
        <div className="absolute top-40 -right-24 w-96 h-96 rounded-full bg-[var(--color-sky)] opacity-30 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 rounded-full bg-[var(--color-sun)] opacity-20 blur-3xl" />
      </div>

      <header className="sticky top-0 z-20 backdrop-blur-md bg-[#fdf6ec]/70 border-b border-[#e8d8b8]">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl animate-bounce-soft">🌿</span>
            <span className="font-bold text-lg text-[var(--color-moss-deep)]">CozyQuest</span>
          </div>
          <div className="flex-1" />
          <div className="hidden sm:flex items-center gap-3 cozy-card rounded-full px-3 py-1.5">
            <span className="text-sm font-semibold text-[var(--color-bark)]">Lv {lv.level}</span>
            <div className="w-32 h-2 rounded-full bg-[#f0e1c2] overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[var(--color-moss)] to-[var(--color-leaf)] transition-all"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="text-xs text-[var(--color-bark)] opacity-70">{lv.intoLevel}/{lv.needed}</span>
          </div>
          <div className="flex items-center gap-2 cozy-card rounded-full px-3 py-1.5">
            <span className="text-base">🌰</span>
            <span className="font-semibold text-[var(--color-acorn-deep)]">{state.coins}</span>
          </div>
          <div className="flex items-center gap-2 cozy-card rounded-full px-3 py-1.5">
            <span className="text-base">🔥</span>
            <span className="font-semibold text-[var(--color-berry)]">{state.streak}</span>
          </div>
          <div className="hidden md:block">
            <AvatarView avatar={state.avatar} mood={state.mood} size={48} animated={false} />
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 pb-24">
        <Outlet />
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-20 backdrop-blur-md bg-[#fdf6ec]/85 border-t border-[#e8d8b8]">
        <div className="max-w-6xl mx-auto px-2 py-2 grid grid-cols-8 gap-1">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                cn(
                  'flex flex-col items-center justify-center py-1.5 rounded-2xl transition-all text-xs',
                  isActive
                    ? 'bg-[var(--color-moss)] text-white shadow-md'
                    : 'text-[var(--color-bark)] hover:bg-[#f0e1c2]',
                )
              }
            >
              <Icon size={20} />
              <span className="mt-0.5 font-medium">{label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
