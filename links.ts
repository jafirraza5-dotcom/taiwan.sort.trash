import type { Item } from '@/data/items';

export function affiliateLink(item: Item): string {
  if (item.affiliateUrl) return item.affiliateUrl;
  return `https://shopee.tw/search?keyword=${encodeURIComponent(item.ecoSwap)}`;
}

export const KOFI_URL = 'https://ko-fi.com';
