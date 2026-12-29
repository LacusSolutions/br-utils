# BR Utils documentation site

Source of <https://brutils.lacus.solutions>: the docs for the **BR Utils** libraries (CPF/CNPJ for JavaScript, PHP, Python and Ruby).

Built with [Astro](https://astro.build) + [Starlight](https://starlight.astro.build), animated with [GSAP](https://gsap.com).

## Setup

Requires Node.js 22+ and [Bun](https://bun.sh).

```sh
bun install
bun run dev       # http://localhost:4321
bun run build     # static output in dist/ (fetches live registry stats)
bun run preview
```

## Structure

| Path | What |
| --- | --- |
| `src/content/docs/{pt-br,en}/docs/` | All doc pages, Markdown/MDX. Same file names in both locales. |
| `src/pages/index.astro` | `/`: redirects to the visitor's language (saved choice → browser language → pt-BR). |
| `src/pages/[lang]/index.astro` | Home page per locale (`src/components/home/Home.astro`). |
| `src/components/playground/` | Interactive playground, runs the real `br-utils` npm package client-side. |
| `src/components/docs/` | Package tables, name matrix, dependency graph, design-system specimens. |
| `src/data/site.ts` | Languages, package names per registry, links. **Single source for package data.** |
| `src/data/stats.ts` | npm / Packagist / PyPI / RubyGems / GitHub stats, fetched at build time. |
| `src/data/home.ts` | Home copy (both locales) and roadmap items. |
| `src/styles/tokens.css` | "Verde-Amarelo" design tokens. `starlight.css` maps them onto Starlight. |

## Writing docs

- Edit the Markdown under `src/content/docs/`. Update **both** `pt-br` and `en`.
- New page: add the file in both locales, then add its slug to `sidebar` in `astro.config.mjs`.
- Stats refresh on every build. Trigger a redeploy (or a scheduled deploy hook) to update them.
