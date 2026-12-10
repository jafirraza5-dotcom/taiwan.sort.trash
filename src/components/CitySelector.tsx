import { useMemo, useState } from 'react';
import { MapPin, ChevronDown, ChevronLeft, Search, X, Check } from 'lucide-react';
import { cityList, districtMap, type Selection } from '@/lib/cities';

type Props = {
  selection: Selection | null;
  onChange: (s: Selection | null) => void;
};

export function CitySelector({ selection, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<'city' | 'district'>('city');
  const [cityId, setCityId] = useState<string | null>(null);
  const [q, setQ] = useState('');

  const label = selection
    ? `${selection.districtEn} ${selection.districtZh}`
    : 'All Taiwan';

  const filteredCities = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return cityList;
    return cityList.filter((c) => c.en.toLowerCase().includes(t) || c.zh.includes(t));
  }, [q]);

  const filteredDistricts = useMemo(() => {
    if (!cityId) return [];
    const t = q.trim().toLowerCase();
    const list = districtMap[cityId] ?? [];
    if (!t) return list;
    return list.filter((d) => d.en.toLowerCase().includes(t) || d.zh.includes(t));
  }, [cityId, q]);

  const selectedCity = cityId ? cityList.find((c) => c.id === cityId) : null;

  const openSheet = () => {
    setOpen(true);
    setStep(selection ? 'district' : 'city');
    setCityId(selection?.cityId ?? null);
    setQ('');
  };

  const pickCity = (id: string) => {
    setCityId(id);
    setStep('district');
    setQ('');
  };

  const pickDistrict = (d: { en: string; zh: string }) => {
    if (!selectedCity) return;
    onChange({
      cityId: selectedCity.id,
      cityEn: selectedCity.en,
      cityZh: selectedCity.zh,
      districtEn: d.en,
      districtZh: d.zh,
    });
    setOpen(false);
  };

  const clearAll = () => {
    onChange(null);
    setOpen(false);
  };

  return (
    <>
      <button
        onClick={openSheet}
        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-white px-2.5 py-2.5 text-xs font-semibold text-ink ring-1 ring-line hover:ring-jade-300 transition-colors"
        aria-label="Choose your city and district"
      >
        <MapPin className="h-3.5 w-3.5 text-jade-700" />
        <span className="max-w-20 sm:max-w-none truncate">{label}</span>
        <ChevronDown className="h-3.5 w-3.5 text-ink-faint" />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-ink/40 backdrop-blur-sm animate-fade-in" onClick={() => setOpen(false)}>
          <div
            className="w-full sm:max-w-md max-h-[80vh] overflow-hidden bg-white rounded-t-2xl sm:rounded-2xl shadow-lift animate-slide-up flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 border-b border-line px-4 py-3">
              {step === 'district' && (
                <button
                  onClick={() => { setStep('city'); setQ(''); }}
                  aria-label="Back to city list"
                  className="rounded-full p-1.5 text-ink-soft hover:bg-paper transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
              )}
              <h2 className="text-sm font-bold tracking-tight text-ink">
                {step === 'city' ? 'Choose your city (縣市)' : selectedCity ? `${selectedCity.en} ${selectedCity.zh}` : ''}
              </h2>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="ml-auto rounded-full p-1.5 text-ink-faint hover:bg-paper transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="border-b border-line px-4 py-2.5">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
                <input
                  autoFocus
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder={step === 'city' ? 'Search 22 cities…' : 'Search districts…'}
                  className="w-full rounded-lg border border-line bg-paper py-2 pl-9 pr-3 text-sm text-ink placeholder:text-ink-faint focus:border-jade-400 focus:bg-white focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              {step === 'city' && (
                <>
                  {selection && (
                    <button
                      onClick={clearAll}
                      className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm font-semibold text-red-600 hover:bg-paper transition-colors"
                    >
                      <X className="h-4 w-4" /> Use all-Taiwan rules
                    </button>
                  )}
                  {filteredCities.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => pickCity(c.id)}
                      className="flex w-full items-center justify-between px-4 py-2.5 text-left hover:bg-paper transition-colors"
                    >
                      <span className="text-sm font-medium text-ink">{c.en}</span>
                      <span className="text-sm text-ink-faint">{c.zh}</span>
                    </button>
                  ))}
                  {filteredCities.length === 0 && (
                    <p className="px-4 py-6 text-center text-sm text-ink-faint">No city matches "{q}"</p>
                  )}
                </>
              )}

              {step === 'district' && cityId && (
                <>
                  {filteredDistricts.map((d, i) => {
                    const active = selection?.cityId === cityId && selection?.districtEn === d.en;
                    return (
                      <button
                        key={`${d.en}-${i}`}
                        onClick={() => pickDistrict(d)}
                        className="flex w-full items-center justify-between px-4 py-2.5 text-left hover:bg-paper transition-colors"
                      >
                        <span className="text-sm font-medium text-ink">{d.en}</span>
                        <span className="flex items-center gap-2 text-sm text-ink-faint">
                          {d.zh}
                          {active && <Check className="h-4 w-4 text-jade-700" />}
                        </span>
                      </button>
                    );
                  })}
                  {filteredDistricts.length === 0 && (
                    <p className="px-4 py-6 text-center text-sm text-ink-faint">No district matches "{q}"</p>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
