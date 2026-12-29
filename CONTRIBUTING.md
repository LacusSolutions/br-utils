# Contributing to BR Utils docs

Thank you for your interest in improving the BR Utils documentation site! This document explains how to set up the project, the conventions we follow, and how to get your changes merged.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [Available Scripts](#available-scripts)
- [Git Hooks](#git-hooks)
- [Project Structure](#project-structure)
- [Contributing Guidelines](#contributing-guidelines)
- [Development Workflow](#development-workflow)
- [Validation](#validation)
- [Code Style](#code-style)
- [Commits and Deployment](#commits-and-deployment)
- [Pull Request Process](#pull-request-process)
- [Issue Reporting](#issue-reporting)
- [Feature Requests](#feature-requests)
- [License](#license)

## Code of Conduct

This project expects all contributors to be respectful, inclusive, and constructive in every interaction — in issues, pull requests, and reviews.

## Getting Started

Before contributing, please:

1. **Fork the repository** on GitHub.
2. **Clone your fork** locally.
3. **Set up the development environment** (see [Development Setup](#development-setup)).
4. **Create a branch** for your changes.
5. **Make and validate your changes** following this guide.
6. **Submit a pull request**.

## Development Setup

### Prerequisites

- **Bun 1.4+** — package management and scripts (`.bun-version` pins `1.4.x`).
- **Node.js 26.13+** — required by the project (`engines.node >= 26.13`, `.nvmrc` pins `26`) and to run the Node scripts under `.github/scripts/`.
- **Git** — version control.

The project is managed by **Bun**. Use `bun install` and `bun run <script>`; do not introduce `npm`, `pnpm`, or `yarn` lockfiles or scripts.

### Installation

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/br-utils.git
cd br-utils

# Install dependencies (also installs the Husky Git hooks via `prepare`)
bun install

# Verify setup
bun run lint && bun run type-check && bun run build
```

## Available Scripts

```bash
bun run dev          # Astro dev server at http://localhost:4321
bun run build        # Static build into dist/ (fetches live registry stats)
bun run preview      # Serve the production build locally
bun run type-check   # Run astro check
bun run lint         # Run ESLint (add --fix via `bun run lint:fix`)
bun run lint:fix     # Run ESLint with auto-fix
bun run commit       # Interactive conventional-commit prompt
bun run astro        # Pass-through to the Astro CLI
```

One script is reserved for maintainers and CI:

```bash
bun run release      # Run semantic-release (release.yml on main)
```

## Git Hooks

Husky installs three Git hooks on `bun install`:

- **pre-commit** — `lint-staged` runs `eslint --fix` on staged `*.{js,cjs,mjs,ts,mts,json,jsonc,md}` files.
- **commit-msg** — `commitlint` validates the message against Conventional Commits (`.commitlintrc`).
- **pre-push** — runs `bun run type-check` and `bun run build`.

If a hook rejects your commit or push, fix the reported problem instead of bypassing the hook with `--no-verify`.

## Project Structure

```text
br-utils/
├── .agents/                    # Task-specific harnesses for AI agents
├── .github/
│   ├── scripts/                # Project-dates sync (CommonJS) and its tests
│   └── workflows/              # Release, project dates, license years, PR author assignment
├── .husky/                     # Git hooks (pre-commit, commit-msg, pre-push)
├── public/                     # Static assets (img/, favicon, verification file)
├── src/
│   ├── assets/                 # Logo imported by Starlight
│   ├── components/
│   │   ├── docs/               # Package tables, name matrix, dependency graph, design specimens
│   │   ├── home/               # Landing page (Home.astro)
│   │   ├── overrides/          # Starlight overrides: Head, Footer, Hero
│   │   └── playground/         # Interactive CPF/CNPJ playground
│   ├── content/
│   │   ├── docs/{pt-br,en}/docs/   # All documentation pages, Markdown/MDX
│   │   └── i18n/               # Empty UI string overrides
│   ├── data/                   # site.ts, stats.ts, home.ts, snippets.ts
│   ├── pages/                  # "/" locale redirect and "/[lang]/" home page
│   ├── styles/                 # tokens.css (Verde-Amarelo) and starlight.css
│   └── content.config.ts       # Starlight content collections
├── astro.config.mjs            # Site URL, locales, sidebar, Starlight config
├── eslint.config.mjs           # ESLint flat config
├── .releaserc                  # Semantic Release configuration
├── .nvmrc / .bun-version       # Node 26 / Bun 1.4.x version pins
├── vercel.json                 # Trailing slashes and legacy URL redirects
├── AGENTS.md                   # AI agent guidelines
├── CONTRIBUTING.md             # This file
└── package.json
```

Guidelines:

- Documentation pages live under `src/content/docs/` and must exist in **both** `pt-br` and `en` with the same relative path.
- Built artifacts (`dist/`, `.astro/`) and dependencies (`node_modules/`) are never committed.
- Shared package/language metadata belongs in `src/data/site.ts` — do not hardcode package names, registries, or repo URLs elsewhere.
- The project-dates workflow lives only in this repository so one job covers the whole organization Project; do not copy it into the language repos.
- Do not add separate ESLint or Prettier config files — use the root `eslint.config.mjs`.
- Do not reintroduce Docusaurus files — the site is Astro + Starlight.

## Contributing Guidelines

### What we are looking for

- **Documentation** fixes, clarifications, and translations — always in both locales.
- **New documentation pages** (presentation, new data types, tutorials) registered in the sidebar.
- **Playground and UI improvements** in `src/components/`.
- **Design-system and accessibility** improvements using the existing semantic tokens.
- **Bug fixes** for routing, locale redirects, build-time stats, or CI automation (`.github/scripts/`).
- **Tooling and CI** improvements to the build, lint, or deployment setup.

### What we are not looking for

- Changes to only one locale (missing parity between `pt-br` and `en`).
- Content that contradicts the published APIs or package names of a language repository.
- URL changes without a matching redirect in `vercel.json`.
- Reintroducing Docusaurus or adding a client-side framework to the Astro site without prior discussion.
- New runtime or dev dependencies without prior discussion in an issue.
- Changes that bypass the Git hooks (`--no-verify`) or commit build output/secrets.

## Development Workflow

### 1. Create a branch

```bash
git checkout -b feat/your-feature-name
# or
git checkout -b fix/issue-description
# or
git checkout -b docs/topic
```

Branch from an up-to-date `main`.

### 2. Make your changes

- **Docs:** edit both `src/content/docs/pt-br/docs/` and `src/content/docs/en/docs/`. New pages need their slug registered in the matching `group(...)` in `astro.config.mjs`.
- **Links:** use locale-relative paths (`/pt-br/docs/...`, `/en/docs/...`) or the `href(lang, path)` helper from `src/data/site.ts`.
- **Package data:** update `src/data/site.ts`; keep `src/data/snippets.ts`, the docs pages, and `DependencyGraph.astro` in sync when the package surface changes.
- **Components:** read labels in both locales from `Astro.locals.starlightRoute.locale` (or the `lang` prop), and use `--br-*` semantic tokens instead of raw colors.
- **Design tokens:** primitives stay in `src/styles/tokens.css`; components use semantic tokens only. Ensure dark and light themes both work and `prefers-reduced-motion` is respected.
- **Stats:** `src/data/stats.ts` fetches registry/GitHub data at build time and must degrade to `null` on failure.
- **Canonical URL:** the site origin is `https://brutils.lacus.solutions`; do not reintroduce `br-utils.vercel.app`.
- **CI scripts:** `.github/scripts/` is CommonJS (`package.json` with `type: commonjs`); ESLint layers Node/CommonJS globals over it.

### 3. Validate your changes

```bash
# CI-equivalent validation (recommended before opening a PR)
bun run lint && bun run type-check && bun run build

# Visual check in both locales and themes
bun run dev   # http://localhost:4321/pt-br/ and /en/
```

### 4. Commit your changes

```bash
bun run commit
```

or manually:

```bash
git commit -m "docs(en): clarify CNPJ check digit example"
git commit -m "feat(components): add copy button to code blocks"
git commit -m "fix(pages): preserve query string on locale redirect"
```

### 5. Push and open a pull request

```bash
git push origin feat/your-feature-name
```

## Validation

There is no unit test suite for the site itself. CI (`ci.yml`) runs the checks below on pushes and pull requests to `main`; a change is validated by:

1. **Lint** — `bun run lint` (0 errors; warnings should not increase).
2. **Types** — `bun run type-check` (`astro check`).
3. **Build** — `bun run build` (builds both locales, 38 pages, fetches stats).
4. **Manual check** — `bun run dev` and verify `/pt-br/` and `/en/`, dark and light themes, and the affected page/components.

For changes to `.github/scripts/`, also run the Node tests:

```bash
node --test .github/scripts/sync-project-dates.test.js
```

Do not add a JavaScript test framework (Jest, Vitest, etc.) without discussing it first.

## Code Style

### TypeScript / JavaScript

- TypeScript strict mode is enabled (`astro/tsconfigs/strict`); avoid `any` — use concrete payload types or `unknown`.
- Use `interface` for object shapes and `type` for unions.
- Prefer inline type imports (`import { type Foo, bar } from './mod'`).
- Explicit return types on exported/shared functions are encouraged.
- ESLint is configured with `eslint-config-any` (browser preset plus a Node/CommonJS layer for CI scripts); formatting follows its Prettier rules — semicolons, single quotes, 2-space indentation.
- Run `bun run lint:fix` before pushing.

### Astro components

- Plain `.astro` components; no React/Vue/Svelte islands.
- All visible strings must have both English and pt-BR variants.
- Widgets embedded in MDX docs use the `not-content` class so Starlight content styles do not leak in.
- Starlight overrides live in `src/components/overrides/` and are registered in `astro.config.mjs`.
- Read shared data from `src/data/` instead of hardcoding package names and URLs.

### Documentation

- Written in Markdown (`.md`) or MDX (`.mdx`) under `src/content/docs/<locale>/docs/`.
- Frontmatter requires `title` and `description`; use `sidebar.label` when the nav label differs.
- Always update the same file in both locales.
- Give every fenced code block a language (`bash`, `ts`, `php`, `python`, `ruby`, `text`, ...).
- Use locale-relative links; in MDX, use `{/* ... */}` instead of HTML comments.
- Keep code samples consistent with `PARITY_SNIPPETS` / `INSTALL_COMMANDS` in `src/data/snippets.ts` and the published package names in `src/data/site.ts`.

### Naming

- **Components**: PascalCase files (`Home.astro`, `DependencyGraph.astro`)
- **Data modules**: camelCase files (`site.ts`, `home.ts`, `stats.ts`)
- **Types/interfaces**: PascalCase (`Language`, `SiteStats`, `RoadmapItem`)
- **Constants**: UPPER_SNAKE_CASE (`LANGUAGES`, `PACKAGE_KEYS`, `ROADMAP`)
- **Doc slugs**: kebab-case under `docs/` (e.g. `docs/design-system`)

## Commits and Deployment

Commit messages are validated by **commitlint** (`@commitlint/config-conventional`) through the `commit-msg` hook. Use the conventional format `type(scope): subject`; scope is optional. Common types:

| Type       | Use for                                            |
| ---------- | -------------------------------------------------- |
| `feat`     | New pages, components, or site features            |
| `fix`      | Bug fixes (routing, rendering, links, CI scripts)  |
| `docs`     | README, AGENTS, CONTRIBUTING, or docs-site content |
| `style`    | Formatting/lint-only changes                       |
| `chore`    | Tooling, dependencies, configuration               |
| `ci`       | Workflows and `.github/scripts/`                   |
| `refactor` | Internal restructuring without behavior change     |
| `perf`     | Performance improvements                           |

Releases are automated with **semantic-release** (`.releaserc`) on every push to `main` via `.github/workflows/release.yml`. Your commit messages determine the next version:

| Commit type                                                       | Release |
| ----------------------------------------------------------------- | ------- |
| `feat`                                                            | minor   |
| `fix`, `docs`, `chore`, `ci`, `style`, `refactor`, `perf`, `test` | patch   |
| `BREAKING CHANGE:` / `BREAKING CHANGES:` footer                   | major   |

The current version is `1.0.0`, so the first release from `main` is `v1.0.0`. The site is private and is not published to npm — releases are GitHub tags/Releases, and deployment to <https://brutils.lacus.solutions> still happens through Vercel from `main`.

Rules:

- Keep commits atomic and scoped to one concern.
- Keep body lines under 100 characters (commitlint enforces this).
- Do not commit generated files (`dist/`, `.astro/`, coverage, local dumps).
- Do **not** edit the `version` field in `package.json` or create release commits/tags by hand; semantic-release owns them.
- Do **not** edit generated release notes or tags.
- Breaking changes must be described in the PR and marked with a `BREAKING CHANGE:` footer, so maintainers can plan the major release.
- Breaking changes to public URLs must include redirects in `vercel.json` and be described in the PR.

## Pull Request Process

### Before submitting

- `bun run lint` passes with 0 errors.
- `bun run type-check` passes.
- `bun run build` succeeds.
- The affected pages were checked in both `pt-br` and `en`, in dark and light themes.
- Documentation changes are present in both locales and registered in the sidebar if new.
- `src/data/site.ts` remains the single source for package data (no hardcoded names elsewhere).
- `vercel.json` has redirects for any moved public URL.
- Commits follow the conventional format.
- No secrets, generated artifacts, or unauthorized dependencies were added.

### PR description template

```markdown
## Description

Brief description of the change and the motivation behind it.

## Type of Change

- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Tooling / CI

## Validation

- [ ] `bun run lint && bun run type-check && bun run build` passes
- [ ] Checked both `pt-br` and `en` locales (dark and light themes)
- [ ] New/moved pages added to sidebar and redirects (if applicable)

## Checklist

- [ ] Changes follow the style guidelines
- [ ] Self-review completed
- [ ] Documentation updated in both locales
```

### Review process

1. The `pr-author-assign` workflow assigns the PR author automatically.
2. A maintainer reviews the change (Vercel previews help verify rendering).
3. Address requested changes and keep the branch up to date with `main`.
4. Once approved, the PR is merged; pushing to `main` triggers the Vercel deployment and the `release` workflow (semantic-release).

## Issue Reporting

### Bug reports

Please include:

- **Description** — what is wrong and where (page URL and locale).
- **Reproduction** — steps, browser/device, and theme (dark/light).
- **Expected behavior** and **actual behavior** (screenshots or console/build output help).
- **Environment** — browser, Bun/Node version, OS.
- **Additional context** — related links or CI logs.

Examples: broken links, wrong code samples, stale registry stats, layout issues, broken locale redirects.

### Bug report template

```markdown
**Describe the bug**

A clear description of the problem.

**Page / locale**

- URL: `https://brutils.lacus.solutions/...`
- Locale: pt-BR / en
- Theme: dark / light

**To reproduce**

1.
2.
3.

**Expected behavior**

What you expected to happen.

**Environment**

- Browser:
- Bun/Node version:
- OS:
```

## Feature Requests

When suggesting a feature, include:

- **Use case** — the problem it solves and who it affects.
- **Proposed change** — new page, component, playground capability, design improvement, etc.
- **Locales** — how it applies to both `pt-br` and `en`.
- **References** — links to the affected language repositories or official documentation.
- **Alternatives** — other approaches you considered.

Requests that duplicate package-level API documentation (better kept in the language repositories) or that require unapproved runtime dependencies may be declined.

## License

By contributing to BR Utils docs, you agree that your contributions will be licensed under the [MIT License](LICENSE).

---

Thank you for contributing to BR Utils docs!
