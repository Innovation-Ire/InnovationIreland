# Innovation Ireland — website

SvelteKit + TypeScript + plain CSS. No Tailwind, no animation library, no CMS yet.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build
npm run check    # svelte-check (types + unused CSS)
```

## What's here

No auth, no database, no admin — all content lives in typed arrays under `src/lib/data/`.

```
src/
  app.css                     design tokens, layout helpers, reveal animation
  app.html                    font (Schibsted Grotesk)
  lib/
    motion.ts                 reveal / scrollProgress / tilt actions
    analytics.ts              PostHog, only after consent
    data/                     content arrays, plus ireland-dots.ts (generated map grid)
    components/
      Nav  Footer  Button  Sticker  PageHero  ConsentToast
      IrelandMap              interactive pixel map (`tone` dark/light, `mini` locator mode)
      CommunityCards  EventList  ProjectWall  PartnerLogos  ScrollText
      sections/               homepage-only sections (Hero, PhotoRail, Story, Cta)
  routes/                     one folder per page
```

## Design rules

- White page, near-black ink, Irish flag green `--green` as the main colour, orange
  `--orange` and yellow only for stickers and small accents.
- Page headers are full-bleed flag green on graph-paper grid lines (`.green.grid-lines`);
  tinted sections use the same grid, faintly.
- No cream backgrounds, no italic or underlined words for emphasis, no handwriting fonts.
- Craft comes from real objects: photo prints with white borders, die-cut stickers,
  event tickets with a tear-off stub. Use real photos (`src/lib/data/photos.ts`) wherever
  possible.
- Buttons follow Notra UI's depth button (gradient face, top highlight, squircle corners)
  made into a thick silicone key that squashes when pressed. Variants: `primary`,
  `secondary`, `outline`.
- The analytics prompt is a small corner card, never a page-wide banner.

## Motion

All of it is switched off under `prefers-reduced-motion`.

| Action / component | What it does |
| --- | --- |
| `use:reveal={i}` | fades and slides an element in once, staggered by `i` |
| `use:scrollProgress` | writes `--p` (0 → 1) as the element crosses the viewport; CSS does the rest |
| `use:tilt={deg}` | pointer-driven 3D tilt via `--rx` / `--ry` |
| `IrelandMap` | square-pixel map; pixels near the cursor (or a tap) glow and grow, then fade back on a spring |
| `ScrollText` | words light up one after another while scrolling |
| `PhotoRail` | two rows of photo prints on a 3D plane that slide and flatten with scroll |
| `Cta` | a stack of photo prints that fans out as it scrolls in |

### Regenerating the map

`ireland-dots.ts` is a regular grid sampled from the Natural Earth 1:10m "map units"
outlines for Ireland and Northern Ireland. Community positions come from real lat/lon in
`communities.ts`, so adding a community only needs its coordinates.

## Events

`src/lib/data/events.json` has three lists: `upcomingEvents` (the first is shown as "Next up"),
`recentEvents` (dated write-ups of what has happened, sorted newest first) and `pastEvents`
(the older photo gallery). When an upcoming event finishes, move it into `recentEvents`
with its date and a line about how it went. `npm run add-event` handles the other two lists.

## Content still to come

Everything below is deliberately unfinished rather than invented. Search for `TODO`.

- Real join / start-a-community links (`src/lib/data/site.ts` → `links`)
- Socials and nonprofit registration details (`Footer.svelte`)
- Community descriptions written by the people who run each community
- Real member projects: name, builder, one-sentence description, photo
- Partner names and logos — nobody gets listed until they've said yes
- The Dublin hackathon date, once it's fixed
