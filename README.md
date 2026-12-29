# BR Utils documentation site

Source of <https://brutils.lacus.solutions>: the docs for the **BR Utils** libraries (CPF/CNPJ for JavaScript, PHP, Python and Ruby).

Built with [Astro](https://astro.build) + [Starlight](https://starlight.astro.build), animated with [GSAP](https://gsap.com), deployed on Vercel.

## Setup

Requires Node.js 26.13+ (see `.nvmrc`) and [Bun](https://bun.sh) 1.4+ (see `.bun-version`).

```sh
bun install
bun run dev       # http://localhost:4321
bun run build     # static output in dist/ (fetches live registry stats)
bun run preview   # serves the production build locally
bun run lint      # ESLint (use lint:fix to auto-fix)
bun run type-check
bun run commit    # interactive conventional-commit prompt
bun run release   # Semantic Release (CI / maintainers only)
```

## Git hooks

Husky installs hooks on `bun install`:

- **pre-commit** — `lint-staged` runs `eslint --fix` on staged `*.{js,cjs,mjs,ts,mts,json,jsonc,md}` files.
- **commit-msg** — `commitlint` validates the message against Conventional Commits (`.commitlintrc`).
- **pre-push** — runs `bun run type-check` and `bun run build`.

If a hook rejects your commit or push, fix the reported problem instead of bypassing it with `--no-verify`.

## Structure

| Path                                                             | What                                                                                       |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `astro.config.mjs`                                               | Site URL, locales, sidebar, Starlight overrides and custom CSS.                            |
| `src/content/docs/{pt-br,en}/docs/`                              | All doc pages, Markdown/MDX. Same file names in both locales.                              |
| `src/content.config.ts`                                          | Starlight content collections (`docs` and `i18n`).                                         |
| `src/pages/index.astro`                                          | `/`: redirects to the visitor's language (saved choice → browser language → pt-BR).        |
| `src/pages/[lang]/index.astro`                                   | Home page per locale (`src/components/home/Home.astro`).                                   |
| `src/components/home/`                                           | Landing page sections, roadmap, stats and snippets.                                        |
| `src/components/playground/`                                     | Interactive playground, runs the real `br-utils` npm package client-side.                  |
| `src/components/docs/`                                           | Package tables, name matrix, dependency graph, design-system specimens.                    |
| `src/components/overrides/`                                      | Starlight overrides: `Head` (analytics + locale memory), `Footer`, `Hero`.                 |
| `src/data/site.ts`                                               | Languages, package names per registry, links. **Single source for package data.**          |
| `src/data/stats.ts`                                              | npm / Packagist / PyPI / RubyGems / GitHub stats, fetched at build time.                   |
| `src/data/home.ts`                                               | Home copy (both locales) and roadmap items.                                                |
| `src/data/snippets.ts`                                           | The same calls in every language (API parity) and install commands.                        |
| `src/styles/tokens.css`                                          | "Verde-Amarelo" design tokens. `starlight.css` maps them onto Starlight.                   |
| `vercel.json`                                                    | Trailing-slash policy and redirects for legacy URLs.                                       |
| `.github/`                                                       | Workflows (release, project dates, license years, PR author assignment) and their scripts. |
| `eslint.config.mjs`, `.lintstagedrc`, `.commitlintrc`, `.husky/` | Linting, staged-file checks, commit-message validation and Git hooks.                      |
| `.releaserc`, `.nvmrc`, `.bun-version`                           | Semantic Release config and Node/Bun version pins.                                         |
| `AGENTS.md`, `.agents/`                                          | AI agent guidelines and task-specific context harnesses.                                   |

## Writing docs

- Edit the Markdown under `src/content/docs/`. Update **both** `pt-br` and `en`.
- New page: add the file in both locales with matching paths, then add its slug to `sidebar` in `astro.config.mjs`.
- Frontmatter requires at least `title` and `description`; use `sidebar.label` for the nav label.
- Links between pages use locale-relative paths (`/pt-br/docs/...`, `/en/docs/...`) — there is no unprefixed default locale.
- Stats refresh on every build. Trigger a redeploy (or a scheduled deploy hook) to update them.
- Keep `/` redirect logic and the canonical URL (`https://brutils.lacus.solutions`) intact.

## Contributing

See [`CONTRIBUTING.md`](CONTRIBUTING.md) for setup, Git hooks, validation, code style, and the pull request process.

## Agents

AI agents should start with [`AGENTS.md`](AGENTS.md) for baseline rules and [`.agents/README.md`](.agents/README.md) for the catalog of task-specific context files (site architecture, docs authoring, components, design system, data & stats, CI). `.agents/` is the source of truth for task harnesses; `AGENTS.md` links to it.

## CI

| Workflow               | Trigger                         | What it does                                                                                                                                                                                      |
| ---------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ci.yml`               | Push/PR to `main` + manual      | Runs `bun run lint`, `bun run type-check`, `bun run build` and the project-dates Node tests.                                                                                                      |
| `project-dates.yml`    | Daily cron (23:50 UTC) + manual | Reconciles Start/End dates on organization Project 1 from issue/PR timelines. Manual runs default to dry-run. Needs `PROJECTS_TOKEN`. See [`.github/PROJECT_DATES.md`](.github/PROJECT_DATES.md). |
| `license-update.yml`   | Yearly (Jan 1) + manual         | Bumps the copyright year in every `LICENSE` file and opens a PR.                                                                                                                                  |
| `pr-author-assign.yml` | PR opened/reopened/synchronized | Assigns the PR author.                                                                                                                                                                            |
| `release.yml`          | Push to `main` + manual         | Runs **semantic-release** (`.releaserc`): analyzes Conventional Commits, tags the release and creates a GitHub Release. First release is `v1.0.0`.                                                |

The project-dates workflow lives only in this repository so a single job covers the whole organization Project — do not copy it into language repos.

## Releases

- Versioning uses **semantic-release** (`.releaserc`): `feat` → minor, `fix`/`docs`/`chore`/`ci`/`style`/`refactor`/`perf`/`test` → patch, `BREAKING CHANGE` → major.
- `release.yml` runs `bun run release` on every push to `main` (or manually via `workflow_dispatch`), using Node from `.nvmrc` and Bun from `.bun-version`.
- The package is private — nothing is published to npm; releases are GitHub Releases/tags plus the Vercel deployment to <https://brutils.lacus.solutions>.
- Do not bump `version` in `package.json` or create release tags by hand; semantic-release owns them.
