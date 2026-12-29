---
id: components
title: Astro components
scope: src/components/**
triggers:
  - implementing or changing components under src/components/home, src/components/playground, src/components/docs, or src/components/overrides
  - changing client-side behavior, scripts, or interactive widgets
  - overriding a Starlight component
---

# components

All UI is plain `.astro` components (no React/Vue/Svelte islands). Client interactivity uses inline `<script>` tags bundled by Astro or imported npm packages.

## Layout

| Path                                         | Role                                                                                                                                                                             |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/components/home/Home.astro`             | Full landing page per locale: hero, stats, language cards, parity snippets, roadmap, install commands. Receives `lang: Lang`.                                                    |
| `src/components/playground/Playground.astro` | Interactive CPF/CNPJ playground (`kind: 'cpf' \| 'cnpj'`) running the real `br-utils`, `@lacussoft/cpf-dv`, `@lacussoft/cnpj-dv` packages in the browser via a `<script>` block. |
| `src/components/docs/DependencyGraph.astro`  | Static layered dependency diagram of the 12 packages.                                                                                                                            |
| `src/components/docs/PackageTable.astro`     | Table of the 12 packages for one language (`lang` prop) using `LANGUAGES`/`PACKAGE_INFO` from `src/data/site.ts`.                                                                |
| `src/components/docs/NameMatrix.astro`       | Published package name per language across all packages.                                                                                                                         |
| `src/components/docs/DesignTokens.astro`     | Live specimens (`show: 'colors' \| 'type' \| 'components'`) for the design system docs.                                                                                          |
| `src/components/overrides/Head.astro`        | Wraps Starlight's `Head`, mounts `@vercel/analytics`, stores `br-utils:lang` in `localStorage` from `document.documentElement.lang`.                                             |
| `src/components/overrides/Footer.astro`      | Wraps Starlight's `Footer`: custom columns (Docs, Community, …) and a same-page link to the other locale.                                                                        |
| `src/components/overrides/Hero.astro`        | Intentionally empty — Home renders its own hero; frontmatter `hero` is silenced.                                                                                                 |

## Conventions

- **Locale**: components rendered inside Starlight pages read `Astro.locals.starlightRoute.locale` (`'en'` vs `'pt-br'`) and inline a small `L` dictionary of labels for both languages. Home receives `lang` as a prop. Every visible string must have both English and pt-BR variants.
- **Not-content wrapper**: widgets dropped into MDX docs use the `not-content` class (e.g. `class="pg not-content"`, `class="graph not-content"`) so Starlight's content styles don't interfere with the layout.
- **Scoped styles**: use `<style>` blocks with semantic `--br-*` tokens from `src/styles/tokens.css`; never raw hex values or primitive tokens. See `design-system.md`.
- **Client scripts**: inline `<script>` in `.astro` files is processed and bundled by Astro. In `Playground.astro`, labels/options are passed via `data-*` attributes and JSON; the script imports the real npm packages for validation/formatting/generation/check-digit features and renders equivalent snippets for JS, Python, PHP and Ruby.
- **Data comes from `src/data/`**: do not hardcode languages, package names, URLs or stats in components. Use `LANGUAGES`, `PACKAGE_KEYS`, `PACKAGE_INFO`, `PLANNED_LANGUAGES`, `href`, `readmeUrl` from `src/data/site.ts`; copy from `home.ts`; stats via `getStats()` in `stats.ts`.
- **Motion**: GSAP or CSS transitions must respect `prefers-reduced-motion` (see Home/Playground scripts for the existing pattern).
- **Accessibility**: keep `aria-label`s localized, use semantic elements (`figure`, `table`, buttons), and preserve keyboard focus styles.
- **Starlight overrides** are registered in `astro.config.mjs` under `starlight({ components: { ... } })`. If you add an override, register it there; don't modify `node_modules`.

## Validation

- `bun run build` must pass. There is no test suite in this repo; verify visually in `bun run dev` at both `/pt-br/` and `/en/`, in dark and light themes.
- The playground bundle imports real packages — changes to `Playground.astro` scripts must keep `br-utils` API usage valid (the package version is pinned in `package.json`).
