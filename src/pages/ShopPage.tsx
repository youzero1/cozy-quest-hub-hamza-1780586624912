import { useState } from 'react';
import { useApp } from '@/hooks/useAppState';
import Card from '@/components/Card';
import Button from '@/components/Button';
import type { ShopItem } from '@/types';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

const categories: { id: ShopItem['category'] | 'all'; label: string; emoji: string }[] = [
  { id: 'all', label: 'Everything', emoji: '🛍️' },
  { id: 'clothing', label: 'Clothing', emoji: '👕' },
  { id: 'accessory', label: 'Accessories', emoji: '🎒' },
  { id: 'room', label: 'Room', emoji: '🪴' },
];

export default function ShopPage() {
  const { state, dispatch } = useApp();
  const [cat, setCat] = useState<ShopItem['category'] | 'all'>('all');

  const items = state.shop.filter((s) => cat === 'all' || s.category === cat);

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[var(--color-bark)]">🛍️ The Cozy Market</h1>
            <p className="text-[var(--color-bark)] opacity-70 mt-1">
              Spend your acorns on little joys for your character and home.
            </p>
          </div>
          <div className="cozy-card rounded-full px-4 py-2 flex items-center gap-2">
            <span className="text-xl">🌰</span>
            <span className="font-bold text-[var(--color-acorn-deep)] text-lg">{state.coins}</span>
          </div>
        </div>
      </Card>

      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setCat(c.id)}
            className={cn(
              'px-4 py-2 rounded-full font-semibold text-sm transition-all',
              cat === c.id
                ? 'bg-[var(--color-moss)] text-white shadow-md'
                : 'bg-[var(--color-cream-deep)] text-[var(--color-bark)] hover:bg-[#ecddb8]',
            )}
          >
            <span className="mr-1">{c.emoji}</span>
            {c.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {items.map((item) => {
          const affordable = state.coins >= item.price && !item.owned;
          return (
            <Card key={item.id} className="text-center">
              <div className="h-24 flex items-center justify-center text-6xl bg-[var(--color-cream-deep)] rounded-2xl mb-3">
                <span className="animate-float-slow">{item.emoji}</span>
              </div>
              <div className="font-bold text-[var(--color-bark)]">{item.name}</div>
              <div className="text-xs text-[var(--color-bark)] opacity-70 uppercase mb-3">{item.category}</div>
              {item.owned ? (
                <div className="flex items-center justify-center gap-1 text-[var(--color-moss-deep)] font-semibold text-sm">
                  <Check size={14} /> Owned
                </div>
              ) : (
                <Button
                  disabled={!affordable}
                  onClick={() => dispatch({ type: 'BUY_ITEM', id: item.id })}
                  variant={affordable ? 'primary' : 'soft'}
                  className="w-full text-sm"
                >
                  🌰 {item.price}
                </Button>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
