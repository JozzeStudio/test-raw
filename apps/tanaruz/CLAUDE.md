@AGENTS.md

# Tanaruz: a world in the RAW park

Read the root `CLAUDE.md` first for monorepo rules.

## Mission
Get people to see Tanaruz as an experience they want to be part of and share.

## What we sell
3D-printed boats. One model today, with more generations coming. In order of priority:
1. **Rent** boats (the current focus).
2. **Sell** boats (the North Star).
3. **Hulls for shipyards** that want their own 3D-printed boats.

## Archetype and references
Rebel. Reference: the **Mac vs PC** ads of the 2000s. Liberation, freedom, doing things differently, with wit rather than anger. We're the alternative to wooden boats, carbon fibre and the traditional big-name yachts.

## Line
"Built differently. Belongs here."

## Voice
- Confident, witty, a bit cheeky. Short punchy lines. Contrast "them" with "us".
- The boats are different (texture, the way they float, how they're made), yet sailing still feels familiar.
- They fit the Netherlands, the canals and Europe.
- Each generation is better than the last.
- Never childish. Never knock customers, only the old way of doing things.

## KPI
Boats rented and sold. The primary CTA is "Rent a boat" (`/rent`). Shipyard leads come through "Build with us" on `/collaborate`.

## Files
- Menu (`content/site.ts`): **Classes** (RIVIER, next class) · **Story** · **Get aboard** (Rent, Buy) · **Collaborate** (shipyards), plus the "Rent a boat" button. The RAW World menu sits apart in the far right corner of the header. Header logo: `components/Logo.tsx` (mark, a dash, TANARUZ). The mark is `public/media/logo/tanaruz-mark.png`, cut out of `tanaruz logo.png` as white on transparent and drawn as a mask in the text colour.
- Boats: `content/boats.ts`. Classes, newest last; each gets `/classes/<slug>` (`app/classes/[slug]`): top-down canal drawing with property bubbles (`components/CanalMap.tsx`, positions in `properties`), technical sheet (`sheet`), variants, then where to rent. Variants: Classic (navy), Sport (white), Club (`finish: "covered"`, under a tarp until unveiled; not bookable). Rental `cityIds` (Amsterdam, Utrecht, Rotterdam); restaurant partners in i18n `locations` (Rotterdam first, "dinner and a sail").
- Home (`app/page.tsx`): hero (`IntroHero.tsx`, on `public/media/images/hero-rivier.jpg`: our hull from `hf_20261201_….png` cut out (trailer hidden under the water, re-angled as if seen from low at the waterline, bow slightly up) and set into `hero-overunder.jpg`, misted above the water and sunk into the teal below. The haze, water and light spots still come from that STAND-IN, another brand's shot from the inspiration board: replace with our own over-under photo before launch. It starts (once the photo has loaded) with the Tanaruz mark swiping in right to left, strip by strip from each strip's tip along its own direction (`media/logo/strips/`, cut from `tanaruz logo.png`); the mark holds, disappears, and TANARUZ comes in where it was, then the page) → Why we're here → the RIVIER class scroll scene (`RivierScene.tsx`: splash name with "class" in script, the camera dips in until it sits one-third under and glances along the hull, variants appear) → Find us on the water (`CityList.tsx`).
- Water: `components/WaterCamera.tsx` is a WebGL over-under camera (waterline, lens lip, refraction, rays, bokeh, a surge and droplets) that films one picture. Parents drive it through a `WaterState` ref. The plain picture shows without WebGL; reduced motion draws one still frame.
- Placeholder render: `public/media/images/rivier-render.jpg` (from `inspiration/RIVIER.png`) stands in for all boat photos via `VariantVisual.tsx`. Both water scenes film that one render (1376 px wide, so it softens when zoomed); a sharper render or a real over-under photo lifts them most.
- Story (`app/story`): era graph with Printed first (`EraGraph.tsx`, `content/story.ts`), "Not a proof of concept. A boat." with the flag (`PirateFlag.tsx`) and them vs us, Building boats (`#building`).
- Forms never sit in the page: a button opens them in a dialog (`InquiryDialog.tsx` + `InquiryForm.tsx` + `lib/actions.ts`, stub: validates and logs). Opening and sending push `tz_form_open` / `tz_form_submit` to `window.dataLayer` (`lib/track.ts`) for analytics and the CRM.
- No contact page: the email is in the footer of every page (`#contact`). Old URLs redirect in `next.config.ts` (`/boat`, `/made`, `/shipyards`, `/contact`).
- Brand: palette tokens in `app/globals.css`, `.tone-light` mist variant. Waterlijn (display) and Pinyon Script (`font-script`, only for the word under a class name) load in `app/layout.tsx`; Manrope for running text.
- Pointer: `components/CompassCursor.tsx` (mounted in the layout). A small compass whose needle always points at the visible "Rent a boat" link, on a spring: a shake or an abrupt stop makes it swing and settle (`STIFFNESS`, `DAMPING`, `KICK`). Mouse only; the normal cursor returns in form fields and open dialogs; no wobble with reduced motion. Styles at the end of `app/globals.css`.
- Photos: every `MediaPlaceholder` label is the path the real image should land at.

## Languages
English (default), Dutch and Spanish. The globe in the header (`components/LanguageSwitcher.tsx`) sets the `tz-lang` cookie and refreshes; server components read it with `getDictionary()` (`lib/locale.ts`). All copy lives in `content/i18n.ts`, including boat, city, era and milestone text; `content/boats.ts` and `content/story.ts` hold only structure (slugs, years, spec values). Add new text to all three dictionaries: TypeScript fails if a language is missing a key. The shared park bar and footer block from `@raw/ui` stay in English.
