# Jungle's Café — "Jungle Poster" visual redesign

## Context
The site (Astro, branch `claude/charming-pasteur-pkkok6`) already has the right **structure and goal**: show the variety of dishes and drive visits and reservations through WhatsApp. That means a hero with Reservar/Cómo llegar, the "Nuestros platos" gallery, Art and Wine, the full menu with "Ver opciones", "Ven a visitarnos", and a floating WhatsApp button. The user shared three reference menus (a cobalt coffee price list, the green "MENU / DELISH" diner sheet, and "MONDAY BREWS") and asked for **our own standout version inspired by their taste**, not a copy. This plan changes the **look and voice**, not the structure, data or functionality.

### The user's design taste, read from the references
- **Poster over web UI:** it reads like a printed sheet. Type and layout do the work, with no glass, soft shadows or floating cards.
- **One strong ink on paper:** cream stock with a single bold color, or the same reversed. Flat and confident.
- **Giant type as the artwork:** "MENU", "MONDAY BREWS" and "OPEN DAILY" are set so huge they become graphics, with small, quiet body text for contrast.
- **Menu craft:** dotted leaders from name to price, ruled lines, rounded outlined boxes, a reversed solid block for add-ons, ★ stars marking favorites, and periods after section titles ("Basic Coffee.").
- **Retro, playful personality:** a 60s–70s café feel, mascot line drawings (the rooster, the cup character), and witty names.
- **Photos sparingly, as objects:** top-down round cups cut out and placed off-center, some running off the edge.

### What makes ours unique (the concept)
**"Jungle Poster": a two-ink, 70s-salsa-cover-meets-jungle menu.**
- **Puerto Rican roots:** the fat soft serif and two-color print of 70s salsa record covers and hand-painted bodega signs (*rotulación*), with playful boricua copy.
- **Our own mascot:** the **monkey from the Jungle's logo** shows up the way the rooster and cup character do in the references: peeking from the hero, hanging off the hours block, on the WhatsApp button.
- **Our photos as round cut-outs:** the dishes are shot top-down on round plates, so they become **circular cut-outs** like the coffee-poster cups, placed asymmetrically and sometimes running off the edge. They're the only full color on the page, so the food pops.
- **A two-color print signature:** green plus a coral "spot ink" for stars, prices and CTAs, and one subtle print-offset (misregistration) effect on the biggest headline.

## Decisions (user-confirmed)
- **Inks:** cream paper `#F3EBDC` and **jungle green ink `#1F4A33`** for all type, rules and boxes. **Coral spot ink `#E0582B`** only for ★ stars, prices and CTA accents (darkened where needed for text contrast ≥ 4.5:1).
- **Display type:** a **retro chunky serif**, Fraunces at weight 900 with SOFT 100 and WONK (the Cooper/70s soul look; already installed). Add **DM Mono** (`@fontsource/dm-mono`) for prices, hours and small labels to give the typewriter-menu feel. Manrope stays for readable body text. Allura is kept only as a rare script accent ("¡Todo el día!", "Art and Wine").
- **Voice:** **playful boricua** headings. Dish names stay exactly as on the menu, and the nav keeps the plain names for clarity.

## Look, section by section (phone first)
1. **Hero:** a small monkey/logo mark and an ES | EN toggle. The headline is huge and stacked, **"BRUNCH / CON SABOR / BORICUA."**, with a coral period and a subtle coral print-offset shadow. One or two **circular dish cut-outs** sit off-center, one running off the right edge with a ★ sticker. Below: an eyebrow line in DM Mono, "TRUJILLO ALTO · PR", and the open-now badge. CTAs are a **solid green pill "Reservar por WhatsApp"** (coral icon circle) and an **outlined pill "Cómo llegar"**. The hours run in mono.
2. **Ticker band** (replaces the drifting photo strip): a full-width green band with cream all-caps type scrolling *"DESAYUNOS ★ ALMUERZOS ★ CAFECITO ★ BATIDAS ★ JUGOS NATURALES ★"*. It's static under reduced motion.
3. **"Nuestros platos."**: a 2-column grid on phone (4 on desktop) of **round photo cut-outs** with a thin green ring and coral ★ stickers for favorites. Under each: the name, a dotted leader, the price in coral mono, and the one-line teaser. A small outlined WhatsApp "pregunta" chip. Tapping the photo opens the existing sheet, restyled flat.
4. **Art and Wine:** a **reversed block** (solid green, cream type) with "Art and Wine" in script, the painting thumbnails as tilted taped "prints", $45, and the "Reserva tu espacio" WhatsApp pill.
5. **Full menu:** a giant title **"EL MENÚ."** The sticky nav becomes a **flat cream bar with a green rule** (no blur or shadow): meal tabs as an outlined segmented pill, plus chips. Each meal gets a huge retro heading with the plain name as a mono eyebrow:
   - Desayunos → **"Pa' empezar el día."** (EN: *"To start the day."*)
   - Almuerzo → **"Pa'l almuerzo."** (*"Lunch time."*)
   - Bebidas → **"Pa' tomar."** (*"Something to sip."*)
   - Sections: Cremas → *"Cremas calientitas"*, Platos → *"Los favoritos de la casa"* / *"Platos"*, Creaciones → *"A tu manera"*, Acompañantes → *"Pa' acompañar"*, Sopas → *"Sopitas del día"*, Ensaladas → *"Algo fresquecito"*, hot drinks → *"Cafecito"*, cold drinks → *"Bien frías"*. The English versions are lighter but keep some Spanish ("Cafecito").
   - **Items:** `Name ……… $18` with dotted leaders and the price in mono, a ★ for favorites, and the description in small Manrope underneath. Sections on desktop sit in **rounded outlined boxes** (the DELISH grid). **"Ver opciones"** opens into a **reversed green "EXTRAS" block** (MONDAY BREWS add-ons) for add-ons, with steps and tier ladders as dotted-leader lists.
