import { useState } from 'react';
import { Award, Share2, TrendingUp, Plus } from 'lucide-react';
import { loadImpact, impactMessage, currentMilestone, nextMilestone, NT_PER_CUP, logEcoCup } from '@/lib/impact';
import { shareImpact } from '@/lib/share';

export function ImpactWidget() {
  const [impact, setImpact] = useState(loadImpact);
  const saved = impact.ecoCups * NT_PER_CUP;
  const milestone = currentMilestone(impact);
  const next = nextMilestone(impact);
  const total = impact.ecoCups + impact.plasticsAvoided;
  const progress = next ? Math.min(100, Math.round((total / next.at) * 100)) : 100;

  const handleLog = () => {
    const updated = logEcoCup(impact);
    setImpact(updated);
    // replace duplicated plastics add: logEcoCup already adds both
  };

  return (
    <div className="rounded-xl bg-white p-5 shadow-card ring-1 ring-line">
      <div className="flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-sm font-bold tracking-tight text-ink">
          <TrendingUp className="h-4 w-4 text-jade-700" /> Your Impact
        </h3>
        {milestone && (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-800 ring-1 ring-amber-200">
            <Award className="h-3 w-3" /> {milestone.label}
          </span>
        )}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-lg bg-paper p-3 ring-1 ring-line">
          <p className="font-mono-code text-xl font-semibold text-jade-700">NT${saved}</p>
          <p className="mt-0.5 text-[11px] font-medium text-ink-faint">saved with eco-cup discounts</p>
        </div>
        <div className="rounded-lg bg-paper p-3 ring-1 ring-line">
          <p className="font-mono-code text-xl font-semibold text-jade-700">{impact.plasticsAvoided}</p>
          <p className="mt-0.5 text-[11px] font-medium text-ink-faint">single-use plastics avoided</p>
        </div>
      </div>

      {next && (
        <div className="mt-3">
          <div className="flex items-center justify-between text-[11px] font-medium text-ink-faint">
            <span>Next badge: {next.label}</span>
            <span>{total}/{next.at}</span>
          </div>
          <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-line">
            <div className="h-full rounded-full bg-jade-600 transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
        </div>
      )}

      <div className="mt-4 flex gap-2">
        <button
          onClick={handleLog}
          className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-jade-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-jade-800 active:scale-[0.98] transition"
        >
          <Plus className="h-4 w-4" /> Log Eco-Cup
        </button>
        <button
          onClick={shareImpact}
          aria-label="Share your impact"
          className="flex items-center justify-center rounded-lg bg-ink px-4 py-2.5 text-white hover:bg-ink-soft active:scale-[0.98] transition"
        >
          <Share2 className="h-4 w-4" />
        </button>
      </div>
      <p className="mt-2 text-center text-[11px] text-ink-faint">{impactMessage(impact)}</p>
    </div>
  );
}
