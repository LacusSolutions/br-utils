# AGENTS.md

This file provides baseline guidelines for AI agents and contributors working in the **BR Utils documentation site** repository. Task-specific instructions live in [`.agents/`](.agents/) and override any brief summary here when they apply.

## Instruction precedence

When instructions conflict, **the more specific scope wins**:

1. **`.agents/<harness>.md`** — task-specific harness matching your task
2. **This file** — repository baseline (always applies)

Load and apply every layer that applies to your task.

---

## Runtime and package manager

The project is managed by **Bun**. Prefer Bun over Node and over package managers like `npm`, `pnpm`, and `yarn`. If another runtime or package manager is required, ask the developer first.

Requires Node.js >= 26.13 (`.nvmrc` pins 26) and Bun >= 1.4.0 (`.bun-version` pins 1.4.x).

## Commands

```sh
bun install        # install dependencies; updates bun.lock and installs Husky hooks (prepare)
bun run dev        # Astro dev server at http://localhost:4321
bun run build      # static output in dist/ (fetches live registry stats)
bun run preview    # serve the production build locally
bun run lint       # ESLint (bun run lint:fix auto-fixes)
bun run type-check # astro check
bun run commit     # interactive conventional-commit prompt
bun run release    # semantic-release (CI/main only; do not run in write mode locally)
```

The build fetches npm / Packagist / PyPI / RubyGems / GitHub APIs at build time. A failed call degrades to `null`; a flaky network must never break the build. Do not commit `dist/` or `.astro/`.

## Project structure

This is a single Astro + Starlight site (not a monorepo). Default locale is `pt-br` (`/pt-br/`), English is `/en/`; `/` redirects based on a saved choice (`localStorage` key `br-utils:lang`), then the browser language, with a pt-BR `<noscript>` fallback.

- `astro.config.mjs` — site URL, locales, sidebar, Starlight overrides, custom CSS, expressive-code themes.
- `src/content/docs/{pt-br,en}/docs/` — documentation pages (Markdown/MDX).
- `src/pages/` — `/` redirect page and `[lang]/` home page.
- `src/components/` — `home/`, `playground/`, `docs/`, `overrides/`.
- `src/data/` — `site.ts` (packages/languages — single source), `stats.ts`, `home.ts`, `snippets.ts`.
- `src/styles/` — `tokens.css` ("Verde-Amarelo" design tokens) and `starlight.css` (Starlight mapping).
- `public/` — static assets (`/img`, favicon, verification file).
- `vercel.json` — trailing-slash policy and redirects for legacy URLs.
- `.github/` — workflows and the `PROJECT_DATES.md` / `scripts/` project-dates automation.

Do not assume a different layout or introduce Docusaurus files — the site is Astro + Starlight.

## Documentation rules

- **Parity is mandatory**: every change under `src/content/docs/` must be made in **both** `pt-br` and `en`, with the same relative file path. Do not add a page to one locale only.
- New page: create the `.md`/`.mdx` in both locales, then register its slug under the matching sidebar group in `astro.config.mjs` (`group(label, ptLabel, items)` helper).
- Frontmatter requires `title` and `description`; use `sidebar.label` when the nav label differs from the title.
- Use locale-relative links (`/pt-br/docs/...`, `/en/docs/...`) or the `href(lang, path)` helper from `src/data/site.ts`; there is no unprefixed default locale.
- Code samples must reflect the real published API of each language. The canonical parity examples live in `src/data/snippets.ts`; keep them in sync with docs.
- The canonical site URL is `https://brutils.lacus.solutions`. Never reintroduce `br-utils.vercel.app` (it only redirects).
- Follow [`docs-authoring.md`](.agents/docs-authoring.md) in full when editing content.

## Design system and UI

- Colors, type, spacing, radii and motion come from `src/styles/tokens.css`. Components must use **semantic tokens** (`--br-*`), never primitive scales or raw hex values; primitives are only referenced inside `tokens.css`.
- Starlight theme variables are mapped in `src/styles/starlight.css`; custom pages and docs must match in both dark and light themes.
- Fonts are loaded via `@fontsource-variable/*` packages declared in `astro.config.mjs` `customCss`.
- Respect `prefers-reduced-motion` for animations (GSAP / CSS).
- See [`design-system.md`](.agents/design-system.md) and [`components.md`](.agents/components.md).

## Data and stats

- `src/data/site.ts` is the **single source of truth** for languages, registries, package names and links. Do not hardcode package names or repo URLs in components or docs.
- `src/data/stats.ts` fetches live registry/GitHub data once per build (`getStats()` memoized). Numbers refresh only on rebuild.
- Home copy and roadmap items live in `src/data/home.ts` and must cover both `en` and `pt-br`.
- See [`data-and-stats.md`](.agents/data-and-stats.md).

## Dependencies

