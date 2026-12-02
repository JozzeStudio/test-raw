@AGENTS.md

# RAW Designs: a world in the RAW park

Read the root `CLAUDE.md` first for monorepo rules.

## Mission
Shatter the idea that design has to fit in a box when identity tends to fall outside the stereotype.

## What we sell
In-house-designed, 3D-printed furniture and objects: office furniture, interior furniture, decoration. A standard online store. Three branches: Interior, Decoration, Office.

## Archetype and references
Jester: pleasure, social connection. References: **Oatly**, **Tony's Chocolonely**, and **Lego's adult line**. Playful but serious about the product.

## Visual direction: v7 colour chapters
The whole site is a run of full-bleed colour chapters: every section one flat field, butted against the next, held together by one type system and one grid. It grew out of the v6 retro posters (Syrupy posters and colour-block identity in `inspiration/`); v1–v6 are in `/snapshots` (v6 last as `raw-designs-v6-posters-restyled`). Built with the design-taste-frontend skill in October 2026; the skill is set aside for now, so keep to this system by hand.
- **Palette:** cream `#f1e8d4`, coal `#1a1210`, red `#c8402a`, green `#24603a`, blue `#2a4ea6`, mustard `#eeac36`. Coal ink on the light stocks (cream, mustard), cream ink on the dark ones (blue, green, coal). Small text never sits on the brand red (see the contrast rule below). Sections: Interior red, Decoration green, Office blue (`components/chapters/sectionLook.ts`). Mustard is the accent: primary buttons and the All/Catalog block. No gradients, no shadows at rest, no hairline dividers outside tables and forms.
- **Type:** chunky soft sans wordmark (Bricolage Grotesque, `.wordmark`), the same Bricolage at normal width for all running text, giant Anton for display, DM Serif Display for the occasional warm line. Mono (Space Mono) only for product codes like RD-IN-001. Nothing meant to be read below 13px; running text 16px+. Headlines two lines at most. Placeholders until the brand fonts arrive.
- **Symbols:** each destination owns one symbol everywhere (`components/Marks.tsx`): Interior red hexagon, Decoration green oval, Office blue diamond, Catalog/All mustard wavy shape, About cream lozenge, Contact speech bubble. The menu shows it on hover; the section pages and contact use it at enormous scale.
- **Header:** Shop All, About, Contact (+ bag icon). Clicking Shop All slides it left and unfolds Catalog / Interior / Decoration / Office. It stays open until Shop All is clicked again (or Escape).
- **Product drawings:** until photography exists, every product is drawn with layer lines (`LayeredObject`, `LayeredChair`) in its section's colour.
- Never beige-minimal, never childish.

## Homepage: v7 colour chapters
Chosen in October 2026 from a full tasteskill run (`design-taste-frontend` skill, direction "Colour chapters", seed 81056794, `--keep palette,type`). Code in `app/page.tsx`, styles in `app/chapters.css` (scoped to `.chapters`), parts in `components/chapters/`, copy in `content/i18n.ts` under `home` (EN, NL, ES).
- **Idea:** the printed layer becomes the chapter. Every section is one full-bleed layer of flat colour stacked on the last; the hero headline is cut where the print stops. Neighbouring chapters differ in lightness as well as hue; no cards, no gradients, no dividers between fields.
- **Chapters in order:**
  1. Hero, "waterline": cream field over blue, "DOESN'T FIT / IN A BOX" in Anton, red above the seam and cream below it; the seam cuts the second line. Lead sentence at the bottom, one mustard "Shop the catalog" button top-right. Built as two copies of the headline, each inside its own half with `overflow: hidden`.
  2. Showcase, "one image across tiles": one photo cut across a 6 × 4 board (3 × 6 on a phone) on cream, five flat colour tiles that never touch (heading, three facts, shop link).
  3. How it works, "tiles that grow": on blue, three tiles growing left to right: Drawn (a historic chair design), Printed (timelapse video), Yours (the chair drawn in layers).
  4. Live thing, "pick your filament": on coal, radio swatches recolour the `LayeredChair` drawing and name the colour, then Add to bag. Pure CSS (`:has`), works without script.
  5. List, "one item per poster line": on cream, every product as one giant Anton line, price at the right margin.
  6. About, "wide photo, colour tile, facts": on green, the nozzle photo with a cream caption block, a mustard tile with the park map, four facts.
  7. CTA, "one word is the button": the whole mustard band links to /shop, with the word ("Browse") sized to span the width in every language.
