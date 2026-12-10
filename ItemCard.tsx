import { BinIcon } from './BinIcon';
import { ItemIllustration } from './ItemIllustration';
import { binStyle } from '@/lib/bins';
import { dustbinSign } from '@/lib/dustbin';
import { prepAction } from '@/lib/prepActions';
import { itemArt } from '@/lib/itemArt';
import type { Item } from '@/data/items';

type Props = {
  item: Item;
  onSelect: (item: Item) => void;
};

export function ItemCard({ item, onSelect }: Props) {
  const style = binStyle(item.bin);
  const sign = dustbinSign(item.bin);
  const action = prepAction(item);
  const [en, zh] = splitName(item.name);

  return (
    <button
      onClick={() => onSelect(item)}
      className="w-full text-left bg-white rounded-xl p-4 shadow-card ring-1 ring-line hover:ring-jade-300 active:scale-[0.99] transition"
    >
      <div className="flex items-start gap-3">
        <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-paper ring-1 ${sign.text.replace('text-', 'ring-')} ${sign.text}`}>
          <ItemIllustration art={itemArt(item)} className="h-6 w-6" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-[15px] leading-snug text-ink tracking-tight">{en}</p>
          {zh && <p className="mt-0.5 text-sm text-ink-soft">{zh}</p>}
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            <span
              className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-bold text-white ${sign.bg}`}
            >
              <BinIcon icon={style.icon} className="h-3 w-3" />
              <span className="hidden min-[380px]:inline">{sign.zh}</span>
              <span className="min-[380px]:hidden">{sign.en}</span>
            </span>
            <span className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-bold ring-1 ${action.color}`}>
              {action.emoji} {action.label}
            </span>
            <span className="font-mono-code rounded-md bg-paper px-2 py-0.5 text-[11px] font-medium text-ink-soft ring-1 ring-line">
              {item.materialCode}
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}

export function splitName(name: string): [string, string] {
  const m = name.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  return m ? [m[1], m[2]] : [name, ''];
}
