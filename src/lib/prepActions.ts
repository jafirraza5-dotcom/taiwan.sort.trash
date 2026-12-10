import type { Item } from '@/data/items';

export type PrepAction = {
  emoji: string;
  label: string;
  color: string;
};

export function prepAction(item: Item): PrepAction {
  const s = `${item.prepSteps.join(' ')} ${item.ecoSwap}`.toLowerCase();
  const text = item.prepSteps.join(' ');

  if (/tape|short-circuit|terminal|9v|coin battery|button cell/.test(s)) {
    return { emoji: '🔋', label: 'TAPE ENDS', color: 'bg-amber-100 text-amber-900 ring-amber-200' };
  }
  if (/peel|sealing film|lid|sleeve|window|remove.*film|handles/.test(s)) {
    return { emoji: '✂️', label: 'PEEL / REMOVE', color: 'bg-violet-100 text-violet-900 ring-violet-200' };
  }
  if (/flatten|stack|fold|untie|collapse/.test(s)) {
    return { emoji: '📏', label: 'FLATTEN', color: 'bg-sky-100 text-sky-900 ring-sky-200' };
  }
  if (/puncture|deflate|pop air/.test(s)) {
    return { emoji: '📍', label: 'DEFLATE', color: 'bg-violet-100 text-violet-900 ring-violet-200' };
  }
  if (/never|do not|cannot|don't|dispose in general|not recycle|no recycl/.test(s) && !/rinse|empty/.test(text)) {
    return { emoji: '🚫', label: 'NO RECYCLE', color: 'bg-red-100 text-red-900 ring-red-200' };
  }
  if (/rinse|wipe|drain|empty|wash/.test(s)) {
    return { emoji: '💧', label: 'RINSE', color: 'bg-blue-100 text-blue-900 ring-blue-200' };
  }
  return { emoji: '🚫', label: 'NO RECYCLE', color: 'bg-red-100 text-red-900 ring-red-200' };
}
