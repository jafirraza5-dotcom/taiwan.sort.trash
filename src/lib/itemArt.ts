import type { Item } from '@/data/items';
import type { ItemArt } from '@/components/ItemIllustration';

export function itemArt(item: Item): ItemArt {
  const n = `${item.name} ${item.materialCode}`.toLowerCase();
  if (/battery|vape|power bank|ups un/.test(n)) return 'battery';
  if (/led|bulb|tube|fluorescent/.test(n)) return 'bulb';
  if (/phone|laptop|tablet|charger|cable|earphone|mouse|keyboard|fan|kettle|hair dryer|vacuum|drill/.test(n)) return 'electronics';
  if (/receipt|invoice|e-invoice|waybill/.test(n)) return 'receipt';
  if (/skewer|joss|ghost money/.test(n)) return 'skewer';
  if (/lipstick|lotion|serum|cosmetic|toothbrush|floss|swab|mask|nail|cushion|deodorant|spray/.test(n)) return 'cosmetics';
  if (/boba|drink cup|coffee cup|cold cup|tumbler|yakult/.test(n)) return 'bobaCup';
  if (/carton|tetra|gable|juice|milk|broth/.test(n)) return 'carton';
  if (/bento|lunch box|takeout|bowl|dinner|omelet|noodle/.test(n)) return 'bento';
  if (/bag|wrap|film|mailer|pouch|net|liner|tote/.test(n)) return 'bag';
  if (/foam|styrofoam|epe|cushion/.test(n)) return 'foam';
  if (/can|tin/.test(n)) return 'can';
  if (/paper|cardboard|box|newspaper|magazine|book|note|envelope|egg tray|office/.test(n)) return 'paper';
  return 'bottle';
}
