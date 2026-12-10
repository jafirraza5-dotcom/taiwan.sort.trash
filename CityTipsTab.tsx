import { CalendarDays, Trash2, Info } from 'lucide-react';
const generalRules = [
  {
    title: 'Follow the truck',
    body: 'In most neighborhoods, garbage trucks play music (Für Elise or The Maiden\u2019s Prayer). Separate recyclables are collected by a follow-up truck with yellow markings.',
  },
  {
    title: 'Use blue & yellow bags in Taipei',
    body: 'General trash must go in official blue "fee-per-bag" trash bags. Recyclables go in bags or containers for free at the truck.',
  },
  {
    title: 'Per-bag trash fees',
    body: 'Taipei, New Taipei, and several cities charge per bag — sorting well literally saves money. Other cities still use fixed fees or meters.',
  },
  {
    title: '4-bins recycling scheme',
    body: 'Taiwan sorts waste into four streams: General Trash, Kitchen Waste (food waste), Bulky Waste, and Recyclables.',
  },
  {
    title: 'Convenience store returns',
    body: '7-Eleven, FamilyMart, and PX Mart accept batteries, phones, and small electronics — often with store credit or rewards.',
  },
];

export function CityTipsTab() {
  return (
    <div className="space-y-3 px-4 pb-6">
      <div className="rounded-2xl bg-jade-800 p-5 text-white shadow-card relative overflow-hidden">
        <img
          src="https://images.pexels.com/photos/11905679/pexels-photo-11905679.jpeg?auto=compress&cs=tinysrgb&h=350&w=560"
          alt="Bustling night market in New Taipei City"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
          loading="lazy"
        />
        <div className="relative">
          <h2 className="text-lg font-bold tracking-tight">How Taiwan Does Waste</h2>
          <p className="mt-1 text-sm leading-relaxed text-jade-100">
            Taiwan recycles over 55% of its waste — one of the highest rates in the world. Here is how the system works.
          </p>
        </div>
      </div>

      {generalRules.map((rule) => (
        <div key={rule.title} className="rounded-xl bg-white p-4 shadow-card ring-1 ring-line">
          <div className="flex items-center gap-2">
            <Info className="h-4 w-4 text-jade-700" />
            <p className="text-sm font-bold tracking-tight text-ink">{rule.title}</p>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{rule.body}</p>
        </div>
      ))}

      <div className="rounded-2xl bg-white p-5 shadow-card ring-1 ring-line">
        <div className="flex items-center gap-2">
          <CalendarDays className="h-5 w-5 text-jade-700" />
          <h3 className="text-sm font-bold tracking-tight text-ink">Taipei: Flat vs. 3D Days</h3>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          Taipei rotates collection days by neighborhood. Check your district schedule to know what to put out and when.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-jade-50 p-4 ring-1 ring-jade-100">
            <p className="text-sm font-semibold text-jade-800">Flat Days (平面式)</p>
            <p className="mt-1 text-sm leading-relaxed text-jade-900/80">
              Monday &amp; Friday in most districts — for flattened cardboard, paper, and plastic bags handed directly to the truck crew.
            </p>
          </div>
          <div className="rounded-xl bg-amber-50 p-4 ring-1 ring-amber-100">
            <p className="text-sm font-semibold text-amber-800">3D Days (立體式)</p>
            <p className="mt-1 text-sm leading-relaxed text-amber-900/80">
              Tuesday, Thursday &amp; Saturday in most districts — for three-dimensional items like bottles, cans, and containers.
            </p>
          </div>
        </div>
        <div className="mt-4 flex items-start gap-2 rounded-xl bg-paper p-3 ring-1 ring-line">
          <Trash2 className="mt-0.5 h-4 w-4 shrink-0 text-ink-faint" />
          <p className="text-xs leading-relaxed text-ink-soft">
            Schedules vary by district — confirm with your local 里 (li) office or the Taipei Cleaners Bureau for exact pickup times.
          </p>
        </div>
      </div>
    </div>
  );
}
