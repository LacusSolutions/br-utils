---
id: ci-and-workflows
title: CI workflows and repository automation
scope: .github/workflows/**, .github/scripts/**, .github/PROJECT_DATES.md, vercel.json
triggers:
  - editing files under .github/workflows/ or .github/scripts/
  - changing the project-dates sync or license-year automation
  - asking how CI validates changes or what to run locally before declaring done
---

# ci-and-workflows

The docs repo hosts org-level automation in addition to the Astro site.

## Workflows (`.github/workflows/`)

| File | Trigger | Purpose |
| --- | --- | --- |
| `project-dates.yml` | `schedule` daily 23:50 UTC (`50 23 * * *`), `workflow_dispatch` (`dry_run` boolean, default `true`) | Tests then syncs **Start date** / **End date** fields on every card in LacusSolutions Project 1 from issue/PR timeline events (`ProjectV2ItemStatusChangedEvent.createdAt`). Scheduled runs **write** (`DRY_RUN=false`); manual runs default to dry-run. |
| `license-update.yml` | Yearly Jan 1 15:00 UTC + manual | Finds every `LICENSE` starting with `MIT License`, bumps `Copyright (c) YYYY` / `YYYY-YYYY` to the current year, opens a PR if changed. |
| `pr-author-assign.yml` | `pull_request` opened/reopened/synchronize, same-repo PRs only | Assigns the PR author via `toshimaru/auto-author-assign` (SHA-pinned). |

Notes:
- Actions are SHA-pinned with a version comment (e.g. `uses: actions/checkout@<sha> # v7.0.1`). Preserve this pattern; do not switch to floating tags.
- `project-dates.yml` requires secret `PROJECTS_TOKEN` (classic PAT scopes `repo` + `project`, or fine-grained Organization Projects read/write). `GITHUB_TOKEN` cannot access org Projects.
- The project-dates workflow lives **only in this repository** so one job covers the whole org Project. Do not copy it into `br-utils-js`, `br-utils-php`, `br-utils-py`, `br-utils-ruby`, etc.
- Project field names must be exactly `Start date`, `End date` and status options `Backlog`, `Ready`, `In progress`, `Done`; the script fails rather than guessing.
- Full operational details (activation steps, limitations, dry-run instructions) are in [`.github/PROJECT_DATES.md`](../.github/PROJECT_DATES.md). Keep that doc updated when workflow behavior changes.
- Scheduled workflows only run from the default branch (`main`).

## Project-dates scripts (`.github/scripts/`)

- `sync-project-dates.js` — the sync implementation (GraphQL against GitHub Projects v2). Env: `PROJECTS_TOKEN`, `PROJECT_OWNER` (`LacusSolutions`), `PROJECT_NUMBER` (`1`), `DRY_RUN`.
- `sync-project-dates.test.js` — Node's built-in test runner tests.

Run tests locally (Node LTS, no Bun-specific APIs):

```sh
node --test .github/scripts/sync-project-dates.test.js
```

The `test` job runs this before `sync`; keep it green and extending it when changing lifecycle rules.

## Local validation before declaring done

There is no lint/test script for the site itself. For site changes run:

```sh
bun run build
```

and spot-check `bun run dev` in both locales (`/pt-br/`, `/en/`). For workflow/script changes run the Node test command above (and, if practical, a dry-run via workflow_dispatch after merging to `main`).

Do not trigger write-mode scheduled workflows or commit generated artifacts (`dist/`, `.astro/`). Deployment is handled by Vercel from `main`.
