import { useMemo, useState } from 'react';
import { Search, Recycle, Info, Coffee, Moon, GraduationCap, ChevronRight } from 'lucide-react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { items, type Item } from '@/data/items';
import { SupportModal } from '@/components/SupportModal';
import { HeroBanner } from '@/components/HeroBanner';
import { ItemCard } from '@/components/ItemCard';
import { ItemModal } from '@/components/ItemModal';
import { PlasticsTab } from '@/components/PlasticsTab';
import { CityTipsTab } from '@/components/CityTipsTab';
import { NightMarketTab } from '@/components/NightMarketTab';
import { StudentTab } from '@/components/StudentTab';
import { ImpactWidget } from '@/components/ImpactWidget';
import { InstallBanner } from '@/components/InstallBanner';
import { QuizCard } from '@/components/QuizCard';
import { CitySelector } from '@/components/CitySelector';
import { ruleProfileFor, type Selection } from '@/lib/cities';

type Tab = 'lookup' | 'market' | 'student' | 'plastics';
type Filter =
  | 'All'
  | 'Plastic'
  | 'Paper'
  | 'Plastic Containers'
  | 'Paper Containers'
  | 'Plain Waste Paper'
  | 'Clean Plastic Bags'
  | 'General Trash';

const filters: Filter[] = [
  'All',
  'Plastic',
  'Paper',
  'Plastic Containers',
  'Paper Containers',
  'Plain Waste Paper',
  'Clean Plastic Bags',
  'General Trash',
];

const matchesFilter = (item: Item, filter: Filter) => {
  if (filter === 'All') return true;
  if (filter === 'Plastic') return item.category === 'Plastic';
  if (filter === 'Paper') return item.category === 'Paper';
  return item.bin.startsWith(filter);
};

const quickCards = [
  {
    id: 'market',
    icon: Moon,
    kicker: '夜市實戰',
    title: 'Night Market Survival Guide',
    sub: 'Skewers, soup bags, sealing film — sorted on the spot',
  },
  {
    id: 'student',
    icon: GraduationCap,
    kicker: '留學生必備',
    title: 'Student & Newcomer Starter Pack',
    sub: 'Musical trucks, blue bags, dorm rules, store credit',
  },
] as const;

