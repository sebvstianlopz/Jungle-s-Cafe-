# Jungle's Café — Refocus the digital menu on visits and reservations

## Context
The first version (already built and pushed on `claude/charming-pasteur-pkkok6`) is a table-side menu: it opens straight onto the dishes and is detailed and option-heavy. The user's new brief changes the single objective. The **menu link must win people's attention by showing the variety of plates and inspire them to visit or reserve**. It must stay simple, minimal, cultural, jungle, premium and engaging, with a **WhatsApp button** for any question. Every design decision serves "visit us / reserve with us."

We rework the existing Astro site and do not start over. These all stay: the menu data (`src/data/menu.ts`, full and price-checked), the real photos, logo, mural, light botanical tokens (`src/styles/global.css`), bilingual pages, image pipeline (`src/lib/images.ts`), photo sheets and structured data.

## Answers from the user
- **WhatsApp:** same number as the phone, (787) 967-9697, so links go to `https://wa.me/17879679697?text=…`.
- **Address:** 47 PR-846, Trujillo Alto, PR 00976. It gets a "Cómo llegar" button that opens Google Maps.
- **Reservations:** a pre-written WhatsApp message (date, time, party size), which staff confirm by hand.

## New page flow (phone-first, Spanish at `/`, English at `/en/`)
1. **Hero (first screen sells the visit).** A slim top bar holds the logo and an ES | EN toggle. Below it is a warm headline in Fraunces, e.g. *"Brunch con sabor boricua en el corazón de Trujillo Alto"*, with the subline "Desayunos y almuerzos · todo el día". A live **Abierto ahora / Cerrado** badge and today's hours sit beside the headline. Two CTAs follow: the primary **"Reservar por WhatsApp"** and the secondary **"Cómo llegar"**. The hero visual is the gorilla-mural arch beside a gently auto-drifting strip of dish photos, so variety shows within the first second.
2. **"Nuestros platos" signature gallery (the showcase).** All 12 real photos as large, swipeable cards (scroll-snap carousel on phone, grid on desktop). Each card shows the photo, name, price and one appetizing line, and a quiet **"Pregunta por este plato"** WhatsApp link pre-filled with the dish name. Tapping the photo opens the existing large-photo sheet.
3. **Art and Wine.** A compact card right after the gallery, with **"Reserva tu espacio"** opening WhatsApp pre-filled for Art and Wine. (Moved below the gallery because the dishes now lead. It's still a key reason to reserve.)
4. **Full menu, simplified.** The sticky meal switch (Desayunos · Almuerzo · Bebidas) and section chips stay. Items become **clean, minimal rows**: name, price, one-line description and a veggie leaf. Dishes with photos get a small thumbnail. The build-your-own steps, protein price ladders and extras fold under a native `<details>` **"Ver opciones"** toggle, so the full accurate info is still there but out of the way. Sides and drinks keep their compact lists.
5. **"Ven a visitarnos" (the closing pitch).** Address with a map button, hours with the open-now badge, WhatsApp, phone and Instagram, the slogan, and one last **"Reserva tu mesa"** CTA. The food warnings stay in small print at the very end.
6. **Floating WhatsApp button.** A pill fixed at bottom-right (safe-area aware) with the WhatsApp glyph and "Escríbenos". It appears once the hero CTA scrolls out of view, so the two never double up, and opens a general pre-filled question.

**Cultural and minimal:** Spanish-first copy with Puerto Rican warmth (criollo dish names kept in Spanish), the café's own mural as the hero art, fewer borders and boxes, more whitespace, one accent color (coral) for prices and CTAs, and botanical line-art used sparingly.

## WhatsApp messages (built in one helper, URL-encoded)
- Reserve: *"¡Hola Jungle's! 🌿 Quisiera reservar una mesa. Fecha: __ · Hora: __ · Personas: __"*
- Dish: *"¡Hola! Tengo una pregunta sobre el plato {dish}."*
- Art and Wine: *"¡Hola! Quiero reservar para el próximo Art and Wine. Personas: __"*
- General: *"¡Hola Jungle's! Tengo una pregunta."*
Each has an English version for `/en/`.

## Implementation steps
1. **Data:** in `src/data/site.ts`, set `address` (street "47 PR-846", city "Trujillo Alto", region "PR", postalCode "00976", mapsUrl from a Google Maps query), add `whatsapp: '17879679697'`, hero copy, CTA labels and the messages above, plus a `signature` list (the ids of the 12 photographed dishes in showcase order). Add a short `teaser{es,en}` one-liner to items that need a shorter description than `desc`.
2. **Helper:** `src/lib/whatsapp.ts` with `waLink(lang, kind, dish?)`, returning the encoded `wa.me` URL.
3. **Components** (new or reworked in `src/components/`):
   - `Hero.astro` replaces `Header.astro`: top bar, headline, open-now and hours, CTAs, mural arch and a photo strip (CSS transform marquee, paused under reduced motion).
   - `Signature.astro` (new): the scroll-snap gallery using `dishImage()` and the existing sheet markup (moved out of `DishCard` into a shared `DishSheet.astro`).
   - `MenuItem.astro` replaces `DishCard.astro` for the full menu: a minimal row with an optional thumbnail, and `<details>` for steps, tiers, extras and notes (reusing the current tier and step markup).
   - `ArtWineCard.astro`: CTA becomes the WhatsApp reserve link.
   - `Visit.astro` replaces the main part of `Footer.astro` (address, map, hours, open-now script reused, contacts, final CTA). The warnings and copyright stay in a slim footer.
   - `WhatsAppFab.astro` (new): fixed pill, shown via IntersectionObserver on the hero CTA.
   - `Icon.astro`: add a light-line WhatsApp glyph.
4. **Layout:** reorder `src/layouts/MenuPage.astro` to Hero → Signature → Art and Wine → MenuNav and menu → Visit → footer → FAB. Update the JSON-LD with `address` (PostalAddress), `hasMap`, `acceptsReservations: true` and `telephone`, and update the title and description for discovery ("Brunch en Trujillo Alto…").
5. **Clean-up:** remove the "¡Llama y ordena!" header button (WhatsApp replaces it, and the phone stays in Visit). Delete superseded components and update the README and design doc.

## Verification
- `npm run build`, then the preview server; Playwright at 390×844 (DPR 2 for the screenshots shared with the user) and 1440×900, for `/` and `/en/`:
  - The first phone screen shows the headline, both CTAs and dish photos.
  - The gallery swipes, the photo sheet opens and closes, and `<details>` expands.
  - The FAB appears only after the hero CTA leaves view and never covers a CTA.
  - There's no horizontal scroll and no console errors.
- Every WhatsApp link decodes to the right number and message, in both languages.
- `node scripts/check-menu.mjs` still passes, so no prices changed.
- Lighthouse mobile scores at least 95 for performance and accessibility.
- With reduced motion, the marquee and reveals are static.
- Commit and push to `claude/charming-pasteur-pkkok6`.
