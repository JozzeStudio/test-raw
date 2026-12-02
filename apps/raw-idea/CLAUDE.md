@AGENTS.md

# RAW Idea: the park

Read the root `CLAUDE.md` first for monorepo rules.

## Mission
People have ideas and projects they wish to bring to reality, and we offer an opportunity to bring those ideas to life.

## Audience
Mostly engineers and people prototyping. Anyone with a project who's curious about getting a single part or a batch made, as a prototype or as a final product.

## Archetype and references
Creator. Innovation, order, structure. References: **Home Depot** and **John Deere**. Dependable, hands-on, no-nonsense. We make it possible, whatever your background and whatever time you have to get up in the morning.

## Voice
- Direct, confident, practical. Short sentences. Talk like an engineer who wants you to succeed.
- Printed parts are real parts. Never apologise for additive manufacturing or frame it as "just prototyping".
- Not childish, not hype. No "revolutionary", "magic" or rocket emoji.
- Show the work: specs, materials, process, results.

## The business flow (mirrors the ticket on the home page and /quote)
Clients: individuals, entrepreneurs, companies, institutions. Prototype or final product, one part or a batch.
1. The customer clicks **Get your quotation** (opens the dialog on any page, or `/quote`).
2. **CAD file already** (a developed idea): we check the file and agree any changes and engineering time by email, with the print quotation. Fast track, no time promised.
3. **Idea**: free first response by email (questions, what to expect, link to book) -> engineering session, EUR 99, 1 to 1.5 hours (plan the part, estimate hours) -> engineering hours at EUR 200/hr to develop and test (test prints covered) -> final quotation meeting, included (the part, changes for printability, print price for a part or batch).
4. Agree and pay, then we print, check and ship. The EUR 99 session and the engineering hours are deducted from the print price.

Rates and journey copy live in `content/process.ts` (`engineeringRate`, `sessionFee`, `deductionLine`, `steps`, `journey`, `prices`).

## KPI
Engineering-ticket conversion. Every page leads to **Get your quotation** (`QuoteButton`, `/quote`).

## Navigation
Discover (facilities, workshop and projects), What it costs, Capabilities (the sandbox), Invest (pitch only), About us (`app/about`). No contact page: contact details sit in the footer of every page (`#contact`; `/contact` redirects there). Investment never leads: it sits in the nav and footer only.

## The park
RAW Idea prints the worlds (Tanaruz, RAW Designs). Use them as proof on the homepage, in Discover and on Invest.

## Design
From the owner's board in `inspiration/` (inspo 1-3 + colour screenshot) and the logo in `public/media/logo/`.
- Colours: cool workshop greys (`#e6e8eb` ground), ink `#0c0c0c`, logo lime `#d8f161` as the only accent.
- Type: **Kraal** (`public/media/fonts/Kraal-v1.0`, one weight, never bold) for headlines and `.label` spec text; **Manrope** for body.
- Devices: pill buttons with a lime arrow dot, lime `.mark` highlight boxes, rounded 24px cards, dark spec cards, the big lime `.orb`, `+` crosshairs, greyscale `.photo-tone` photos.
- Header logo: `components/Logo.tsx` (icon tile cropped to `raw-idea-icon.png` + Kraal wordmark). Swap for an SVG export when available.

## Files
- Content: `content/` (process, capabilities, projects, site, invest, media).
- Quotation: the owner's form design (`public/media/images/printing form.png`) built in `components/QuoteForm.tsx`, copy and allowed files in `content/quote.ts`, server action `app/quote/actions.ts` (stub: validates and logs; uploads up to 25 MB via `serverActions.bodySizeLimit`). Dialog in `context/quote.tsx`, trigger `components/QuoteButton.tsx`. The header button only appears once the hero is scrolled past (`components/HeaderQuote.tsx`).
- Invest form: `components/InvestForm.tsx` + `app/invest/actions.ts`. Stub.
- Found photos: `public/media/found/` with `credits.json`, registered in `content/media.ts` and credited in the footer. They show large-format printing elsewhere and are never presented as RAW Idea work; replace with our own photography in `public/media/images/`.
- Project drawings: `components/Drawing.tsx` stand in for project photos until they exist.
- Brand assets: `public/media/` (logo, fonts, images, video, brand). The tokens in `app/globals.css` are placeholders until these arrive.
