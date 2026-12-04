@AGENTS.md

# RAW Designs: a world in the RAW park

Read the root `CLAUDE.md` first for monorepo rules.

## Mission
Shatter the idea that design has to fit in a box when identity tends to fall outside the stereotype.

## What we sell
In-house-designed, 3D-printed furniture and objects: office furniture, interior furniture, decoration. A standard online store. Three branches: Interior, Decoration, Office.

## Archetype and references
Jester: pleasure, social connection. References: **Oatly**, **Tony's Chocolonely**, and **Lego's adult line**. Playful but serious about the product.

## Design: v8
The only design. Product-centric tech: light grey ground, wide black Opbouw type, one neon green accent (`#39ff14`). The idea is human; the machine prints it. The v7 "colour chapters" site and everything before it were deleted in December 2026; old addresses redirect in `next.config.ts` (`/v8/*` → `/*`, `/contact` → `/#contact`, `/collections/<slug>` → `/shop?section=<slug>#all`).
- **Layout** (`app/layout.tsx`): every page sits in `.v8` with `components/v8/Header.tsx` (Catalog, Misprints, Process, Mission, About us, bag, the language globe and the RAW World menu), `ContactFooter.tsx` (the contact section, `#contact`) and `Cursor.tsx`. Styles in `app/v8.css`; `app/globals.css` only sets the page ground and the `@raw/ui` colours.
- **Type:** Opbouw (`public/media/fonts/opbouw/`) for display, Manrope for running text; Archivo is kept as the fallback look (`--v8-display-font` in `v8.css`).
- **Pages:** home (`app/page.tsx`: `Opener`, `OutsideBox`, `Roulette`), catalog `/shop` and product `/shop/[slug]`, `/misprints` (sample data in `content/misprints.ts`), `/process`, `/mission`, `/about` (the how-it's-made accordion, `.ch-acc` in `v8.css`), bag `/cart` (`components/v8/Bag.tsx`), 404 (`app/not-found.tsx`). Shared parts in `components/v8/parts.tsx` (`PageOpener`, `Band`, `SectionHead`, `ButtonLink`, `TextLink`, `ShiftedPhoto`, `Caption`).
- **Set aside:** the hand-and-arm scroll hero (`components/v8/Hero.tsx`); put `<V8Hero />` back in `app/page.tsx` to use it.
- Never beige-minimal, never childish.

## Languages
The globe in the header sets the `rd-lang` cookie (`content/i18n.ts`, read with `getLocale()` in `lib/locale.ts`). Page copy is English for now; add translations when the copy settles.

## Voice
- Funny, warm, a bit self-aware. Copy you'd read out loud to a friend.
- Product facts stay clear and honest under the jokes (material, size, price).
- Printed layers are the point, not a flaw.

## KPI
Store sales.

## Files
- Catalogue: `content/catalog.ts` (collections and products, prices in EUR; photos in `public/media/products`, `productImage()` for the URL).
- Cart: `context/CartContext.tsx`. In memory only, with no checkout yet.
- Contact: email in `content/site.ts`, shown in the contact footer. There is no form.