Ask the developer before adding any new dependency (runtime or dev). Run `bun install` after changing `package.json` so `bun.lock` stays in sync. Keep versions pinned as the existing entries are (Astro and Starlight use exact versions).

## Linting and commit standards

- **ESLint** (flat config in `eslint.config.mjs`) uses `eslint-config-any` with the `browser` preset for the site and adds a Node + CommonJS layer for `.github/scripts/**/*.js`. Run `bun run lint` / `bun run lint:fix`. Do not add separate Prettier config files — formatting is enforced through ESLint.
- **Husky** hooks (`.husky/`) run on Git operations: `pre-commit` runs `lint-staged` (`eslint --fix` on staged `*.{js,cjs,mjs,ts,mts,json,jsonc,md}`), `commit-msg` runs `commitlint --edit`, and `pre-push` runs `bun run type-check` and `bun run build`. Never bypass them with `--no-verify`.
- **Conventional Commits** are enforced by `.commitlintrc` (`@commitlint/config-conventional`), e.g. `docs(en): ...`, `feat(components): ...`, `chore: ...`, `fix: ...`. Use `bun run commit` for the interactive prompt. Keep commits atomic and scoped to one concern. Do not commit build output, `.astro/`, or untracked local artifacts.

## CI and workflows

See [`.agents/ci-and-workflows.md`](.agents/ci-and-workflows.md). Key points:

- `ci.yml` — on push/PR to `main`: `bun run lint`, `bun run type-check`, `bun run build` (matrix) and `node --test .github/scripts/sync-project-dates.test.js`.
- `project-dates.yml` + `.github/scripts/sync-project-dates.js` + `.test.js` — org Project 1 date sync. Tests run with `node --test .github/scripts/sync-project-dates.test.js`. The workflow lives **only** in this repo; do not copy it to language repos. Details in [`.github/PROJECT_DATES.md`](.github/PROJECT_DATES.md).
- `license-update.yml` — bumps copyright year in every `LICENSE` on Jan 1 and opens a PR. Do not hand-edit license years.
- `pr-author-assign.yml` — auto-assigns PR authors on `pull_request` events (same-repo PRs only).
- `release.yml` — runs semantic-release (`.releaserc`) on push to `main`/manual dispatch using Node from `.nvmrc` and Bun from `.bun-version`; creates the version tag/GitHub Release from Conventional Commits (first release v1.0.0). The package is private — no npm publish. Do not edit `version` or create release tags by hand.

Workflow files use SHA-pinned actions with version comments. Preserve that pattern when editing.

---

## Agent harnesses

Task-specific instructions live in [`.agents/`](.agents/). Read the catalog at [`.agents/README.md`](.agents/README.md), then read and follow the matching harness file **in full** before starting the task.

| ID                  | File                                                           | Use when                                                                                                                                |
| ------------------- | -------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `site-architecture` | [`.agents/site-architecture.md`](.agents/site-architecture.md) | Routing, locales, redirects, Astro/Starlight config, pages, overrides                                                                   |
| `docs-authoring`    | [`.agents/docs-authoring.md`](.agents/docs-authoring.md)       | Creating, editing, translating, or reviewing pages under `src/content/docs/`                                                            |
| `components`        | [`.agents/components.md`](.agents/components.md)               | Implementing or changing `src/components/**` (home, playground, docs, overrides)                                                        |
| `design-system`     | [`.agents/design-system.md`](.agents/design-system.md)         | Changing `tokens.css`, `starlight.css`, theming, typography, or visual styling                                                          |
| `data-and-stats`    | [`.agents/data-and-stats.md`](.agents/data-and-stats.md)       | Changing `src/data/**`, package/language metadata, roadmap, or build-time stats                                                         |
| `ci-and-workflows`  | [`.agents/ci-and-workflows.md`](.agents/ci-and-workflows.md)   | Editing `.github/workflows/`, `.github/scripts/`, `PROJECT_DATES.md`, ESLint/lint-staged/commitlint/Husky config; deployment validation |

---

## Key paths

| Purpose               | Path                                                                    |
| --------------------- | ----------------------------------------------------------------------- |
| Agent harnesses       | `.agents/`                                                              |
| Site config / sidebar | `astro.config.mjs`                                                      |
| Docs content          | `src/content/docs/{pt-br,en}/docs/`                                     |
| Content schema        | `src/content.config.ts`                                                 |
| Shared package data   | `src/data/site.ts`                                                      |
| Design tokens         | `src/styles/tokens.css`, `src/styles/starlight.css`                     |
| Redirects             | `vercel.json`                                                           |
| CI workflows          | `.github/workflows/`                                                    |
| Lint / git hooks      | `eslint.config.mjs`, `.lintstagedrc`, `.commitlintrc`, `.husky/`        |
| Release / versions    | `.releaserc`, `.github/workflows/release.yml`, `.nvmrc`, `.bun-version` |
| Project-dates docs    | `.github/PROJECT_DATES.md`                                              |
