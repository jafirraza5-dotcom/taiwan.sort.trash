export type ItemArt =
  | 'bottle'
  | 'bobaCup'
  | 'bag'
  | 'bento'
  | 'carton'
  | 'battery'
  | 'electronics'
  | 'receipt'
  | 'skewer'
  | 'cosmetics'
  | 'bulb'
  | 'paper'
  | 'can'
  | 'foam';

const paths: Record<ItemArt, string> = {
  bottle: 'M10 2h4v3.2c0 .9.4 1.7 1 2.3A5 5 0 0 1 17 11v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9c0-1.4.6-2.7 1.6-3.5.6-.6 1-1.4 1-2.3V2h.4Zm1 4v14h2V6',
  bobaCup: 'M8 3h8l-1 3H9L8 3Zm1 3h6l1.2 13a2 2 0 0 1-2 2.2H9.8a2 2 0 0 1-2-2.2L9 6Zm-.7 6h7.4M8.8 15h6.4M10.8 9.5l.7 8.5m2.5-8.5-.7 8.5',
  bag: 'M5 8h14l-1.2 11a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Zm3 0V6a4 4 0 0 1 8 0v2M9 12v3m6-3v3',
  bento: 'M4 8h16a1 1 0 0 1 1 1v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a1 1 0 0 1 1-1Zm0-1V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1M9 12h6m-6 3.5h6',
  carton: 'M6 3h9l3 3v15a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm2 0v5h5V3M8 12h8m-8 4h8',
  battery: 'M9 2h6M10 2v3h4V2M7 5h10a1 1 0 0 1 1 1v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1Zm2 6v5m4-5v5',
  electronics: 'M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm-2 3h12M10 18h4',
  receipt: 'M6 2h12v20l-2-1.5L14 22l-2-1.5L10 22l-2-1.5L6 22V2Zm3 5h6M9 10h6M9 15h4',
  skewer: 'M6 21 19 8m-2-2 3 3M9 7l1-3 4 2-1 3-4-2Zm5 5 1-3 4 2-1 3-4-2Z',
  cosmetics: 'M7 21h10M8 17h8a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1Zm3-4h2v4h-2v-4Zm1-11a4 4 0 0 1 4 4c0 1.6-1 2.7-2 3.7-.6.6-1 1.4-1 2.3h-2c0-.9-.4-1.7-1-2.3-1-1-2-2.1-2-3.7a4 4 0 0 1 4-4Z',
  bulb: 'M9 2h6v6l2 3v2h-4v9h-2v-9H7v-2l2-3V2Zm-2 0h10',
  paper: 'M8 2h8l4 4v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm8 0v4h4M9 12h6m-6 4h6',
  can: 'M7 4h10v16a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V4Zm0 0c0-1.2 2.2-2 5-2s5 .8 5 2M7 9c1.4.8 3.2 1.2 5 1.2s3.6-.4 5-1.2',
  foam: 'M4 13h16M6 13a6 6 0 0 1 12 0M8 17h8m-6 3h4M9 7c-1 1-1 2 0 3s1 2 0 3',
};

export function ItemIllustration({ art, className }: { art: ItemArt; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d={paths[art]} />
    </svg>
  );
}
