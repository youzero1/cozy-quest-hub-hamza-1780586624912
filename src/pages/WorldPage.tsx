import { useApp } from '@/hooks/useAppState';
import Card from '@/components/Card';
import { cn, levelFromTotalXP } from '@/lib/utils';
import { Lock } from 'lucide-react';

export default function WorldPage() {
  const { state } = useApp();
  const lv = levelFromTotalXP(state.xp);

  return (
    <div className="space-y-6">
      <Card>
        <h1 className="text-2xl font-bold text-[var(--color-bark)]">🗺️ Your Cozy World</h1>
        <p className="text-[var(--color-bark)] opacity-70 mt-1">
          Every step grows your little world. New areas bloom as you level up.
        </p>
      </Card>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {state.areas.map((area) => {
          const unlocked = area.unlocked;
          return (
            <Card
              key={area.id}
              className={cn(
                'relative overflow-hidden',
                !unlocked && 'opacity-60',
              )}
            >
              <div
                className="h-32 -m-5 mb-3 rounded-t-3xl flex items-center justify-center text-6xl"
                style={{
                  background:
                    area.id === 'cottage'
                      ? 'linear-gradient(135deg, #f8e8c8, #f5c992)'
                      : area.id === 'garden'
                      ? 'linear-gradient(135deg, #d6ecc0, #b7d99a)'
                      : area.id === 'forest'
                      ? 'linear-gradient(135deg, #b7d99a, #7fa86b)'
                      : area.id === 'beach'
                      ? 'linear-gradient(135deg, #a8d8ea, #f4e4b8)'
                      : area.id === 'mountain'
                      ? 'linear-gradient(135deg, #c9b8e8, #a8d8ea)'
                      : area.id === 'town'
                      ? 'linear-gradient(135deg, #fbe2e7, #f8e8c8)'
                      : area.id === 'observatory'
                      ? 'linear-gradient(135deg, #2b4068, #6c7fb0)'
                      : 'linear-gradient(135deg, #f4c75c, #d96a7a)',
                  color: area.id === 'observatory' ? 'white' : 'inherit',
                }}
              >
                <span className={cn(unlocked ? 'animate-float-slow' : 'grayscale')}>{area.emoji}</span>
                {!unlocked && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 rounded-t-3xl">
                    <Lock className="text-white" size={32} />
                  </div>
                )}
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-[var(--color-bark)]">{area.name}</h3>
                  <p className="text-sm text-[var(--color-bark)] opacity-70 mt-1">{area.description}</p>
                </div>
              </div>
              <div className="mt-3 text-xs font-semibold">
                {unlocked ? (
                  <span className="text-[var(--color-moss-deep)]">✨ Unlocked</span>
                ) : (
                  <span className="text-[var(--color-bark)] opacity-70">
                    Blooms at level {area.unlockLevel} (you're {lv.level})
                  </span>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
