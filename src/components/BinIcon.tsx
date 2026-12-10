import { Recycle, Trash2, BatteryCharging, Zap, Flame, Droplet, CupSoda, Package, Sparkles, ChefHat } from 'lucide-react';

const icons = {
  recycle: Recycle,
  trash: Trash2,
  battery: BatteryCharging,
  zap: Zap,
  flame: Flame,
  droplet: Droplet,
  cup: CupSoda,
  package: Package,
  beauty: Sparkles,
  chef: ChefHat,
} as const;

export function BinIcon({ icon, className }: { icon: string; className?: string }) {
  const Icon = icons[icon as keyof typeof icons] ?? Recycle;
  return <Icon className={className} strokeWidth={2} />;
}
