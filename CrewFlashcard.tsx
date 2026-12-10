import { X } from 'lucide-react';
import { dustbinSign } from '@/lib/dustbin';
import { splitName } from './ItemCard';
import type { Item } from '@/data/items';

export function CrewFlashcard({ item, onClose }: { item: Item; onClose: () => void }) {
  const sign = dustbinSign(item.bin);
  const [en, zh] = splitName(item.name);

  return (
    <div
      className="fixed inset-0 z-[60] flex flex-col animate-fade-in"
      style={{ background: sign.hex }}
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-5 pt-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-white/80">Show the crew · 給清潔隊看</p>
        <button
          onClick={onClose}
          aria-label="Close"
          className="rounded-full bg-white/20 p-2 text-white hover:bg-white/30 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center gap-6 px-8 text-center" onClick={(e) => e.stopPropagation()}>
        <p className="text-2xl font-medium text-white/90">{zh || item.bin}</p>
        <p className="text-5xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl">{sign.zh}</p>
        <p className="text-lg font-semibold text-white/90">{sign.en}</p>
        <div className="mt-2 rounded-xl bg-white/15 px-5 py-3 backdrop-blur">
          <p className="text-sm font-medium text-white">{en}</p>
        </div>
        <p className="max-w-xs text-xs leading-relaxed text-white/75">
          Show this screen to the truck crew if language is a barrier — the color and category name are what they need.
        </p>
      </div>
    </div>
  );
}
