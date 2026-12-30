---
id: data-and-stats
title: Site data, copy, snippets and build-time stats
scope: src/data/site.ts, src/data/stats.ts, src/data/home.ts, src/data/snippets.ts
triggers:
  - adding or renaming a package, language, registry, or repository URL
  - changing package names per registry (npm, Packagist, PyPI, RubyGems)
  - editing home page copy, roadmap items, install commands, or parity snippets
  - changing or debugging registry/GitHub stats fetching
---

# data-and-stats

All structured site content lives in `src/data/`. Components and docs read from these modules — do not duplicate their values elsewhere.

## `src/data/site.ts` — single source of truth for package data

- `ORG`, `DOCS_REPO` — GitHub org and docs repo URLs.
- `Lang` (`'en' | 'pt-br'`), `LOCALES` (`['pt-br', 'en']`).
- `PACKAGE_KEYS` — the 12 package keys in dependency order: `commons`, `cpf-dv/fmt/gen/val/utils`, `cnpj-dv/fmt/gen/val/utils`, `br-utils`.
- `Registry`: `'npm' | 'packagist' | 'pypi' | 'rubygems'`.
- `LANGUAGES`: `js`, `php`, `python`, `ruby` with `name`, `icon`, `color`, `repo`, `registry`, `registryLabel`, published `names` per key, and `packageUrl(name)`.
  - Naming patterns via `same(map, prefix)`: JS prefix `@lacussoft/` (exceptions: `commons → @lacussoft/br-utils-commons`, `cpf-utils`, `cnpj-utils`, `br-utils` unprefixed), PHP prefix `lacus/` (exception: `commons → lacus/br-utils-commons`), Python overrides `commons → br-utils-commons`, `br-utils → br-utilities`, Ruby overrides `commons → br-utils-commons`, `cpf-utils → cpf-utilities`, `cnpj-utils → cnpj-utilities`, `br-utils → br-utilities`.
- `PLANNED_LANGUAGES`: Java/Kotlin, Go, Rust (coming soon; icons only, no docs/registry).
- `PACKAGE_INFO`: per key `{ tier: 'internal' | 'isolated' | 'aggregator', en, pt }` descriptions.
- Helpers: `href(lang, path)` builds locale-relative links (`/en/docs/.../`); `packageFolder(lang, key)` maps key → repo folder (`commons` in every language; Python/Ruby otherwise use the published name); `readmeUrl(lang, key)` links to the package README on GitHub.

**When changing package data**, keep in sync:

1. `src/data/site.ts` (names, keys, URLs, descriptions).
2. `src/data/snippets.ts` if the public API examples change.
3. Docs pages under `src/content/docs/{pt-br,en}/docs/` that mention package names, install commands, or package lists (`packages.mdx`, language pages, `installation.mdx`).
4. `src/components/docs/DependencyGraph.astro` if package layering changes.

## `src/data/home.ts`

- `RoadmapStatus`: `'done' | 'next' | 'exploring'`; `ROADMAP` items with `id`, `status`, `name` and `hint` in both locales.
- `homeStrings(lang)` returns all landing-page copy (meta title/description, hero, stats labels, section headings, roadmap labels, CTAs) for `en` and `pt-br`.
- Any new UI copy on the home page belongs here, not inline in `Home.astro`. Keep both locales complete.

## `src/data/snippets.ts`

- `PARITY_SNIPPETS`: the same three calls (validate CPF, masked format, generate CNPJ) in JavaScript, PHP, Python and Ruby.
- `INSTALL_COMMANDS`: install instructions per language/registry.
- These are shown on the home page and must match the real published APIs and package names.

## `src/data/stats.ts` — build-time registry/GitHub stats

- Fetched **once per build** via `getStats()` (module-level promise `cached`, shared across both locale builds; `json()` memoizes per URL).
- APIs (public, unauthenticated, 10s timeout, up to 3 tries with backoff):
  - npm: `api.npmjs.org/downloads/point/last-month/<name>`, `registry.npmjs.org/<name>/latest`
  - Packagist: `packagist.org/packages/<name>.json`, `repo.packagist.org/p2/<name>.json`
  - PyPI: `pypistats.org/api/packages/<name-with-dashes>/recent`, `pypi.org/pypi/<name>/json`
  - RubyGems: `rubygems.org/api/v1/gems/<name>.json` (all-time total only; monthly is `null`)
  - GitHub: `api.github.com/repos/<owner>/<repo>` (stars)
- `SiteStats`: `packages` (`LANGUAGES.length * PACKAGE_KEYS.length`), `monthlyDownloads`, `stars`, `languages[]` (`version`, `monthly`, `total`, `stars`), `fetchedAt`.
- **Degradation rule**: any failed call returns `null` (404 short-circuits, other errors retry then `null`); the build must never fail because a registry is down. Aggregates (`sum`) return `null` if any input is `null` rather than reporting a partial total; the headline monthly total sums npm, Packagist and PyPI (RubyGems exposes only all-time totals). UI renders `—` for null.
- Numbers only refresh on rebuild — trigger a redeploy to update them. There is no test suite; sanity-check by running `bun run build` and checking the home page output (network access needed).

## Validation

- `bun run build` must pass (it exercises stats fetching and both locale builds).
- Check `/pt-br/` and `/en/` render the updated data; stats display `—` gracefully when offline.
