import { useEffect, useState } from 'react';
import { X, Recycle, Leaf, ScanLine, MapPin, Share2, Check, Plus, HandMetal } from 'lucide-react';
import { BinIcon } from './BinIcon';
import { ItemIllustration } from './ItemIllustration';
import { CrewFlashcard } from './CrewFlashcard';
import { binStyle } from '@/lib/bins';
import { dustbinSign } from '@/lib/dustbin';
import { prepAction } from '@/lib/prepActions';
import { itemArt } from '@/lib/itemArt';
import { affiliateLink } from '@/lib/links';
import { shareItem } from '@/lib/share';
import { loadImpact, logEcoCup, logPlasticAvoided, NT_PER_CUP } from '@/lib/impact';
import type { Item } from '@/data/items';

type Props = {
  item: Item | null;
  onClose: () => void;
};

export function ItemModal({ item, onClose }: Props) {
  const [shared, setShared] = useState(false);
  const [logged, setLogged] = useState(false);
  const [crewOpen, setCrewOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  useEffect(() => {
    setShared(false);
    setLogged(false);
    setCrewOpen(false);
  }, [item]);

  if (!item) return null;
  const style = binStyle(item.bin);
  const sign = dustbinSign(item.bin);
  const action = prepAction(item);

  const handleShare = async () => {
    const ok = await shareItem(item);
    if (ok) setShared(true);
  };

  const handleLog = () => {
    const impact = loadImpact();
    logEcoCup(impact);
    logPlasticAvoided(impact);
    saveImpact(impact);
    setLogged(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-ink/40 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md max-h-[88vh] overflow-y-auto bg-white rounded-t-2xl sm:rounded-2xl shadow-lift animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-3 bg-white/95 backdrop-blur px-5 py-4 border-b border-line">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className={`h-2 w-2 rounded-full shrink-0 ${style.dot}`} />
              <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-faint truncate">{item.bin}</p>
            </div>
            <h2 className="mt-1 text-lg font-bold tracking-tight text-ink leading-snug">{item.name}</h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="shrink-0 rounded-full bg-paper hover:bg-line p-2 transition-colors"
          >
            <X className="h-4 w-4 text-ink-soft" />
          </button>
        </div>

        <div className="px-5 py-5 space-y-6 text-ink">
          <div className="flex items-start gap-3">
            <span
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl ring-1"
              style={{ backgroundColor: `${sign.hex}0D`, borderColor: `${sign.hex}33`, color: sign.hex }}
            >
              <ItemIllustration art={itemArt(item)} className="h-7 w-7" />
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <span className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-bold text-white ${sign.bg}`}>
              <BinIcon icon={style.icon} className="h-3 w-3" /> {sign.zh} · {sign.en}
            </span>
            <span className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-bold ring-1 ${action.color}`}>
              {action.emoji} {action.label}
            </span>
            <span className="font-mono-code rounded-md bg-paper px-2 py-0.5 text-[11px] font-medium text-ink-soft ring-1 ring-line">
              {item.category}
            </span>
          </div>

          <section>
            <h3 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-ink-faint">
              <ScanLine className="h-3.5 w-3.5 text-jade-700" /> Material Code
            </h3>
            <p className="mt-1.5 font-mono-code text-sm font-medium text-ink">{item.materialCode}</p>
          </section>

          <section>
            <h3 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-ink-faint">
              <MapPin className="h-3.5 w-3.5 text-jade-700" /> Taiwan Bin
            </h3>
            <p className="mt-1.5 text-sm text-ink-soft">{item.bin}</p>
          </section>

          <section>
            <h3 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-ink-faint">
              <Recycle className="h-3.5 w-3.5 text-jade-700" /> Prep Steps
            </h3>
            <ol className="mt-2 space-y-2">
              {item.prepSteps.map((step, i) => (
                <li key={i} className="flex gap-3 text-sm text-ink-soft leading-relaxed">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-jade-100 text-[11px] font-bold text-jade-800">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </section>

          <section className="rounded-xl bg-jade-50 p-4 ring-1 ring-jade-100">
            <h3 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-jade-800">
              <Leaf className="h-3.5 w-3.5" /> Eco Swap
            </h3>
            <p className="mt-1.5 text-sm text-jade-900 leading-relaxed">{item.ecoSwap}</p>
            <a
              href={affiliateLink(item)}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-jade-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-jade-800 active:scale-[0.98] transition"
            >
              Shop Eco Alternative ↗
            </a>
            <p className="mt-2 text-center text-[10px] text-jade-700/70">
              Affiliate link — see footer disclosure.
            </p>
          </section>

          <section className="space-y-2">
            <button
              onClick={() => setCrewOpen(true)}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-ink ring-1 ring-line hover:ring-jade-300 active:scale-[0.98] transition"
            >
              <HandMetal className="h-4 w-4 text-jade-700" />
              Show Crew (給清潔隊看)
            </button>
            <button
              onClick={handleShare}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-sm font-semibold text-white hover:bg-ink-soft active:scale-[0.98] transition"
            >
              {shared ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
              {shared ? 'Share sheet opened' : 'Quick-Share This Item'}
            </button>
            <p className="text-center text-[11px] text-ink-faint">
              Roommate asked "where does this go?" — send them the answer.
            </p>
          </section>

          <section className="rounded-xl border border-dashed border-jade-300 bg-white p-4">
            <p className="text-sm font-semibold text-ink">Used your eco-cup or reusable box today?</p>
            <p className="mt-0.5 text-xs text-ink-soft">
              Log it — each eco-cup saves NT${NT_PER_CUP} and one less plastic in the bin.
            </p>
            <button
              onClick={handleLog}
              disabled={logged}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-jade-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-jade-800 active:scale-[0.98] transition disabled:bg-jade-100 disabled:text-jade-700"
            >
              {logged ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              {logged ? 'Logged for today — nice one' : 'I Used My Eco-Cup / Reusable Box Today'}
            </button>
          </section>
        </div>

        <div className="px-5 pb-6">
          <p className="text-center text-[10px] leading-relaxed text-ink-faint">
            Independent educational guide. Some Eco Swap links may earn a small affiliate commission at no extra cost to you.
          </p>
        </div>
      </div>

      {crewOpen && <CrewFlashcard item={item} onClose={() => setCrewOpen(false)} />}
    </div>
  );
}