6. **"¡ABIERTO TODOS LOS DÍAS!"**: replaces the Visit section header. It's a huge retro block (OPEN DAILY style) split into ruled columns: hours (mono), address with Cómo llegar, and follow/contact. The monkey mascot hangs off the block's edge. Then the slogan in big italic retro serif, the final "Reserva tu mesa" CTA, and the small-print warnings.
7. **WhatsApp button:** a solid green pill with a coral glyph circle, flat with no glow. Same show/hide logic.

**Removed from the current look:** the double-bezel cards, soft shadows, backdrop blur, gradients, arch photo frames and pastel sage chips. Kept: the faint paper grain (it suits the print feel).

## Implementation steps
1. **Assets:** crop the **monkey** out of `src/assets/brand/logo.png` into `src/assets/brand/monkey.png` (transparent). Add `src/components/LineArt.astro` (single-ink SVG monstera, palm and coffee-cup line drawings) and a ★ sticker SVG in `Icon.astro`. Install `@fontsource/dm-mono`.
2. **Tokens** in `src/styles/global.css`: replace the palette and shadows with paper, ink, coral and coral-text. Add the type scale (`--display` Fraunces 900 SOFT 100 WONK 1, `--mono`), rule and dotted-leader utilities (`.leader`), `.box` (rounded outline), `.reverse` (green block), `.cutout` (circle photo + ring) and `.star`. Remove `.bezel`.
3. **Data:** extend `src/data/types.ts` with optional `display?: L` on `Meal` and `Section`, and fill the playful titles in `src/data/menu.ts` (headings only; names and prices untouched). Add `ticker` and the hero lines to `src/data/site.ts`.
4. **Restyle and adjust components:** `Hero.astro` (stacked headline, cut-outs, ticker moved out into a new `Ticker.astro`), `Signature.astro` (round cut-outs, dotted leaders), `DishSheet.astro` (flat), `ArtWineCard.astro` (reversed block), `MenuNav.astro` (flat bar, no blur; scroll-spy logic unchanged), `MenuItem.astro` (leader rows, reversed EXTRAS block), `Drinks.astro` (leader lists and size columns, boxed), `Visit.astro` ("¡ABIERTO TODOS LOS DÍAS!" block and monkey), `WhatsAppFab.astro`, `OpenBadge.astro` (outlined mono badge).
5. **Layout** in `src/layouts/MenuPage.astro`: insert `<Ticker>` after the hero, set the "EL MENÚ." title, and use `display` titles in the headings while the nav keeps `title`.
6. **Docs:** update the README and add `docs/superpowers/specs/2026-11-30-jungle-poster-design.md` (this plan).

## Verification
- Run `npm run build`, then use Playwright on the preview at 390×844 and 1440×900 for `/` and `/en/`:
  - The first phone screen shows the headline, both CTAs and at least one dish cut-out.
  - No horizontal scroll, even with photos running off the edge (`overflow-x: clip`).
  - The ticker animates, and is static under reduced motion.
  - The sheet, "Ver opciones" and scroll-spy all work.
  - The FAB show/hide still works, and there are no console errors.
- `node scripts/check-menu.mjs` passes, so all 98 prices are unchanged.
- Lighthouse mobile: performance ≥ 95, accessibility ≥ 95. Coral-on-cream text meets 4.5:1 (use a darker coral for text-size prices if needed).
- I review the screenshots against the references' traits: flat two-ink, giant retro type, dotted leaders, outlined boxes, reversed blocks, stars, mascot. Then I share them with the user, commit and push.