- **Motion:** masked headline reveal on load, staggered entrances per section (`components/chapters/Reveal.tsx`, `[data-reveal]`), hover feedback on every control, one muted video loop. Everything is visible with reduced motion or without script.
- **Placeholders to replace:** the four found pictures in `public/media/chapters/` (printer farm, 1820 chair design, timelapse, extruder) are credited open-licence pictures of the world of 3D printing, not RAW's own; replace them with our own photography and update the credits line. The `LayeredChair` drawing stands in for a product photo. Filament colours, layer height (0.2 mm) and lead time (1–2 weeks) are sample facts to confirm.
## Other pages: v7 colour chapters
Rolled out in October 2026 from the same direction, one tasteskill draw per template so no page repeats the homepage's compositions (sheets and blueprints in `.taste-skill/pages/<template>/sheet.md`, not committed). Shared parts in `components/chapters/`: `LayeredObject` (every product drawn with layer lines, standing in for photos), `Plate` (one object on a square plate, tabs, two action cells), `InvertedClose` (the page's idea again on inverted colours), `SpineDeck`, `ContactBar`, `Credits` (reads `content/credits.ts`). Styles in `app/chapters.css`, loaded by the layout.
- **Catalog** (`app/shop/page.tsx`): coal hero with CATALOG and a stack of colour folders whose tabs link to the sections (front folder "All" jumps to the deck) → featured object on a plate → every object as cards that fold into spines while the stage is pinned (desktop only; phones, reduced motion and no-script get a plain stack) → "Can't pick? Ask us." close.
- **Section pages** (`app/collections/[slug]/page.tsx`, one template for Interior, Decoration, Office): cream hero with the section's own symbol at enormous scale holding its object, headline "{name} / {tag}" and a button cut to the symbol → featured object on a plate → mosaic of unlike tiles (heading, a found museum picture of the same kind of object, starting price, parts list, two sentences, the symbol) → every object as banded rows with the sections as tabs → "Want it in another colour?" close.
- **About** (`app/about/page.tsx`): photo panel beside a five-colour swatch column that indexes the page → statement tiles ("Layers included", "Raw.") and the mission text → five making stages as an accordion, dark to light (radio + `:has`, no script) → the story in two columns with highlighted facts → action tile linking to RAW Idea.
- **Contact** (`app/contact/page.tsx`): green field with "SAY / HI." in two inks and Contact's speech bubble at enormous scale → a drifting strip of our objects over the form as one three-cell bar (same server action, still a stub) → one band per question → "Or just say hi." close with a mailto button.
- **Product** (`app/shop/[slug]/page.tsx`): the object on a plate as the first screen (h1, tabs to the other objects in its section, Add to bag, "Back to {section}") → "Look closer": the layered drawing with numbered callouts beside the specs table, parts and story → "More from the catalog" as banded rows → "Want it in another colour?" close. Labels English only. Per-section colours come from `components/chapters/sectionLook.ts`, shared with the section pages.
- **Bag** (`app/cart/page.tsx` → `components/chapters/BagView.tsx`): empty state is a mustard field, "YOUR BAG / IS EMPTY." in coal and blue, a shop button and three objects to start with; filled state is banded rows on cream and a coal total band with checkout disabled ("coming soon"). Cart is still in memory.
- **404** (`app/not-found.tsx`): red field, "PAGE NOT / PRINTED.", back to the catalog.
- **Contrast rule learned here:** small text can't reach 4.5:1 on the brand red with coal or cream ink. On red, keep text large and bold, or use the deeper red `#a93522` with cream ink (catalog cards), or invert to a red plate on cream (Interior's plate).
- **Copy:** catalog and section text is in `content/i18n.ts` (`catalogPage`, `sectionPage`) in EN/NL/ES. About and contact are still English only. FAQ answers, lead time, layer height, filament colours and "tested to" load are sample facts to confirm.
- **Pictures:** found pictures in `public/media/chapters/` (Windsor chair, ceramic vase, writing desk, printed-layer close-ups, filament spool, plus the homepage four) with credits in `content/credits.ts`; none shows a RAW product. The catalog and contact pages have no real pictures until product photography exists (the checker's `few-pictures` flag).

- **Checks (only when the skill is back in use):** its `inspect.mjs` measures a page in a real browser. Known, accepted flags: the waterline cut ("covered/clipped text" on the second hero line, the blueprint's own device), the catalog deck's spines ("covered text", by design), cream + red palette (brand), the shared park bar from `packages/ui`, the closed Shop All menu read as hidden text, and `few-pictures` until real photos arrive.

## Languages
English (default), Dutch and Spanish. The globe in the header (`components/LanguageSwitcher.tsx`) sets the `rd-lang` cookie and refreshes; server components read it with `getDictionary()` (`lib/locale.ts`) and pull strings from `content/i18n.ts`. Translated so far: header, homepage, section pages, catalog page (headings, table, section names and blurbs). Still English: product names (kept on purpose), product descriptions, product, about, bag and contact pages. Add new UI text to all three dictionaries.

## Voice
- Funny, warm, a bit self-aware. Copy you'd read out loud to a friend.
- Product facts stay clear and honest under the jokes (material, size, price).
- Printed layers are the point, not a flaw.

## KPI
Store sales.

## Files
- Catalogue: `content/catalog.ts` (collections and products, prices in EUR).
- Cart: `context/CartContext.tsx`. In memory only, with no checkout yet.
- Contact form: `components/ContactForm.tsx` + `lib/actions.ts`. This is a stub.
- Brand assets: `public/media/`. Tokens and fonts in `app/globals.css` / `app/layout.tsx`, the wordmark and the line drawings (`components/LineArt.tsx`) are placeholders until real assets and photos arrive. `PhotoBox` shows the filename each photo should have.
