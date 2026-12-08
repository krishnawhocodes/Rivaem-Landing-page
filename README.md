# Rivaem — Landing Page

The parent landing page for **Rivaem Technologies Pvt. Ltd.**, a fashion and
lifestyle technology group. One company across three lots: the software sellers
trade on, the factory that cuts and sews the garment, and the group's own
retail brands.

Sister project: [`../HOR landing page`](../HOR%20landing%20page) — the House of
Rivaem manufacturing site, deployed separately.

---

## Stack

| | |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 (`@theme` tokens) + authored CSS |
| Type | Inter via `next/font/google`, self-hosted at build |
| Output | Static export (`output: 'export'`) — no server needed |
| Runtime | Node >= 20.9 |

No UI library, no animation library, no icon set. Every mark on the page is
either a client-supplied logo or an inline SVG authored in this repo.

---

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script | Does |
|---|---|
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Static export into `out/` |
| `npm run preview` | Serve the built `out/` locally |
| `npm run typecheck` | `tsc --noEmit` |

---

## Deploying to Vercel

The project is a static export, so it needs no configuration beyond pointing
Vercel at this folder.

1. Push this folder to its own GitHub repository.
2. In Vercel, **Add New → Project** and import that repository.
3. If this folder is not the repository root, set **Root Directory** to it.
4. Leave the rest on defaults — Vercel detects Next.js, runs `next build`,
   and serves the export. No environment variables are required.

Deploys are immutable and every push to the default branch ships to production.

---

## Project structure

```
Rivaem Landing page/
├── src/
│   ├── app/
│   │   ├── layout.tsx       # document shell, font, metadata
│   │   ├── page.tsx         # the landing page: section order and copy
│   │   └── globals.css      # design tokens + every authored style
│   └── components/
│       ├── Nav.tsx          # sticky nav, scroll spy, mobile menu
│       ├── Journey.tsx      # scroll sweep: reveals, --scroll, magnetism
│       ├── HeroField.tsx    # garment flats in 3D around the wordmark
│       ├── Storyboard.tsx   # drawn panel sets (line and loop)
│       ├── boards.tsx       # the panel artwork for all three boards
│       ├── Flats.tsx        # garment technical flats
│       ├── StageArt.tsx     # the four Lot 02 production scenes
│       ├── Line.tsx         # the operable production line
│       ├── Manifest.tsx     # the three-lot manifest table
│       ├── Words.tsx        # word-by-word rising headings
│       ├── Mark.tsx         # responsive logo images (hand-written srcset)
│       └── Footer.tsx       # brand directory, contact, colophon
├── public/logos/            # shipping rasters + PROVENANCE.md
├── brand/source/            # client-supplied originals, not shipped
└── docs/PRODUCT.md          # product truth and content constraints
```

### Why `Mark.tsx` exists

`images: { unoptimized: true }` is required by `output: 'export'`, and it
disables the `srcset` that `next/image` would normally generate. `Mark.tsx`
writes the `srcset`/`sizes` pairs by hand so logos still ship at the right
resolution for the viewport instead of one oversized raster everywhere.

### Why the scroll is a sweep, not an IntersectionObserver

`Journey.tsx` and `Storyboard.tsx` mark elements with a rAF-throttled scroll
sweep. An observer only fires when intersection *changes*, so a block the
reader jumps straight past — an anchor jump, a fast wheel, a restored scroll
position — can go from below the fold to above it without ever reporting
itself and stay hidden for the rest of the session. A sweep cannot miss.

---

## Design system

Tokens live in the `@theme` block at the top of `src/app/globals.css`.

| Token | Value | Use |
|---|---|---|
| `--color-paper` | `#fbfaf8` | page ground (warm white) |
| `--color-ink` | `#141210` | type (warm black) |
| `--color-ink-soft` | `#5c564f` | secondary type — 6.94:1 on paper |
| `--color-field` | `#141210` | dark section ground |
| `--color-tech` | `#ff5b22` | Lot 01 band — ground only |
| `--color-tech-ink` | `#c43c0b` | Lot 01 as text — 5.03:1 on paper |
| `--color-make` | `#b2d12e` | Lot 02 band — sampled from the HOR mark |
| `--color-make-ink` | `#5f7213` | Lot 02 as text — 5.16:1 on paper |

Rules the page holds to:

- **Inter only.** No second typeface. The annotation voice is Inter italic.
- **No icon set.** Every mark is authored SVG or a client logo.
- **Shadow only where one surface genuinely overlaps another.**
- Orange belongs to Technology and green to Manufacturing; neither appears
  outside its lot.
- All body and label colours clear WCAG AA (4.5:1) against their ground.

---

## Accessibility and degradation

- Reveal styles are scoped to `html.js`, so with JavaScript disabled the page
  renders fully composed rather than blank.
- `prefers-reduced-motion: reduce` marks everything in on the first frame and
  the scroll listener never runs again.
- The production line is a keyboard-operable group: arrow keys, `Home`/`End`,
  `aria-pressed` on each stage, and a visible focus ring.
- All motion is `transform`/`opacity` only, so it composites off the main
  thread. Measured: LCP 292 ms, CLS 0.000, 0 WebGL contexts.

---

## Content constraints

`docs/PRODUCT.md` is the source of truth. In short: **no invented facts.**

No fabricated photography, product UI, customers, testimonials, press,
metrics, capacity, MOQs, lead times, certifications, headcount, launch dates
or locations. Figures on the page are structural labels — lot numbers and
counts of named products — never performance claims. Contact addresses use
`.example` domains until real ones are supplied.

Garments are drawn as **technical flats**, the line drawings a factory cuts
from, because no garment photography exists and inventing it would be a lie on
a page selling manufacturing.

---

## Brand assets

- `public/logos/` — the rasters the site actually ships, with
  `PROVENANCE.md` recording the origin and processing of each.
- `brand/source/` — the client-supplied originals, kept for reference and
  not referenced by the build.

---

## Known gaps

- `/house-of-rivaem/` and `/blog/` are linked from the page but not yet built
  in this project. House of Rivaem lives in the sister project.
- The Journal entries are static; no CMS is wired.
- Storefront URLs for Drippr, Dripstr, DAARCK and Desva are not yet supplied.
