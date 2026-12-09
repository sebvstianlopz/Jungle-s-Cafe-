# Jungle’s Café — Digital Menu

A simple, premium digital menu for **Jungle’s Café & Restaurant** (47 PR-846, Trujillo Alto, PR).
Its one job: show off the variety of dishes and get people to **visit or reserve via WhatsApp**.

- **Spanish** at `/`, **English** at `/en/`
- Hero with “Reservar por WhatsApp” + “Cómo llegar”, open-now badge and a drifting strip of real dish photos
- “Nuestros platos” photo gallery: tap a photo to see it large, or ask about the dish on WhatsApp
- Full menu as clean rows; build-your-own options and extras fold under “Ver opciones”
- “Ven a visitarnos” section with address, map, hours and a final reserve button
- Floating WhatsApp button (hidden while a reserve button is already on screen)
- Static site built with [Astro](https://astro.build): no database, nothing to log into

**Look — “Jungle Poster”:** a two-ink print style (cream paper, jungle-green ink, coral spot ink),
giant retro serif headlines (Fraunces Black, soft), DM Mono for prices and labels, dotted leaders,
outlined boxes, reversed green blocks, round photo cut-outs and the logo’s monkey as mascot.
Headings speak playful boricua (“Pa’ empezar el día”, “Cafecito”); dish names stay as on the menu.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
npm run preview  # serve the build
```

## Change the menu

Everything you would edit lives in three files:

| File | What’s in it |
|------|--------------|
| `src/data/menu.ts` | Every dish, price, option, add-on and drink (Spanish + English) |
| `src/data/site.ts` | WhatsApp/phone, Instagram, address, hours, hero copy, gallery dishes + teasers, Art and Wine |
| `src/lib/whatsapp.ts` | The pre-written WhatsApp messages (reserve, dish question, Art and Wine, general) |

Dish photos are in `src/assets/dishes/` and are referenced by file name (`image: 'huevos-turcos'`).
Astro resizes and compresses them automatically at build time.

Once the site has its final URL, set `site` in `astro.config.mjs` to enable absolute share/hreflang links.

### Check prices against the printed menu

```bash
pdftotext -layout menu.pdf menu.txt
node scripts/check-menu.mjs menu.txt
```

## Going live + QR code

1. Pick the permanent address for the menu (it must never change once QR codes are printed).
2. Set `site` in `astro.config.mjs` to that address, then run `npm run build`.
3. Upload the contents of `dist/` to that address.
4. Generate the QR code for that exact address (ask Claude: it makes it in the menu’s green and cream).

To host the menu under a sub-folder or a preview link instead of a domain root, run
`npm run build:portable`: it rewrites the built pages to use relative links
(`scripts/make-relative.mjs`).

## Design notes

See `docs/superpowers/specs/2026-11-30-jungle-poster-design.md` (current look), `docs/superpowers/specs/2026-11-30-visit-and-reserve-refocus-design.md` (structure) and `docs/superpowers/specs/2026-11-30-digital-menu-design.md` (first version).