export default function App() {
  const [tab, setTab] = useState<Tab>('lookup');
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('All');
  const [selected, setSelected] = useState<Item | null>(null);
  const [supportOpen, setSupportOpen] = useState(false);
  const [city, setCity] = useState<Selection | null>(null);
  const cityNote = ruleProfileFor(city);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (!matchesFilter(item, filter)) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.bin.toLowerCase().includes(q) ||
        item.materialCode.toLowerCase().includes(q)
      );
    });
  }, [query, filter]);

  const navItems: { id: Tab; label: string; icon: typeof Search }[] = [
    { id: 'lookup', label: 'Sort Lookup', icon: Search },
    { id: 'market', label: 'Night Market', icon: Moon },
    { id: 'student', label: 'Student Guide', icon: GraduationCap },
    { id: 'plastics', label: 'Plastic #1–#7', icon: Recycle },
  ];

  return (
    <div className="min-h-screen bg-paper pb-24">
      <header className="sticky top-0 z-40 bg-paper/95 backdrop-blur border-b border-line">
        <div className="mx-auto max-w-3xl px-4 pt-5 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-jade-700">
              <Recycle className="h-4.5 w-4.5 text-white" strokeWidth={2.2} />
            </div>
            <div className="min-w-0">
              <h1 className="text-[15px] font-bold tracking-tight text-ink leading-tight">Taiwan Sort &amp; Reduce</h1>
              <p className="text-[11px] text-ink-faint">Where does it go? Just search.</p>
            </div>
            <button
              onClick={() => setSupportOpen(true)}
              aria-label="Support this free project"
              className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-semibold text-ink ring-1 ring-line hover:ring-jade-300 transition-colors"
            >
              <Coffee className="h-3.5 w-3.5 text-amber-500" />
              <span className="hidden min-[420px]:inline">Support</span>
            </button>
          </div>

          {tab === 'lookup' && (
            <div className="mt-4">
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search 100 items — name, code, or bin…"
                    className="w-full rounded-lg border border-line bg-white py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-ink-faint focus:border-jade-400 focus:outline-none focus:ring-2 focus:ring-jade-100 transition-colors"
                  />
                </div>
                <CitySelector city={city} onChange={setCity} />
              </div>
              <div className="mt-2.5 -mx-4 overflow-x-auto scrollbar-none" style={{ WebkitOverflowScrolling: 'touch' }}>
                <div className="flex w-max gap-1.5 px-4 py-0.5" style={{ paddingRight: '2rem' }}>
                  {filters.map((f) => (
                    <button
                      key={f}
                      onClick={() => setFilter(f)}
                      className={`shrink-0 whitespace-nowrap rounded-md px-3 py-1.5 text-[12px] font-medium ring-1 transition-colors ${
                        filter === f
                          ? 'bg-jade-700 text-white ring-jade-700'
                          : 'bg-white text-ink-soft ring-line hover:ring-jade-300'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-3xl pt-4">
        {tab === 'lookup' && (
          <>
            <InstallBanner />
            <div className="mt-3 px-4 grid gap-3 sm:grid-cols-2">
              {quickCards.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setTab(c.id)}
                  className="group flex items-center gap-3 rounded-xl bg-white p-4 text-left shadow-card ring-1 ring-line hover:ring-jade-300 active:scale-[0.99] transition"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-jade-50 text-jade-700 ring-1 ring-jade-100">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-jade-700">{c.kicker}</span>
                    <span className="block text-sm font-bold tracking-tight text-ink">{c.title}</span>
                    <span className="mt-0.5 block text-[11px] leading-snug text-ink-faint">{c.sub}</span>
                  </span>
                  <ChevronRight className="h-4 w-4 shrink-0 text-ink-faint group-hover:text-jade-700 transition-colors" />
                </button>
              ))}
            </div>

            <div className="mt-4 px-4">
              <HeroBanner onStart={({ term, filter: f }) => { setQuery(term); setFilter(f as Filter); setTab('lookup'); }} />
            </div>

            <div className="mt-4 px-4">
              <CityNoteCard city={cityNote} selection={city} />
            </div>

            <div className="mt-4 px-4">
              <QuizCard />
            </div>

            <div className="mt-4 px-4">
              <ImpactWidget />
            </div>

            <div className="mt-6 flex items-baseline justify-between px-4">
              <h2 className="text-sm font-bold tracking-tight text-ink">Sort Lookup</h2>
              <p className="text-[11px] font-medium text-ink-faint">
                {filtered.length} item{filtered.length !== 1 ? 's' : ''}
              </p>
            </div>
            <div className="mt-2 space-y-2 px-4">
              {filtered.map((item) => (
                <ItemCard key={item.name} item={item} onSelect={setSelected} />
              ))}
              {filtered.length === 0 && (
                <div className="rounded-xl bg-white p-8 text-center shadow-card ring-1 ring-line">
                  <p className="text-sm font-semibold text-ink">No items found</p>
                  <p className="mt-1 text-sm text-ink-soft">Try a different search term or filter.</p>
                </div>
              )}
            </div>
          </>
        )}

        {tab === 'market' && <NightMarketTab />}
        {tab === 'student' && <StudentTab />}
        {tab === 'plastics' && <PlasticsTab />}

        <footer className="mt-8 border-t border-line px-4 pt-4 pb-4">
          <p className="mx-auto max-w-md text-center text-[11px] leading-relaxed text-ink-faint">
            Independent educational guide. Some Eco Swap links may earn a small affiliate commission at no extra cost to you.
          </p>
        </footer>
      </main>

      <ItemModal item={selected} onClose={() => setSelected(null)} />
      <SupportModal open={supportOpen} onClose={() => setSupportOpen(false)} />
      <SpeedInsights />

      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur border-t border-line">
        <div className="mx-auto grid max-w-3xl grid-cols-4">
          {navItems.map(({ id, label, icon: Icon }) => {
            const active = tab === id;
            return (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`flex flex-col items-center gap-0.5 py-2.5 text-[10.5px] font-medium transition-colors ${
                  active ? 'text-jade-700' : 'text-ink-faint hover:text-ink-soft'
                }`}
              >
                <Icon className="h-5 w-5" strokeWidth={active ? 2.2 : 1.8} />
                {label}
                <span className={`h-0.5 w-6 rounded-full transition-colors ${active ? 'bg-jade-700' : 'bg-transparent'}`} />
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

function CityNoteCard({ city, selection }: { city: ReturnType<typeof ruleProfileFor>; selection: Selection | null }) {
  return (
    <div className="rounded-xl bg-jade-50 p-4 ring-1 ring-jade-100">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-jade-700">
        {city.title}{selection ? ` — ${selection.districtEn} ${selection.districtZh}` : ''}
      </p>
      <div className="mt-2 space-y-2">
        {city.notes.map((n) => (
          <p key={n.heading} className="text-xs leading-relaxed text-jade-900/80">
            <span className="font-semibold text-jade-900">{n.heading}: </span>{n.body}
          </p>
        ))}
      </div>
    </div>
  );
}
