# Da Andrea — prototype

Astro + Tailwind v4, GSAP ScrollTrigger, MapLibre GL. Three languages: SK (default, `/`), EN (`/en/`), IT (`/it/`).

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

- Texts: `src/i18n/content.ts` (the hero message is the editable field).
- Layout & tokens: `src/components/Home.astro`, `src/styles/global.css` (values = Figma "Da Andrea" variables).
- Two-state pinned scroll scenes: `src/scripts/motion.ts` — desktop (≥1024 px) without reduced motion only; on mobile GSAP is never downloaded.
- Map: `src/scripts/map.ts` — OpenFreeMap vector tiles, flat → tilted 3D maquette on hover; desktop with a mouse only, lazy-loaded. Mobile shows the static image.
- Headings use DM Serif Display as a stand-in for GOAT Display: drop the GOAT font files in and add an `@font-face` named `GOAT Display`.
