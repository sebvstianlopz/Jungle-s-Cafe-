# Jungle's Café — Premium Digital Menu (Trujillo Alto)

## Context
Jungle's Café & Restaurant is a brunch and lunch spot in Trujillo Alto, PR. The repo (`sebvstianlopz/jungle-s-cafe-`) is empty apart from a README. The goal is a premium, tropical-jungle digital menu. Guests scan a QR code at the table, browse on their phone, and order from the server as they do now. Success means it feels luxurious and on-brand, opens straight onto the dishes, and loads fast on café Wi-Fi or mobile data.

## Decisions made with the user
- **Main job:** a menu guests browse at the table, phone-first, opening straight onto the dishes. There's no landing-page hero.
- **Ordering:** none on the site. Guests browse and tell the server.
- **Updates:** rare. The menu lives in one data file that Claude edits on request, with no admin page and no database.
- **Approach:** an Astro static site.
- **Source material:** the user's current 9-page PDF menu (Flowcode link). Images and text were extracted from it into `src/assets/` and `src/data/`.

## What the source menu contains (read in full)
- **Brand:** a script "Jungle's" wordmark with "CAFÉ" in small caps, monstera/palm leaves and a cartoon monkey holding a coffee cup. The cover is a painted **gorilla mural** surrounded by green and coral leaves, the most striking brand asset they have. The print menu uses a beige/cream background with black text and green leaf accents. Slogan: *"Aquí se come como en casa, pero sin tener que lavar los platos."*
- **Structure** (everything is "¡Todo el día!"):
  - **Desayunos:** Cremas (12oz $5 / 16oz $6.50); Platos (Gorilla Brunch, Rey de Jungle's, Huevos Turcos, Chicken & Waffle, Sándwich de desayuno, Papas al Guacamayo, Berry Tropical, Jungle's Pancakes, Benedictos); Creaciones (Revoltillo/Omelette, Wrap de Revoltillo, Tostadas, Croissant guayaba, Bocadillo, Tostadas de aguacate, Huevos fritos acompañados); Acompañantes (16 sides with prices).
  - **Almuerzo:** Sopas (12oz $6 / 16oz $8: Calabaza, Lentejas, Brócoli & Queso); Platos (Hippo Veggie Burger, Hamburger Amazónico, Quesadilla with price tiers); Ensaladas (Wonder and Jungles, tiered by protein); Creaciones (Plato Criollo, Pasta, Sándwich/Wrap, tiered by protein, plus build-your-own steps).
  - **Bebidas:** hot drinks (4oz/8oz/12oz), cold drinks (12oz), Batidas/Frappés, natural juices, flavor shots (+$0.85), and milks (plant milk costs extra). **None of the drinks have prices.**
  - **Extras:** the monthly *Art and Wine* night ($45: 3 glasses of wine, 2 tapas, 1 dessert, art materials), hours (Mon–Sat 8am–4pm, kitchen closes 3:30; Sun 9am–3pm, kitchen closes 2:30), phone (787) 967-9697, Instagram @jungles_cafe, and two warnings (allergen and raw/undercooked).
  - A **green check icon** marks vegan/veggie options. It appears on Calabaza, Lentejas, the Hippo burger, salads without protein, and veggie patty and vegetable tiers.
- **Photos:** about 13 real dish photos are embedded (Huevos Turcos, Gorilla Brunch, Rey de Jungle's, Chicken & Waffle, Jungle's Pancakes, Berry Tropical, Benedictos, soup, Hippo burger, pasta, cappuccino, and more), at roughly 600–1000px. That's sharp enough for phone cards. They can be extracted losslessly with `pdfimages -all`. The logo and monkey are embedded with transparency masks and can be extracted the same way.
- **Not in the source:** the address, and all drink prices.

## User answers (round 2)
- **Look: light botanical.** Warm cream background, deep green text, leaf illustrations, coral prices.
- **Drinks:** shown with their sizes but **no prices**, like the print menu. Guests ask the server.
- **Art and Wine:** a featured card at the **top**, above the menu.
- **Address:** the user will provide it. Until then, `site.ts` has `address: null` and the footer and JSON-LD leave it out cleanly.

