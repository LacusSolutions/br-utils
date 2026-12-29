---
id: ci-and-workflows
title: CI workflows and repository automation
scope: .github/workflows/**, .github/scripts/**, .github/PROJECT_DATES.md, vercel.json, eslint.config.mjs, .lintstagedrc, .commitlintrc, .husky/**, .releaserc, .nvmrc, .bun-version
triggers:
  - editing files under .github/workflows/ or .github/scripts/
  - changing the project-dates sync or license-year automation
  - editing ESLint, lint-staged, commitlint, Husky hook, or Semantic Release configuration
  - changing Node/Bun version pins (.nvmrc, .bun-version)
  - asking how CI validates changes or what to run locally before declaring done
---

# ci-and-workflows

The docs repo hosts org-level automation in addition to the Astro site.

## Workflows (`.github/workflows/`)

| File                   | Trigger                                                                                             | Purpose                                                                                                                                                                                                                                                                                                                       |
| ---------------------- | --------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ci.yml`               | Push/PR to `main`, `workflow_dispatch`                                                              | Matrix running `bun run lint`, `bun run type-check` and `bun run build` with Node from `.nvmrc` and Bun from `.bun-version`; separate job runs `node --test .github/scripts/sync-project-dates.test.js`.                                                                                                                      |
| `project-dates.yml`    | `schedule` daily 23:50 UTC (`50 23 * * *`), `workflow_dispatch` (`dry_run` boolean, default `true`) | Tests then syncs **Start date** / **End date** fields on every card in LacusSolutions Project 1 from issue/PR timeline events (`ProjectV2ItemStatusChangedEvent.createdAt`). Scheduled runs **write** (`DRY_RUN=false`); manual runs default to dry-run.                                                                      |
| `license-update.yml`   | Yearly Jan 1 15:00 UTC + manual                                                                     | Finds every `LICENSE` starting with `MIT License`, bumps `Copyright (c) YYYY` / `YYYY-YYYY` to the current year, opens a PR if changed.                                                                                                                                                                                       |
| `pr-author-assign.yml` | `pull_request` opened/reopened/synchronize, same-repo PRs only                                      | Assigns the PR author via `toshimaru/auto-author-assign` (SHA-pinned).                                                                                                                                                                                                                                                        |
| `release.yml`          | Push to `main`, `workflow_dispatch`                                                                 | Runs `bun run release` (semantic-release) with Node from `.nvmrc` (`26`) and Bun from `.bun-version` (`1.4.x`). Analyzes Conventional Commits per `.releaserc`, creates the Git tag and GitHub Release (first release `v1.0.0`); `@semantic-release/git` commits `package.json` if changed. No npm publish (private package). |

Notes:

- Actions are SHA-pinned with a version comment (e.g. `uses: actions/checkout@<sha> # v7.0.1`). Preserve this pattern; do not switch to floating tags.
- `project-dates.yml` requires secret `PROJECTS_TOKEN` (classic PAT scopes `repo` + `project`, or fine-grained Organization Projects read/write). `GITHUB_TOKEN` cannot access org Projects.
- The project-dates workflow lives **only in this repository** so one job covers the whole org Project. Do not copy it into `br-utils-js`, `br-utils-php`, `br-utils-py`, `br-utils-ruby`, etc.
- Project field names must be exactly `Start date`, `End date` and status options `Backlog`, `Ready`, `In progress`, `Done`; the script fails rather than guessing.
- Full operational details (activation steps, limitations, dry-run instructions) are in [`.github/PROJECT_DATES.md`](../.github/PROJECT_DATES.md). Keep that doc updated when workflow behavior changes.
- Scheduled workflows only run from the default branch (`main`).
- Semantic Release owns versions, tags, and release notes. Do not bump `version` in `package.json` or push release tags manually. Release rules live in `.releaserc`: `feat` → minor, `BREAKING CHANGE` → major, every other conventional type → patch.

## Project-dates scripts (`.github/scripts/`)

- `sync-project-dates.js` — the sync implementation (GraphQL against GitHub Projects v2). Env: `PROJECTS_TOKEN`, `PROJECT_OWNER` (`LacusSolutions`), `PROJECT_NUMBER` (`1`), `DRY_RUN`.
- `sync-project-dates.test.js` — Node's built-in test runner tests.

Run tests locally (Node LTS, no Bun-specific APIs):

```sh
node --test .github/scripts/sync-project-dates.test.js
```

The `test` job runs this before `sync`; keep it green and extending it when changing lifecycle rules.

`.github/scripts/package.json` pins `"type": "commonjs"` because the root `package.json` is `"type": "module"` — without it `node .github/scripts/*.js` fails on `require`. ESLint gets the same treatment: `eslint.config.mjs` layers Node + CommonJS globals on `.github/scripts/**/*.js` (with `no-console` off, since the script logs through `console.log` on purpose).

## Git hooks and commit plumbing

Mirrors `LacusSolutions/open-zap` (Semantic Release workflow/config) and `LacusSolutions/open-zap-js` (ESLint/Husky/commitlint):

- `.releaserc` — semantic-release plugins: commit-analyzer (conventionalcommits + releaseRules), release-notes-generator, `@semantic-release/npm` (`npmPublish: false` — bumps `package.json` version without publishing), `@semantic-release/git` (`package.json` asset with `chore: deploy ... [skip ci]` message), `@semantic-release/github`. All plugins are declared in `package.json` devDependencies.
- `eslint.config.mjs` — `eslint-config-any` `browser` preset (adapted from `sharedNodeAndBrowser` for this frontend project), ignoring `.astro/`, plus the CI-scripts override.
- `.lintstagedrc` — `eslint --fix` on staged `*.{js,cjs,mjs,ts,mts,json,jsonc,md}`.
- `.commitlintrc` — `@commitlint/config-conventional`.
- `.husky/pre-commit` → `bun x lint-staged`; `.husky/commit-msg` → `bun x commitlint --edit "$1"`; `.husky/pre-push` → `bun run type-check` and `bun run build` (replaces the reference repo's `test` step, since this site has no unit test suite).

`prepare` script (`husky`) runs on `bun install`. Do not bypass hooks with `--no-verify`.

## Local validation before declaring done

For site changes run:

```sh
bun run lint
bun run type-check
bun run build
```

and spot-check `bun run dev` in both locales (`/pt-br/`, `/en/`). For workflow/script changes run `bun run lint` plus the Node test command above (and, if practical, a dry-run via workflow_dispatch after merging to `main`).

Do not trigger write-mode scheduled workflows locally; do not run `bun run release` in write mode outside CI, and never create release tags manually. Do not commit generated artifacts (`dist/`, `.astro/`). Deployment is handled by Vercel from `main`, and releases/tags by `release.yml`.
