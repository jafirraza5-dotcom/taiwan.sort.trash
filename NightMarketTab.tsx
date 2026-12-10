import { Moon, AlertTriangle, CheckSquare, ShoppingBag } from 'lucide-react';

const pitfalls = [
  {
    title: 'Paper bowls & boxes (紙碗/紙盒)',
    sort: 'Paper Containers (廢紙容器)',
    body: 'Grease-proof PE coating makes them containers, not paper. Pour leftovers into food waste, wipe or rinse, flatten, and stack — hand them up when the white recycling truck plays its tune.',
  },
  {
    title: 'Bamboo skewers (竹籤)',
    sort: 'General Trash (一般垃圾)',
    body: 'Grease-soaked bamboo sticks are never recyclable. Snap off sharp tips and wrap them in a napkin or used food bag before binning — "never break the bag" means wrap sharps so the bag survives the truck ride.',
  },
  {
    title: 'Soup-filled plastic bags (湯袋)',
    sort: 'General Trash (一般垃圾)',
    body: 'Once oil or broth touches a plastic bag, it can no longer go to Clean Plastic Bags. Drain what you can into food waste first; the stained bag itself is General Trash.',
  },
  {
    title: 'Boba sealing film (封口膜)',
    sort: 'General Trash (一般垃圾)',
    body: 'Peel the film completely off the cup rim. The cup itself is a #5 PP plastic container — rinse it and stack. Film goes to General Trash, every time.',
  },
  {
    title: 'Oyster omelet & greasy boxes (蚵仔煎盒)',
    sort: 'General Trash if soaked',
    body: 'A light-oil paper box can be wiped clean and recycled as a Paper Container. If the oil has fully soaked through, it contaminates pulp — General Trash, no guilt.',
  },
];

const kit = [
  { item: 'Foldable silicone bowl', why: 'For 剉冰 and soups — vendors in slow moments often accept them happily.' },
  { item: 'Eco-cup or tumbler', why: 'Hand it over at drink stalls — most chains give NT$5 off per drink.' },
  { item: 'Reusable chopsticks & spork', why: 'Skips the wooden disposable pair and the plastic sleeve entirely.' },
  { item: 'Cloth tote or net bag', why: 'One bag holds everything and refuses a dozen single-use ones.' },
  { item: 'Compact metal straw', why: 'For juice bags and smoothies — or skip the straw and sip from the rim.' },
];

export function NightMarketTab() {
  return (
    <div className="space-y-4 px-4 pb-6">
      <div className="relative overflow-hidden rounded-2xl bg-jade-800 shadow-card">
        <img
          src="https://images.pexels.com/photos/11905679/pexels-photo-11905679.jpeg?auto=compress&cs=tinysrgb&h=350&w=560"
          alt="Bustling Taiwan night market"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
          loading="lazy"
        />
        <div className="relative p-6">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
            <Moon className="h-3 w-3" /> 夜市分類實戰
          </p>
          <h2 className="mt-3 text-xl font-bold tracking-tight text-white">Night Market Survival Guide</h2>
          <p className="mt-1 text-sm leading-relaxed text-jade-100">
            Eat first, sort smart after. What stays recyclable at a Taiwan night market — and what quietly ruins the bag.
          </p>
        </div>
      </div>

      <section className="rounded-xl bg-white p-5 shadow-card ring-1 ring-line">
        <h3 className="flex items-center gap-2 text-sm font-bold tracking-tight text-ink">
          <AlertTriangle className="h-4 w-4 text-amber-500" /> The five traps
        </h3>
        <div className="mt-3 divide-y divide-line">
          {pitfalls.map((p) => (
            <div key={p.title} className="py-3 first:pt-0 last:pb-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold text-ink">{p.title}</p>
                <span className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ring-1 ${
                  p.sort.startsWith('General') ? 'bg-slate-100 text-slate-700 ring-slate-300' : 'bg-amber-50 text-amber-900 ring-amber-200'
                }`}>
                  {p.sort.replace(/\s*\([^)]*\)\s*$/, '')}
                </span>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl bg-white p-5 shadow-card ring-1 ring-line">
        <h3 className="flex items-center gap-2 text-sm font-bold tracking-tight text-ink">
          <CheckSquare className="h-4 w-4 text-jade-700" /> Zero-Waste Night Market Kit
        </h3>
        <p className="mt-1 text-xs text-ink-faint">Five items in a tote — pack it before you leave the dorm.</p>
        <ul className="mt-3 space-y-2.5">
          {kit.map((k) => (
            <li key={k.item} className="flex gap-3">
              <span className="mt-1.5 h-4 w-4 shrink-0 rounded border-[1.5px] border-jade-600 bg-white" />
              <div>
                <p className="text-sm font-semibold text-ink">{k.item}</p>
                <p className="text-xs text-ink-soft">{k.why}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-xl bg-jade-50 p-5 ring-1 ring-jade-100">
        <h3 className="flex items-center gap-2 text-sm font-bold tracking-tight text-jade-900">
          <ShoppingBag className="h-4 w-4 text-jade-700" /> The one-second rule
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-jade-900/80">
          If it's clean plastic, paper-coated, or a bottle — it's recycling. If it's soaked in oil, mixed with bamboo, or lined with foil — General Trash. When in doubt between the two, choose General Trash; a wrong guess in recycling costs the whole bag.
        </p>
      </section>
    </div>
  );
}