## Design (my calls; the user can correct these)
- **Light botanical palette:** a warm cream/parchment background, deep jungle green for text and headings, mid-greens for leaf line-art, coral/orange (from the mural's leaves) for prices and highlights, and soft paper-white cards with gentle shadows. The gorilla mural appears as an accent in the header band, not as a full background.
- **Header:** a short band with a cropped gorilla mural and the wordmark logo on top, an ES | EN toggle, and a tap-to-call "¡Llama y ordena!" icon. It stays short so the dishes are visible on the first screen.
- **Navigation:** a sticky segmented switch for **Desayunos · Almuerzo · Bebidas**, with a scroll-spy chip row under it for that meal's subsections (Cremas, Platos, Creaciones, Acompañantes…).
- **Dish cards:** a photo where one exists (rounded, organic crop), name, description and price in coral, and tags (🌿 vegano/veggie, from the green check; ⭐ favorito de la casa for photographed signature dishes). Build-your-own items show numbered steps. Tiered items show a clean price ladder (Solo Queso $8 … Churrasco $22). Add-ons appear as "+ extras" lines. Sides and juices are compact price lists, not cards. Tapping a photo opens a bottom sheet with the large image.
- **Sizes:** drinks, cremas and sopas show size columns (4oz / 8oz / 12oz).
- **Art and Wine:** a featured card between the header and the menu: its painting thumbnails, "Art and Wine" in script, $45 with what's included, "¡Pregunta por nuestra próxima fecha!" and a tap-to-call. It is compact, so dishes still appear on the first screen on a phone.
- **Drinks:** a size table (4oz / 8oz / 12oz) with no prices, plus the flavor shots (+$0.85), milks note, batida fruits, sweeteners and juices.
- **Footer:** hours, slogan, Instagram, phone, both warnings, and the address if provided.
- **Bilingual:** `/` is Spanish (the source language) and `/en/` is my English translation. Puerto Rican food terms stay in Spanish with a gloss where useful (mofongo-style terms, "arroz mamposteao", "tocineta (bacon)").
- **Source fixes:** obvious typos are corrected ("ENSALDAS" → Ensaladas, "proterína" → proteína, "Rodadas" → Rodajas). The cards for "Crea tu Plato Criollo", "Crea tu Propia Pasta" and "Crea tu propio Sándwich o Wrap" keep their content exactly as shown on page 7.
- **Motion:** subtle reveals, a gently swaying leaf accent, and a smooth sheet transition, all respecting `prefers-reduced-motion`.
- **No hosting, domain or deployment setup.** A QR code comes later, once there's a URL.

## Implementation steps
1. **Design doc:** write `docs/superpowers/specs/2026-11-30-digital-menu-design.md` from this plan.
2. **Assets:** run `pdfimages -all` on the scratchpad PDF, pick the logo, monkey, mural and dish photos, and copy them into `src/assets/brand/` and `src/assets/dishes/` with dish-named files. Visually confirm each photo matches its dish by rendering the page at higher resolution.
3. **Scaffold Astro** (minimal template, TypeScript). Self-host fonts with `@fontsource/*`: a script or display face that echoes the wordmark for headings only, and a clean sans for body text.
4. **Data:** `src/data/menu.ts` holds typed `Meal → Section → Item`. An item has `name{es,en}`, `desc{es,en}`, `price?`, `variants?[{label{es,en}, price}]`, `sizes?[{oz, price?}]`, `steps?[{es,en}]`, `addons?[{text{es,en}, price?}]`, `tags[]` and `image?`. `src/data/site.ts` holds hours, phone, Instagram, address, slogan, warnings and Art and Wine. Transcribe every item and price from the PDF.
5. **Design tokens:** `src/styles/tokens.css`, using `impeccable:impeccable` and `anthropic-skills:taste-high-end-visual-design`.
6. **Components** in `src/components/`: `Header`, `LangToggle`, `MealSwitch`, `SectionChips` (scroll-spy), `DishCard`, `PriceLadder`, `StepList`, `PriceList` (sides/juices), `SizeTable` (drinks), `DishSheet` (`<dialog>`), `ArtWineCard`, `Botanicals` (SVG leaves) and `Footer`. Use `astro:assets` `<Image>` for responsive AVIF/WebP, lazy-loaded below the fold.
7. **Pages:** `src/pages/index.astro` (es) and `src/pages/en/index.astro` (en) share a `MenuPage.astro` layout.
8. **Motion polish** using `anthropic-skills:emil-animate` and `emil-animation-performance`, with transform/opacity animations only.
9. **SEO:** title/meta, an Open Graph image (mural plus logo), `Restaurant` + `Menu` JSON-LD from `searchfit-seo:schema-markup`, and `hreflang`.
10. **Review:** `design:accessibility-review` and `impeccable:impeccable-finish-reviewer`.
11. **Commit and push** to `claude/charming-pasteur-pkkok6`.

## Verification
- `npm run build` succeeds and `npm run preview` serves `/` and `/en/`.
- Playwright screenshots at 390×844 and 1440×900 in both languages. Check that the meal switch, chips and scroll-spy work, the sheet opens and closes (with Esc), and there is no horizontal scroll.
- Lighthouse mobile (Chromium at `/opt/pw-browsers/chromium`): Performance ≥ 90 and Accessibility ≥ 95.
- Reduced-motion emulation disables the animations.
- A script compares every item and price in `menu.ts` against the PDF text extraction, and any mismatch is listed.
