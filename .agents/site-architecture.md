---
id: site-architecture
title: Site architecture, routing and deployment
scope: astro.config.mjs, vercel.json, src/pages/**, src/content.config.ts, public/
triggers:
  - changing routing, locale behavior, or redirects
  - editing astro.config.mjs (sidebar, locales, integrations, overrides, head)
  - adding or changing a page under src/pages/
  - changing Starlight overrides or custom CSS wiring
  - updating vercel.json or deployment settings
---

# site-architecture

Astro + Starlight static site for the BR Utils documentation, deployed on Vercel at `https://brutils.lacus.solutions`.

## Stack and config

- **Astro 7** with `@astrojs/starlight` integration (`astro.config.mjs`).
- `site: 'https://brutils.lacus.solutions'`, `trailingSlash: 'always'`. Never reintroduce the old `br-utils.vercel.app` origin.
- TS config extends `astro/tsconfigs/strict` (`tsconfig.json`).
- Scripts: `bun run dev` (port 4321), `bun run build` → `dist/`, `bun run preview`.
- Output is fully static; there is no SSR adapter.

## Locales and routing

- Locales: `pt-br` (default, "Português") and `en` ("English"). Starlight serves `/{locale}/...` — there is **no unprefixed docs locale**.
- `/` is a standalone redirect page (`src/pages/index.astro`): inline script picks the locale from `localStorage['br-utils:lang']` (set by `src/components/overrides/Head.astro` on each visit), else the first browser language (`pt*` → `/pt-br/`, anything else → `/en/`), preserving query and hash. `<noscript>` refreshes to `/pt-br/`.
- `/{lang}/` home page (`src/pages/[lang]/index.astro`) uses `getStaticPaths` over `LOCALES` from `src/data/site.ts` and renders `<Home />` inside `StarlightPage` with `template: 'splash'`, a `SoftwareSourceCode` JSON-LD block, and `editUrl`/`lastUpdated` disabled. The `hero` frontmatter is emptied by the `Hero` override.
- Legacy URL redirects live in `vercel.json` (all `permanent: true`):
  - `/docs/:lang/getting-started` → `/pt-br/docs/:lang/`
  - `/en/docs/:lang/getting-started` → `/en/docs/:lang/`
  - `/docs` → `/pt-br/docs/`
  - `/docs/:path*` → `/pt-br/docs/:path*`
  - `/pt-BR/:path*` → `/pt-br/:path*`
    Keep these when changing routes; add a redirect whenever an existing URL moves.

## Content collections

`src/content.config.ts` defines two Starlight collections:

- `docs` — `docsLoader()` + `docsSchema()`; files under `src/content/docs/<locale>/docs/`.
- `i18n` — `i18nLoader()` + `i18nSchema()`; empty JSON files in `src/content/i18n/`.

## Starlight wiring (`astro.config.mjs`)

- `customCss`: `@fontsource-variable/inter`, `space-grotesk`, `jetbrains-mono`, then `./src/styles/tokens.css`, `./src/styles/starlight.css`.
- `expressiveCode.themes`: `github-dark-default`, `github-light-default`.
- Overrides: `Head` (analytics + locale memory), `Footer` (custom columns + mobile locale link), `Hero` (no-op).
- `head`: OG image `social-card.jpg`, `twitter:card`, `theme-color: #009c3b`.
- `sidebar`: plain JS `group(label, pt, items)` helper adds `translations: { 'pt-BR': pt }`; groups are Start here, Languages, Playground, Concepts, Project. Items are doc slugs (e.g. `docs/installation`). Adding a page means adding its slug here.
- `editLink.baseUrl` points to `github.com/LacusSolutions/br-utils/edit/main/` — keep the layout stable if files move (update this path when moving content).

## Static assets

- `public/` is served at root: `favicon.svg`, `img/` (covers, hero, logos, language icons, social-card), `googleac9052d951903ca8.html` (Search Console verification), `.nojekyll`.
- `src/assets/logo.svg` is imported by Starlight for the navbar logo.

## Deployment

- Vercel builds `bun run build` and serves `dist/`. `vercel.json` configures trailing slashes and redirects.
- `@vercel/analytics` is mounted in `src/components/overrides/Head.astro` via its Astro component.
- Build-time stats (`src/data/stats.ts`) call public registries/GitHub APIs; failures degrade to `null` and never break the static build.
