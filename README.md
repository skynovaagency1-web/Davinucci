# Davinucci — visual food delivery

A modern, responsive food-delivery concept built with React, TypeScript, Tailwind CSS, Lucide React and Framer Motion. It combines the function of Uber Eats / Deliveroo with a Pinterest-style discovery feed and the crisp component craft of 21st.dev / shadcn UI.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production bundle
npm run preview
```

## Pages

Hash-based client-side routing (`src/pages/`), with a shared museum-hall glass chrome inspired by the cover-flow reference. All 13 pages are reachable from the **All pages** dropdown in the floating nav, the editorial menu drawer, the footer sitemap, and the visible **Every page, one glance.** directory at the bottom of the home feed:

| Route | Page |
| --- | --- |
| `#/` | Discover — hero, curated boards and the Pinterest masonry feed |
| `#/gallery` | The Gallery — interactive cover flow with a glass browser bar, side cards, left action rail, filmstrip and detail overlay |
| `#/trending` | Trending — Davinucci tv poster shelf with a radial spotlight, labelled dish posters, reflections, glowing floor dots, search, arrows and keyboard scrolling |
| `#/featured` | Your Video — Davinucci tv detail view: metadata card, centred poster with play, fanned overlapping posters, prev/next arrows and counter, category rail and keyword card |
| `#/menu` | The Full Menu — all 22 dishes grouped by category, searchable, with quick add |
| `#/boards` | Craving Boards — the five collections plus saved dishes |
| `#/kitchens` | The Kitchens — six partner restaurants with signature dishes |
| `#/orders` | Your Orders — live 4-step tracker, countdown, or an empty state with reorder |
| `#/atelier` | The Atelier — brand story, values, stats and partner kitchens |
| `#/contact` | Say Hello — validated contact form and studio details |
| `#/privacy`, `#/terms`, `#/accessibility` | Policy pages with table of contents and real content |

The two Davinucci tv screens use their own dark cinematic shell (`src/cinema/`) instead of the museum-glass chrome; every other page uses the shared chrome. Every footer link, sitemap link, menu-drawer link, address-bar switcher and bottom page navigator resolves to one of these pages.

## What's inside

- **Glassmorphic floating nav** — Davinucci emblem + wordmark, a menu trigger, delivery address & time selector, AI craving search, instant category pills, craving-boards drawer, and a cart trigger with a live item badge.
- **Editorial menu drawer** — inspired by the Blake Essence reference: a speckled cream paper pane with the emblem/wordmark, a hairline rule, an uppercase "Premium quality you can taste." statement, numbered navigation, category shortcuts and the site URL; a second pane shows three diagonally cut food-photo panels separated by cream stripes, each opening its dish.
- **Editorial hero + curated mood boards** — horizontally scrollable "craving boards" that filter the feed when selected.
- **Pinterest masonry feed** — 2 / 3 / 4 / 5 columns across breakpoints, 22 dishes from 6 restaurants with varied aspect ratios, Unsplash photography, floating badges, save-to-board, hover quick-add, dietary tags, sorting, saved-only filtering, and search.
- **Quick-view modal** — split layout with a large photo and "more from this restaurant" mini-grid on the left; description, required/optional customization radio groups and checkboxes, special instructions, quantity stepper, and a sticky price-computing Add to Order CTA on the right.
- **Slide-over cart & checkout** — delivery/pickup toggle, quantity steppers, promo codes (`DAVI10`, `FREESHIP`, `FIRSTBITE`), live subtotal / delivery / service fee / discount / total, and a live order tracker with an animated 4-step progress bar and arrival countdown.
- **Cinematic footer** — black satin with giant extruded ivory-gold "DAVINUCCI" letters, echoing the luxury editorial portrait reference, plus the footer links and contact details.

**Craft details**: a champagne / bronze / metallic-gold palette sampled from the mood reference (`#F9E7B7`, `#E6C67A`, `#EBCB7A`, `#D4B06A`, `#8A6A3A`, `#684E2E`) — warm `#FAF4E7` canvas, cream cards with sand borders, espresso `#38291B` ink, metallic gold gradient CTAs and a muted olive-bronze for live status; locally bundled DM Sans + Instrument Serif, 12–14px button type, spring lifts, hover image zoom, glass pills and toast feedback.

All state is client-side mock data in `src/data/dishes.ts` and a lightweight React context in `src/store/AppContext.tsx`. No backend or API keys are required.
