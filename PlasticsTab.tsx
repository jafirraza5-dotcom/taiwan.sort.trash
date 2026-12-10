type Resin = {
  code: string;
  name: string;
  chinese: string;
  common: string;
  taiwan: string;
  color: string;
  bg: string;
};

export const resins: Resin[] = [
  {
    code: '1',
    name: 'PET / PETE',
    chinese: '寶特瓶',
    common: 'Water & soda bottles, clear food containers',
    taiwan: 'Widely recycled. Empty, rinse, flatten, cap back on. One of the highest-value recycling streams in Taiwan.',
    color: 'text-sky-700',
    bg: 'bg-sky-100',
  },
  {
    code: '2',
    name: 'HDPE',
    chinese: '高密度聚乙烯',
    common: 'Milk jugs, shampoo & detergent bottles, sturdy bags',
    taiwan: 'Recycled through Plastic Containers. Rinse, flatten, keep cap on (cap is usually #2 or #5 PP).',
    color: 'text-rose-700',
    bg: 'bg-rose-100',
  },
  {
    code: '3',
    name: 'PVC',
    chinese: '聚氯乙烯',
    common: 'Cling wrap, pipes, blister packaging',
    taiwan: 'Problematic — rarely recycled, can release chlorine. Cling wrap goes to General Trash.',
    color: 'text-emerald-700',
    bg: 'bg-emerald-100',
  },
  {
    code: '4',
    name: 'LDPE',
    chinese: '低密度聚乙烯',
    common: 'Plastic bags, ziplock bags, bubble wrap, films',
    taiwan: 'Clean & dry film goes to Clean Plastic Bags. Greasy film goes to General Trash.',
    color: 'text-orange-700',
    bg: 'bg-orange-100',
  },
  {
    code: '5',
    name: 'PP',
    chinese: '聚丙烯',
    common: 'Boba cups, bento boxes, bottle caps, straws',
    taiwan: 'Heat-tolerant and widely accepted in Plastic Containers. Rinse and stack.',
    color: 'text-gray-700',
    bg: 'bg-gray-200',
  },
  {
    code: '6',
    name: 'PS',
    chinese: '聚苯乙烯',
    common: 'Yakult bottles, foam (EPS) packaging, cutlery',
    taiwan: 'Rigid PS goes with Plastic Containers; EPS foam goes to Styrofoam collection if clean.',
    color: 'text-purple-700',
    bg: 'bg-purple-100',
  },
  {
    code: '7',
    name: 'Other',
    chinese: '其他類',
    common: 'Melamine tableware, PLA compostable cups, polycarbonate',
    taiwan: 'Usually NOT recyclable in Taiwan — melamine and PLA go to General Trash.',
    color: 'text-amber-700',
    bg: 'bg-amber-100',
  },
];
export function PlasticsTab() {
  return (
    <div className="space-y-3 px-4 pb-6">
      <div className="rounded-2xl bg-jade-800 p-5 text-white shadow-card">
        <h2 className="text-lg font-bold tracking-tight">The 7 Resin Symbols</h2>
        <p className="mt-1 text-sm leading-relaxed text-jade-100">
          Look for the chasing-arrows triangle on any plastic item. The number inside tells you the resin type — and how Taiwan handles it.
        </p>
      </div>
      {resins.map((r) => (
        <div key={r.code} className="rounded-xl bg-white p-4 shadow-card ring-1 ring-line">
          <div className="flex items-center gap-3">
            <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg font-mono-code text-lg font-semibold ${r.bg} ${r.color}`}>
              {r.code}
            </div>
            <div>
              <p className="text-sm font-bold tracking-tight text-ink">{r.name}</p>
              <p className="text-xs text-ink-faint">{r.chinese}</p>
            </div>
          </div>
          <div className="mt-3 space-y-2 text-sm">
            <p className="leading-relaxed text-ink-soft"><span className="font-semibold text-ink">Found in:</span> {r.common}</p>
            <p className="leading-relaxed text-ink-soft"><span className="font-semibold text-ink">In Taiwan:</span> {r.taiwan}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
