# Jungle’s Café — Digital Menu

A premium, phone-first digital menu for **Jungle’s Café & Restaurant** (Trujillo Alto, PR).
Guests scan the table QR code, browse, and order with their server.

- **Spanish** at `/`, **English** at `/en/`
- Light botanical design built around the café’s logo and gorilla mural
- Sticky meal switch (Desayunos · Almuerzo · Bebidas) with section chips that follow your scroll
- Tap any dish photo to see it large
- Static site built with [Astro](https://astro.build): no database, nothing to log into

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
npm run preview  # serve the build
```

## Change the menu

Everything lives in two files:

| File | What’s in it |
|------|--------------|
| `src/data/menu.ts` | Every dish, price, option, add-on and drink (Spanish + English) |
| `src/data/site.ts` | Phone, Instagram, hours, address, slogan, warnings, Art and Wine |

Dish photos are in `src/assets/dishes/` and are referenced by file name (`image: 'huevos-turcos'`).
Astro resizes and compresses them automatically at build time.

The street address is not set yet: fill in `address` in `src/data/site.ts` and the footer
link and Google structured data appear automatically. Once the site has its final URL, set `site`
in `astro.config.mjs` to enable absolute share/hreflang links.

### Check prices against the printed menu

```bash
pdftotext -layout menu.pdf menu.txt
node scripts/check-menu.mjs menu.txt
```

## Design notes

See `docs/superpowers/specs/2026-11-30-digital-menu-design.md`.
