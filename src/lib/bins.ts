export type BinStyle = {
  label: string;
  badge: string;
  dot: string;
  icon: 'recycle' | 'trash' | 'battery' | 'zap' | 'flame' | 'droplet' | 'cup' | 'package' | 'beauty' | 'chef';
};

export function binStyle(bin: string): BinStyle {
  if (bin.startsWith('Plastic Containers')) {
    return { label: bin, badge: 'bg-sky-50 text-sky-800 ring-sky-200', dot: 'bg-sky-600', icon: 'cup' };
  }
  if (bin.startsWith('Paper Containers')) {
    return { label: bin, badge: 'bg-amber-50 text-amber-900 ring-amber-200', dot: 'bg-amber-600', icon: 'package' };
  }
  if (bin.startsWith('Plain Waste Paper')) {
    return { label: bin, badge: 'bg-jade-50 text-jade-800 ring-jade-200', dot: 'bg-jade-600', icon: 'recycle' };
  }
  if (bin.startsWith('Clean Plastic Bags')) {
    return { label: bin, badge: 'bg-teal-50 text-teal-800 ring-teal-200', dot: 'bg-teal-600', icon: 'package' };
  }
  if (bin.startsWith('General Trash')) {
    return { label: bin, badge: 'bg-slate-100 text-slate-700 ring-slate-300', dot: 'bg-slate-500', icon: 'trash' };
  }
  if (bin.includes('Battery') || bin.includes('Lead-Acid')) {
    return { label: bin, badge: 'bg-red-50 text-red-800 ring-red-200', dot: 'bg-red-600', icon: 'battery' };
  }
  if (bin.includes('Electronics') || bin.includes('Appliances') || bin.includes('Lighting')) {
    return { label: bin, badge: 'bg-orange-50 text-orange-800 ring-orange-200', dot: 'bg-orange-500', icon: 'zap' };
  }
  if (bin.includes('Food Waste') || bin.includes('Cooking Oil')) {
    return { label: bin, badge: 'bg-lime-50 text-lime-900 ring-lime-300', dot: 'bg-lime-600', icon: 'chef' };
  }
  if (bin.includes('Glass')) {
    return { label: bin, badge: 'bg-cyan-50 text-cyan-800 ring-cyan-200', dot: 'bg-cyan-600', icon: 'droplet' };
  }
  if (bin.includes('High-Pressure')) {
    return { label: bin, badge: 'bg-rose-50 text-rose-800 ring-rose-200', dot: 'bg-rose-600', icon: 'flame' };
  }
  if (bin.includes('Metal')) {
    return { label: bin, badge: 'bg-slate-100 text-slate-800 ring-slate-300', dot: 'bg-slate-600', icon: 'package' };
  }
  if (bin.includes('Styrofoam') || bin.includes('Other Plastics')) {
    return { label: bin, badge: 'bg-indigo-50 text-indigo-700 ring-indigo-200', dot: 'bg-indigo-400', icon: 'package' };
  }
  return { label: bin, badge: 'bg-jade-50 text-jade-800 ring-jade-200', dot: 'bg-jade-600', icon: 'recycle' };
}
