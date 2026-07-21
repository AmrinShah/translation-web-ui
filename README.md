# Verbatim Translations — Next.js 15

A production-ready **Next.js 15 (App Router) + React 19** migration of the original
Verbatim Translations website. The UI is preserved 1:1 — same layout, spacing,
colors, typography, animations, and responsive behavior — with every page split
into reusable React components.

## Requirements

- Node.js **18.18+** (or 20+)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint (next/core-web-vitals)
```

## Routes

| Route | Source page |
| --- | --- |
| `/` | Home |
| `/services` · `/services/[slug]` | Services list · Service detail |
| `/documents` · `/documents/[slug]` | Documents list · Document detail |
| `/languages` · `/languages/[slug]` | Languages list · Language detail |
| `/pricing` | Pricing |
| `/resources` | Resources |
| `/order` | Order (multi-step start) |
| `/about` · `/contact` · `/faq` | About · Contact · FAQ |

The three detail routes (`services/`, `documents/`, `languages/[slug]`) render the
canonical detail content the original template shipped (Certified Translation /
Birth Certificate / Spanish → English), matching the original behavior where every
card linked to a single detail page. Any slug resolves — common ones are
pre-rendered via `generateStaticParams`.

## Project structure

```
app/
  layout.js            Root layout, Inter font (next/font), global metadata
  globals.css          Base resets, keyframes, hover helpers
  page.js              Home
  <route>/page.js      One file per route
  <route>/[slug]/page.js
  icon.svg             Favicon
  not-found.js         404
components/
  layout/   Navbar, Footer, FooterSimple
  ui/       ImageSlot
  home/     HomeCapabilities (tabbed showcase — client)
  documents/, languages/  Search browsers (client, live filtering)
  contact/  ContactForm (client, controlled)
  order/    OrderClient (client, controlled, live total)
lib/
  sx.js     CSS-string → React style-object helper
  slug.js   slugify()
next.config.js         Remote image config (Unsplash)
```

## Notes on the migration

- **Styling.** The original site was authored entirely with inline CSS. To keep
  the result pixel-identical, styles are preserved verbatim as strings and
  converted to React style objects by `lib/sx.js`. Global rules that can't be
  inline (`@keyframes`, the FAQ `<details>` marker, and the hover states the
  original expressed declaratively) live in `app/globals.css`.
- **Shared sections** (Navbar, Footer, hero tiles, forms) are reusable components.
  The Navbar adapts its active item and right-hand actions per page via props.
- **Interactivity** is real React: the Home capability tabs, the Documents /
  Languages search filters, and the Contact + Order forms are controlled client
  components with `useState`. The Order summary total recalculates live from the
  selected add-ons.
- **Images** use `next/image`. All imagery is remote (Unsplash) and is allow-listed
  in `next.config.js`; Unsplash attribution overlays are preserved. There are no
  local binary assets to bundle.
- **Fonts.** Inter is loaded through `next/font/google` (self-hosted at build,
  no external font request at runtime).

This is a straight migration — no redesign. The original was built with an inline-
style component system (not Bootstrap), so no Bootstrap classes were present to
carry over.
