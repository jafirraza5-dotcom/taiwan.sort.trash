import type { Item } from '@/data/items';
import { loadImpact, impactMessage } from './impact';
import { splitName } from '@/components/ItemCard';

export const APP_URL = 'https://taiwan-sort-and-redu-3c36.bolt.host';
export async function shareItem(item: Item): Promise<boolean> {
  const [en, zh] = splitName(item.name);
  const text = [
    `Where does this go? — ${en}${zh ? ` (${zh})` : ''}`,
    ``,
    `Bin: ${item.bin}`,
    ``,
    `Prep:`,
    ...item.prepSteps.map((s, i) => `${i + 1}. ${s}`),
    ``,
    `Eco swap: ${item.ecoSwap}`,
    ``,
    `More: ${APP_URL}`,
  ].join('\n');

  if (navigator.share) {
    try {
      await navigator.share({ title: `${en} — Taiwan Sort & Reduce`, text });
      return true;
    } catch (e) {
      if ((e as Error).name === 'AbortError') return false;
    }
  }
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export async function shareImpact(): Promise<boolean> {
  const text = `${impactMessage(loadImpact())}\n\nJoin me: ${APP_URL}`;
  if (navigator.share) {
    try {
      await navigator.share({ title: 'My Taiwan impact', text });
      return true;
    } catch (e) {
      if ((e as Error).name === 'AbortError') return false;
    }
  }
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export async function shareQuizResult(): Promise<boolean> {
  const scoreEl = document.querySelector('.font-mono-code.text-3xl');
  const text = `I scored ${scoreEl?.textContent ?? '5/5'} on the Taiwan Sorting IQ quiz! Can you beat me?\n\nTry it: ${APP_URL}`;
  if (navigator.share) {
    try {
      await navigator.share({ title: 'Taiwan Sorting IQ', text });
      return true;
    } catch (e) {
      if ((e as Error).name === 'AbortError') return false;
    }
  }
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
