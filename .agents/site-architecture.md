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
- Overrides: `Head` (analytics + locale memory), `Footer` (custom columns + mobile locale link), `Hero` (Starlight default on non-home pages, hidden on the locale home pages).
- `favicon`: `/favicon.ico`; `head` adds the SVG icon `/img/logo-br-utils.svg`, `/llms.txt` alternate link, OG/Twitter image metadata (`social-media.jpg`, 1734×907 with alt), `author`, and `theme-color: #009c3b`.
- `sidebar`: plain JS `group(label, pt, items)` helper adds `translations: { 'pt-BR': pt }`; groups are Start here, Languages, Playground, Concepts, Project. Items are doc slugs (e.g. `docs/installation`). Adding a page means adding its slug here.
- `editLink.baseUrl` points to `github.com/LacusSolutions/br-utils/edit/main/` — keep the layout stable if files move (update this path when moving content).

## Static assets

- `public/` is served at root: `favicon.ico` (multi-size 16/32/48/64), `img/` (covers used by external resources, hero + `hero-2k`/`hero-4k` responsive variants in JPEG and WebP, `logo-br-utils.svg`, `logo-lacus.svg`, language icons, `social-media.jpg`), `googleac9052d951903ca8.html` (Search Console verification), `robots.txt`.
- `src/assets/logo.svg` is imported by Starlight for the navbar logo (same artwork as `public/img/logo-br-utils.svg`, which serves as the SVG favicon).

## SEO, robots and AI discovery

- `src/components/overrides/Head.astro` emits the `robots` meta (`index, follow` with large image/snippet previews; `noindex, follow` on 404), site-wide `WebSite` + `Organization` JSON-LD (with `@context`, site-controlled `@id`s and `Article` JSON-LD per docs page with `datePublished`/`dateModified`). The locale-memory script is skipped on 404 so it cannot overwrite the saved language.
- `src/pages/[lang]/index.astro` emits the home `SoftwareSourceCode` JSON-LD referencing the shared `#organization`/`#website` nodes.
- `src/pages/index.astro` (`/`) is a `noindex, follow` language router with social metadata and no hreflang tags; the localized home pages carry the hreflang cluster (`x-default` → pt-BR).
- Home page titles come from `homeStrings(lang).metaTitle` in `src/data/home.ts`; Starlight appends `| BR Utils`, so do not repeat the site name in `metaTitle`.
- `public/robots.txt` allows all crawlers (including explicit AI crawler user-agents) and points to `https://brutils.lacus.solutions/sitemap-index.xml`.
- `/llms.txt` and `/llms-full.txt` are generated at build time by `src/pages/llms.txt.ts` and `src/pages/llms-full.txt.ts` using `src/utils/llms.ts`. They read the `docs` collection, so new/edited pages and descriptions appear automatically; `llms-full.txt` flattens MDX (code fences preserved, Starlight components converted, package tables/matrices generated from `src/data/site.ts`) and uses absolute links.
- `@astrojs/sitemap` is configured explicitly in `astro.config.mjs`: it filters out `/` (noindex router) and maps `pt-br`/`en` alternates; output is `/sitemap-index.xml` → `/sitemap-0.xml`.

## Deployment

- Vercel builds `bun run build` and serves `dist/`. `vercel.json` pins the Astro framework, `bunVersion` `1.4.x`, Bun build/install commands, `dist` output directory, trailing slashes and legacy redirects (`/docs`, `/pt`, `/pt-BR`).
- `@vercel/analytics` is mounted in `src/components/overrides/Head.astro` via its Astro component.
- Build-time stats (`src/data/stats.ts`) call public registries/GitHub APIs; failures degrade to `null` and never break the static build.
