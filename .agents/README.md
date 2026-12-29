# Agent harnesses

This directory is the **source of truth** for specialized AI agent instructions in the BR Utils documentation site repository. Harnesses are tool-agnostic — any agent (Cursor, Codex, Claude Code, Copilot, Aider, etc.) can load them by path.

[`AGENTS.md`](../AGENTS.md) covers baseline repository rules. This directory owns task-specific instructions; when a harness applies, its file overrides any brief summary in `AGENTS.md`.

## Instruction precedence

When instructions conflict, **the more specific scope wins**:

| Priority    | Location                                | Applies when                       |
| ----------- | --------------------------------------- | ---------------------------------- |
| 1 (highest) | `.agents/<harness>.md` (this directory) | A harness trigger matches the task |
| 2 (lowest)  | Repository [`AGENTS.md`](../AGENTS.md)  | Always (baseline rules)            |

Load and apply every layer relevant to the task. A harness **overrides** `AGENTS.md` on the same topic when both mention it.

## How to use

1. Read [`AGENTS.md`](../AGENTS.md) for baseline rules (runtime, commands, structure, commit standards).
2. When a harness trigger matches the table below, read and follow that harness file **in full** before making changes.
3. Paths in harness files are relative to the repository root.

## Available harnesses

| ID                  | File                                           | Use when                                                                                                                                                                       |
| ------------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `site-architecture` | [`site-architecture.md`](site-architecture.md) | Changing routing, locales, redirects, `astro.config.mjs`, pages, Starlight overrides, `vercel.json`, or deployment behavior                                                    |
| `docs-authoring`    | [`docs-authoring.md`](docs-authoring.md)       | Creating, editing, translating, or reviewing docs under `src/content/docs/`; sidebar entries; MDX components in docs                                                           |
| `components`        | [`components.md`](components.md)               | Implementing or changing `src/components/**` — home sections, playground, docs widgets, Starlight overrides                                                                    |
| `design-system`     | [`design-system.md`](design-system.md)         | Editing `src/styles/tokens.css` or `src/styles/starlight.css`; colors, typography, spacing, motion, light/dark parity                                                          |
| `data-and-stats`    | [`data-and-stats.md`](data-and-stats.md)       | Editing `src/data/**`: package/language metadata, home copy, roadmap, snippets, build-time registry/GitHub stats                                                               |
| `ci-and-workflows`  | [`ci-and-workflows.md`](ci-and-workflows.md)   | Editing `.github/workflows/`, `.github/scripts/`, `PROJECT_DATES.md`, `eslint.config.mjs`, `.lintstagedrc`, `.commitlintrc`, `.husky/`; local validation before declaring done |

## Adding a harness

1. Add `<name>.md` here with YAML frontmatter (`id`, `title`, `scope`, `triggers`).
2. Register it in the table above (this file is the harness catalog — do not duplicate the table elsewhere).
3. Add a one-line pointer under **Agent harnesses** in [`AGENTS.md`](../AGENTS.md) linking back here.

Do not duplicate rules across harnesses: state the rule in the owning harness and reference it from others.
