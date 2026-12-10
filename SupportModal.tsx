import { useEffect, useState } from 'react';
import { X, Heart, Sparkles, Star, Trophy, PartyPopper } from 'lucide-react';
import { KOFI_URL } from '@/lib/links';

type Tier = {
  id: string;
  icon: typeof Heart;
  name: string;
  amount: string;
  desc: string;
  color: string;
  ring: string;
};

const tiers: Tier[] = [
  {
    id: 'bubble',
    icon: Heart,
    name: 'Bubble Tea Fuel',
    amount: 'NT$50',
    desc: 'Buy me a hand-shaken drink while I sort your trash questions.',
    color: 'bg-rose-100 text-rose-600',
    ring: 'ring-rose-200',
  },
  {
    id: 'sorter',
    icon: Star,
    name: 'Sorting Star',
    amount: 'NT$150',
    desc: 'Keeps the guide online and the dataset growing every month.',
    color: 'bg-amber-100 text-amber-600',
    ring: 'ring-amber-200',
  },
  {
    id: 'champion',
    icon: Trophy,
    name: 'Eco Champion',
    amount: 'NT$500',
    desc: 'Covers hosting for a year and unlocks city-specific guides faster.',
    color: 'bg-emerald-100 text-emerald-600',
    ring: 'ring-emerald-200',
  },
];

const thankYou = [
  'Your support keeps Taiwan Sort & Reduce free, ad-light, and growing. Thank you!',
  'You just helped 10,000+ sorters in Taiwan recycle a little better. Thank you!',
  'Every donation keeps the recycling trucks humming in this project. Deep thanks!',
];

export function SupportModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!open) return null;

  const tier = tiers.find((t) => t.id === selected);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md max-h-[85vh] overflow-y-auto bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 flex items-center justify-between bg-white/95 backdrop-blur px-5 py-4 border-b border-line">
          <div className="flex items-center gap-2">
            <CoffeeBadge />
            <h2 className="text-sm font-bold tracking-tight text-ink">Support This Free Project</h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="shrink-0 rounded-full bg-paper hover:bg-line p-2 transition-colors"
          >
            <X className="h-4 w-4 text-ink-soft" />
          </button>
        </div>

        {tier ? (
          <div className="px-5 py-6 text-center">
            <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${tier.color}`}>
              <PartyPopper className="h-8 w-8" />
            </div>
            <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">Thank you, supporter!</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{thankYou[tiers.indexOf(tier) % thankYou.length]}</p>
            <a
              href={KOFI_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-amber-500 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-amber-600 active:scale-[0.98] transition"
            >
              Continue to Ko-fi ({tier.amount})
            </a>
            <button
              onClick={() => setSelected(null)}
              className="mt-3 w-full rounded-lg bg-paper px-4 py-2.5 text-sm font-medium text-ink-soft ring-1 ring-line hover:bg-line transition-colors"
            >
              Pick a different tier
            </button>
          </div>
        ) : (
          <div className="px-5 py-5 space-y-3">
            <p className="text-sm leading-relaxed text-ink-soft">
              Taiwan Sort &amp; Reduce is a free, independent guide with no ads. If it has saved you a moment of
              trash-truck confusion, consider buying the maintainer a drink.
            </p>
            {tiers.map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  onClick={() => setSelected(t.id)}
                  className="flex w-full items-center gap-3 rounded-xl p-4 text-left ring-1 ring-line hover:ring-amber-300 bg-white shadow-card active:scale-[0.98] transition"
                >
                  <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${t.color}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="flex-1">
                    <span className="block text-sm font-semibold tracking-tight text-ink">
                      {t.name} <span className="ml-1 font-mono-code text-xs font-medium text-ink-faint">{t.amount}</span>
                    </span>
                    <span className="mt-0.5 block text-xs leading-snug text-ink-soft">{t.desc}</span>
                  </span>
                </button>
              );
            })}
            <div className="rounded-xl bg-jade-50 p-4 ring-1 ring-jade-100">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-jade-700" />
                <p className="text-sm font-semibold text-jade-900">Not ready to donate?</p>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-jade-900/80">
                Sharing the app with a friend, or just sorting a little better today, helps too. Thank you for being here.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function CoffeeBadge() {
  return (
    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
        <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
        <line x1="6" x2="6" y1="2" y2="4" />
        <line x1="10" x2="10" y1="2" y2="4" />
        <line x1="14" x2="14" y1="2" y2="4" />
      </svg>
    </span>
  );
}
