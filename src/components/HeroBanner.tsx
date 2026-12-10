import { CupSoda, Coffee, Package } from 'lucide-react';

const photos = [
  {
    src: 'https://images.pexels.com/photos/17527977/pexels-photo-17527977.jpeg?auto=compress&cs=tinysrgb&h=350&w=560',
    alt: 'Color-coded recycling bins',
  },
  {
    src: 'https://images.pexels.com/photos/6147642/pexels-photo-6147642.jpeg?auto=compress&cs=tinysrgb&h=350&w=560',
    alt: 'Taiwanese night market food stall',
  },
  {
    src: 'https://images.pexels.com/photos/761297/pexels-photo-761297.jpeg?auto=compress&cs=tinysrgb&h=350&w=560',
    alt: 'Hand sorting colorful plastic bottle caps',
  },
];

const shortcuts = [
  { label: 'Boba cup', term: 'Boba', filter: 'All' },
  { label: 'Batteries', term: '', filter: 'General Trash' },
  { label: 'Takeout box', term: 'Bento', filter: 'All' },
];

type Props = {
  onStart: (opts: { term: string; filter: string }) => void;
};

export function HeroBanner({ onStart }: Props) {
  return (
    <div className="px-4">
      <div className="relative overflow-hidden rounded-2xl bg-jade-800 shadow-card">
        <img
          src={photos[0].src}
          alt={photos[0].alt}
          className="absolute inset-0 h-full w-full object-cover opacity-20"
          loading="lazy"
        />
        <div className="relative p-5 sm:p-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
            <Package className="h-3 w-3" /> 100 items · bilingual EN / 中文
          </span>
          <h2 className="mt-3 text-lg font-bold tracking-tight leading-snug text-white">
            Confused at the trash truck?
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-jade-100">
            Search any item and know exactly which bin it belongs in — in one second.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {shortcuts.map((s) => (
              <button
                key={s.label}
                onClick={() => onStart({ term: s.term, filter: s.filter })}
                className="rounded-md bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-jade-800 hover:bg-white active:scale-[0.97] transition"
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3">
        <div className="relative overflow-hidden rounded-xl bg-white shadow-card ring-1 ring-line">
          <img
            src={photos[1].src}
            alt={photos[1].alt}
            className="h-28 w-full object-cover"
            loading="lazy"
          />
          <div className="flex items-center gap-2 p-3">
            <Coffee className="h-4 w-4 shrink-0 text-amber-500" />
            <p className="text-[11px] font-medium leading-snug text-ink-soft">Night-market cups go to Paper Containers</p>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-xl bg-white shadow-card ring-1 ring-line">
          <img
            src={photos[2].src}
            alt={photos[2].alt}
            className="h-28 w-full object-cover"
            loading="lazy"
          />
          <div className="flex items-center gap-2 p-3">
            <CupSoda className="h-4 w-4 shrink-0 text-sky-600" />
            <p className="text-[11px] font-medium leading-snug text-ink-soft">Caps stay on the rinsed bottle</p>
          </div>
        </div>
      </div>
    </div>
  );
}
