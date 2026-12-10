# Project memory

## Product intent & audience

- "Taiwan Sort & Reduce" PWA: helps users in Taiwan sort household waste correctly and reduce waste via eco-swap tips; audience includes residents, international students/expats, and travelers.
- Data: embedded CSV-style dataset of ~100 items with bilingual names (EN + Traditional Chinese), material composition, Taiwan bin category, numbered prep/disposal steps, eco tip, optional `affiliateUrl`.
- Bins covered: General Trash, Plastic/Paper/Metal/Glass Containers, Plain Waste Paper, Paper Containers, Food Waste, Batteries/3C.
- Monetized via Shopee affiliate links + Ko-fi donations; free, independent educational project with transparent disclosures.
- Upgraded to "editorial-grade civic/lifestyle app" with rich visual identification (item art + standardized color-coded dustbin signs).

## Brand personality & voice

- Practical, trustworthy, eco-minded; bilingual EN/zh-TW labeling throughout.
- Monetization tone: transparent, non-pushy; donation tiers (Bubble Tea Fuel NT$50, Sorting Star NT$150, Eco Champion NT$500).
- Editorial, refined tone; visual system uses Taiwan-standard dustbin colors rather than arbitrary palette choices for badges.

## Visual design & UX direction

- Editorial palette: slate-charcoal text (#1E293B), warm off-white bg (#F8FAFC), forest/jade accents (#0F5132), crisp 1px borders (#E2E8F0), soft shadows.
- Standardized Taiwan dustbin badge colors: Red #DC2626 (General Trash 一般垃圾), Blue #2563EB (Containers 容器類), Green #16A34A (Plain Waste Paper 一般紙類), Teal #0D9488 (Paper Containers 廢紙容器), Orange #EA580C (Food Waste 廚餘), Amber #D97706 (Batteries/3C). Each badge has a distinct symbol (trash-bin, bottle/recycle, stacked paper, coated cup, organic bowl, battery/hazard).
- Custom line-art SVG item illustrations (14 drawings covering all items: boba cup, receipt, battery, carton, bento box, bag, bottle, etc.) shown on every card and detail view.
- Prep Action Sign badges (💧 RINSE, 📏 FLATTEN, ✂️ PEEL/REMOVE, 🔋 TAPE ENDS, 🚫 NO RECYCLE) derived automatically from prep steps; visible on card without opening detail.
- Typography: bold tracking-tight headings, monospace tags for material codes (#1 PET, #5 PP).
- Mobile-first four-tab bottom nav: Sort Lookup, Night Market, Student Guide, Plastic #1–#7.
- Horizontal filter chips: shrink-proof, trailing padding so last chip ("General Trash") never clips on mobile.
- City selector pill (map-pin) beside search: All Taiwan / Taipei City / New Taipei / Taichung-South; drives city-specific home notes.
- Detail modal: monospace code, bin badge, numbered steps, eco tip, Eco Swap affiliate action, Quick-Share (native share/clipboard), plus "Show Crew (給清潔隊看)" full-screen flashcard — dustbin-color-drenched background with large zh-TW category name for communicating with truck crew.
- Home: editorial header, hero card, quick-cards, impact widget, city notes, 5-question "Test Your Taiwan Sorting IQ" visual quiz with score and 1-tap shareable result badge to LINE/WhatsApp/clipboard.
- Impact tracker ("I Used My Eco-Cup/Reusable Box Today"), milestone badges; on-device persistence.
- Dismissible browser-specific PWA install banner; service worker offline caching; lazy-loaded images.

## Decisions, constraints & rationale

- Vite + React; JSX, Tailwind, lucide-react icons, `@/` alias per `.bolt/prompt`.
- Custom SVG illustration set (14 drawings) chosen over per-item art to cover 100 items compactly.
- Prep action signs auto-derived from item prep steps (no per-item manual tagging).
- Bin badge colors centralized in shared utility; now aligned to Taiwan-standard sorting colors.
- City rules encoded client-side: Taipei blue bags, flat Mon/Fri vs 3D Tue/Thu/Sat; New Taipei pink bags + bone rules; Taichung/south regular bags.
- Quiz pulls real items from dataset across all six categories; share message includes app link for referrals.
- Scanner tab previously removed (non-functional); resin-picker content lives in Plastic #1–#7 tab.
- Affiliate: Eco Swap opens prefilled Shopee Taiwan search; `affiliateUrl` overrides; footer disclosure.
- Impact/share data in localStorage; no backend.
- Fixed crash from missing HeroBanner import; reported "missing file" errors later were stale (files existed, build clean).

## Open questions & assumptions

- Dataset is static/embedded; assume no backend needed.
- City Tips covers general rules + Taipei/New Taipei/Taichung-south; other cities pending.
- App link in share/quiz messages points to Bolt preview URL — update once custom domain exists.
- Pending from user: real Ko-fi URL, actual Shopee affiliate IDs/tags; donation tier amounts may change.
- Unresolved: PWA-only distribution vs. Play Store packaging vs. Expo native rebuild.