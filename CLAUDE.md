# RAW monorepo

One repository for three websites. RAW Idea is the park (the manufacturing company). Tanaruz and RAW Designs are worlds inside it. Each site works on its own, with its own store and content. They connect through shared navigation and the RAW Idea mark.

Think of a theme park: RAW Idea prints the worlds and makes them real. Visitors can walk from one world to another. The worlds don't get in each other's way; they make the visit more interesting.

## Structure

```
raw/
├── CLAUDE.md
├── package.json        npm workspaces: apps/*, packages/*
├── apps/
│   ├── raw-idea/       Next.js app, port 3000
│   ├── tanaruz/        Next.js app, port 3001
│   └── raw-designs/    Next.js app, port 3002
└── packages/
    ├── ui/             @raw/ui: RAW World menu (ParkMenu), Footer, RawIdeaMark, sites.ts
    └── config/         @raw/config: shared tsconfig, ESLint, PostCSS
```

Each app uses the same layout: `app/` routes, `components/`, `content/` (typed placeholder data), `context/` or `lib/` when needed, and `public/media/` for brand assets.

Design references live in `inspiration/` folders: one per app (`apps/<name>/inspiration/`) plus one at the root for the park as a whole. They are never served, so moodboards and references stay private. Only finished assets go in `public/media/`.

## Stack

- Next.js 16 (App Router), React 19, TypeScript, Tailwind 4 via PostCSS, ESLint 9 flat config
- npm workspaces. One `package-lock.json` at the root. Install from the root only.
- Versions and conventions match the Trazo project (`Metalforma/02 Verticals /trazo`) unless told otherwise.

## Rules

### Separate per app
Each app owns its brand tokens (colours, type, voice), content, store and checkout, domain, deployment and analytics. **Never import from one app into another.**

### Shared in packages
Only what connects the sites: the cross-site nav, footer, RAW Idea mark, and build config. Shared components take brand styling from the app through CSS variables (`--raw-park-*`, `--raw-footer-*`, `--raw-bg`). They never hardcode one brand's look.

### Before adding anything to packages/ui
Ask whether all three sites need it. If only one does, it stays in that app.

## Technical notes

- Apps consume shared packages through `transpilePackages: ["@raw/ui"]` in `next.config.ts`.
- Tailwind must scan shared package source. Each app's `app/globals.css` has `@source "../../../packages/ui";` (the path is relative to the CSS file).
- Brand tokens live as CSS variables in each app's `:root` and are mapped to Tailwind colours with `@theme inline` (`bg-bg`, `text-fg`, `text-muted`, `border-line`, `bg-accent`...).
- Cross-site URLs come from `NEXT_PUBLIC_RAW_IDEA_URL`, `NEXT_PUBLIC_TANARUZ_URL` and `NEXT_PUBLIC_RAW_DESIGNS_URL`, which default to the live addresses (testing-raw.nl, tanaruz.testing-raw.nl, design.testing-raw.nl). For local work across all three sites, point them at localhost:3000/3001/3002 in `.env.local`.
- Run one app from the root: `npm run dev:idea`, `npm run dev:tanaruz`, `npm run dev:designs` (or `npm run dev -w apps/<name>`).
- `npm run build` and `npm run lint` run across all workspaces.
- Each app deploys as its own project, with its root directory set to `apps/<name>`.
- Next 16 has breaking changes. Read `node_modules/next/dist/docs/` before writing new APIs (async `params`, global `PageProps<"/route">`).

## Status

Skeleton. All routes exist with placeholder content. Forms, booking, cart and checkout are UI stubs: server actions only validate and log. Brand tokens and wordmarks are placeholders until the real assets land in each app's `public/media/`.

## Brands

Each app has its own CLAUDE.md with the full brand voice. In short:

- **RAW Idea**: Creator archetype. Innovation, order, structure. Helps people bring their ideas and projects to life. Main KPI: engineering-ticket conversion.
- **Tanaruz**: Rebel archetype. 3D-printed boats to rent or buy. Line: "Built differently. Belongs here." Main KPI: boats rented and sold.
- **RAW Designs**: Jester archetype. In-house furniture and decor store. Playful but serious. Main KPI: store sales.

Across all three: show that 3D-printed products are real products, not prototypes, and that printed parts have their own beauty. Never childish. Investment content never leads; brand, sales and community come first.
