import { GraduationCap, Music, ShoppingBag, Home, Coins, MapPin } from 'lucide-react';

const truckSteps = [
  {
    title: 'Yellow truck first — General Trash',
    body: 'The yellow-painted truck takes the paid, non-recyclable garbage. In Taipei and New Taipei it only accepts official blue "per-bag" trash bags (專用垃圾袋), sold at convenience stores and supermarkets.',
  },
  {
    title: 'White truck behind — Recyclables',
    body: 'Right behind it, the white or unmarked recycling truck takes clean recyclables for free: rinsed bottles, flattened cartons, paper, and containers. No special bag needed — just hand items up.',
  },
  {
    title: 'Follow the music',
    body: 'Trucks play Für Elise or The Maiden\'s Prayer as they approach. Don\'t sprint to a moving truck — they slow to walking pace at every stop, and the crew will wait a beat for regulars.',
  },
  {
    title: 'Kitchen waste is a separate bucket',
    body: 'Soft food scraps go in the round bucket attached to the recycling truck — "pig feed" (養豬廚餘) for cooked leftovers, "compost" (堆肥廚餘) for peels and husks. No liquids, no plastic bags.',
  },
];

const cityBags = [
  { city: 'Taipei (台北)', rule: 'Official blue per-bag bags required for General Trash — sold in fixed sizes at 7-Eleven, FamilyMart, supermarkets.' },
  { city: 'New Taipei (新北)', rule: 'Same blue-bag system, with its own city branding — check the logo matches your district.' },
  { city: 'Taichung (台中)', rule: 'Standard trash bags are accepted for General Trash; recyclables still go free to the truck.' },
  { city: 'Kaohsiung (高雄)', rule: 'Standard trash bags accepted; use clear or translucent bags where possible so crews can sort.' },
  { city: 'Chiayi (嘉義)', rule: 'Standard trash bags accepted; follow dorm or building rules for collection points.' },
];

const storeCredit = [
  { store: '7-Eleven (7-11)', items: 'Dry batteries, phones, laptops, clean bottles & batteries bin by the counter', perk: 'Open point points or store credit on select items' },
  { store: 'FamilyMart (全家)', items: 'Batteries, phones, small electronics, paper batteries bin', perk: 'Membership points toward snacks and coffee' },
  { store: 'PX Mart (全聯)', items: 'Dry batteries and phone recycling at service counter', perk: 'PX Pay points or discounts during recycling events' },
  { store: 'Recycling truck crew', items: 'Everything above — plus power banks, cables, light tubes', perk: 'Occasional government recycling exchange events (變現金)' },
];

export function StudentTab() {
  return (
    <div className="space-y-4 px-4 pb-6">
      <div className="relative overflow-hidden rounded-2xl bg-jade-800 shadow-card">
        <img
          src="https://images.pexels.com/photos/17527977/pexels-photo-17527977.jpeg?auto=compress&cs=tinysrgb&h=350&w=560"
          alt="Color-coded recycling bins"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
          loading="lazy"
        />
        <div className="relative p-6">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
            <GraduationCap className="h-3 w-3" /> 留學生 / 外籍人士必備
          </p>
          <h2 className="mt-3 text-xl font-bold tracking-tight text-white">Student &amp; Newcomer Starter Pack</h2>
          <p className="mt-1 text-sm leading-relaxed text-jade-100">
            Everything you wish someone told you in week one — trucks, bags, dorms, and getting paid to recycle.
          </p>
        </div>
      </div>

      <section className="rounded-xl bg-white p-5 shadow-card ring-1 ring-line">
        <h3 className="flex items-center gap-2 text-sm font-bold tracking-tight text-ink">
          <Music className="h-4 w-4 text-jade-700" /> How the musical garbage trucks work
        </h3>
        <div className="mt-3 space-y-3">
          {truckSteps.map((s, i) => (
            <div key={s.title} className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-jade-700 text-[11px] font-bold text-white">
                {i + 1}
              </span>
              <div>
                <p className="text-sm font-semibold text-ink">{s.title}</p>
                <p className="mt-0.5 text-sm leading-relaxed text-ink-soft">{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl bg-white p-5 shadow-card ring-1 ring-line">
        <h3 className="flex items-center gap-2 text-sm font-bold tracking-tight text-ink">
          <ShoppingBag className="h-4 w-4 text-jade-700" /> Where to buy trash bags (it depends on your city)
        </h3>
        <p className="mt-1 text-xs text-ink-faint">
          This is the rule that surprises everyone. General Trash is not free everywhere.
        </p>
        <div className="mt-3 divide-y divide-line">
          {cityBags.map((c) => (
            <div key={c.city} className="flex gap-3 py-2.5 first:pt-0 last:pb-0">
              <span className="w-32 shrink-0 text-xs font-semibold text-ink">{c.city}</span>
              <p className="text-xs leading-relaxed text-ink-soft">{c.rule}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl bg-white p-5 shadow-card ring-1 ring-line">
        <h3 className="flex items-center gap-2 text-sm font-bold tracking-tight text-ink">
          <Home className="h-4 w-4 text-jade-700" /> Dorm &amp; shared-house recycling
        </h3>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-soft">
          <li className="flex gap-2"><span className="text-jade-700 font-bold">•</span>Most dorms have a sorting station on each floor — bottles, paper, food waste, and General Trash. Use it or the whole floor can lose collection privileges.</li>
          <li className="flex gap-2"><span className="text-jade-700 font-bold">•</span>Keep one small bin for "clean dry" recyclables (rinsed bottles, paper, containers) and one for General Trash. If the recycling bin starts smelling, something greasy went in — that item belonged in General Trash.</li>
          <li className="flex gap-2"><span className="text-jade-700 font-bold">•</span>Batteries and electronics never go in room bins — collect them in a small box and drop them at a convenience store or the campus recycling point.</li>
          <li className="flex gap-2"><span className="text-jade-700 font-bold">•</span>Bulk trash (furniture, luggage, broken fans) needs a pickup appointment — never leave it on the curb without one.</li>
        </ul>
      </section>

      <section className="rounded-xl bg-white p-5 shadow-card ring-1 ring-line">
        <h3 className="flex items-center gap-2 text-sm font-bold tracking-tight text-ink">
          <Coins className="h-4 w-4 text-jade-700" /> Get paid to recycle
        </h3>
        <div className="mt-3 space-y-2.5">
          {storeCredit.map((s) => (
            <div key={s.store} className="rounded-lg bg-paper p-3 ring-1 ring-line">
              <p className="text-sm font-semibold text-ink">{s.store}</p>
              <p className="mt-0.5 text-xs text-ink-soft">{s.items}</p>
              <p className="mt-1 text-xs font-medium text-jade-700">{s.perk}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl bg-jade-50 p-5 ring-1 ring-jade-100">
        <h3 className="flex items-center gap-2 text-sm font-bold tracking-tight text-jade-900">
          <MapPin className="h-4 w-4 text-jade-700" /> Find your collection point
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-jade-900/80">
          Every city publishes truck routes and times — search your district name plus 垃圾車 時間表 (garbage truck schedule), or ask your dorm guard (宿導 / 大樓管理員), who usually knows the exact stop and minute.
        </p>
      </section>
    </div>
  );
}
