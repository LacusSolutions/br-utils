---
id: docs-authoring
title: Docs authoring and translation
scope: src/content/docs/**, astro.config.mjs (sidebar), src/data/snippets.ts, src/data/site.ts
triggers:
  - creating, editing, rewriting, or reviewing a documentation page
  - translating a page between pt-BR and English
  - adding, renaming, or removing a page or sidebar entry
  - adding an interactive widget or MDX component to a doc page
---

# docs-authoring

All documentation pages live under `src/content/docs/<locale>/docs/`. Paths, frontmatter and sidebar slugs must match across locales.

## Bilingual parity (hard rule)

- Every page exists in **both** `src/content/docs/pt-br/docs/` and `src/content/docs/en/docs/` with the **same relative file path** (e.g. `concepts/cpf.md`, `playground/cnpj.mdx`).
- Any content change must be applied to both locales in the same change/commit series. Do not leave one locale behind, even briefly.
- Titles, sidebar labels, descriptions and prose are localized. Code samples stay in the source language's syntax; comments may be localized but API calls must be identical.
- pt-BR is the default locale and the primary voice; English is a faithful translation, not a different document. When in doubt, translate the pt-BR source rather than inventing content.

## Page frontmatter

```yaml
---
title: Primeiros passos
description: O que é o BR Utils, ...
sidebar:
  label: Primeiros passos # optional: nav label if different from title
---
```

`title` and `description` are required (used by the page head and search). Add `sidebar.order` only if ordering within a group is needed; otherwise ordering comes from `astro.config.mjs`.

## Adding a page

1. Create the file in both locales: `src/content/docs/pt-br/docs/<path>.md` (or `.mdx`) and `src/content/docs/en/docs/<path>.md`.
2. Add its slug (path without `.md`/`.mdx`, prefixed with `docs/`, e.g. `docs/playground/cpf`) to the appropriate `group(...)` in the `sidebar` array of `astro.config.mjs`. The group helper takes English label, pt-BR label, and items.
3. Use `.mdx` only when the page imports/components Astro components; plain Markdown otherwise.
4. Validate with `bun run build` (or at least `bun run dev` and open both locales). Broken slugs in the sidebar fail the build.

## Renaming or moving a page

- Move/rename the file in **both** locales.
- Update the sidebar slug in `astro.config.mjs`.
- Add a redirect in `vercel.json` if the old public URL was reachable (public URLs reflect the slug path under `/{locale}/docs/`).

## Links

- Internal links are locale-relative: `/pt-br/docs/concepts/cpf/`, `/en/docs/concepts/cpf/`. There is no unprefixed docs locale.
- Avoid hardcoding the locale when linking from a shared component — use `href(lang, path)` from `src/data/site.ts`.
- External repo links use `ORG` / `DOCS_REPO` / `LANGUAGES[].repo` constants from `src/data/site.ts` where possible.
- The canonical site origin is `https://brutils.lacus.solutions`.

## Sidebar groups (`astro.config.mjs`)

| Group (en / pt)          | Slugs                                                                     |
| ------------------------ | ------------------------------------------------------------------------- |
| Start here / Comece aqui | `docs`, `docs/installation`, `docs/packages`, `docs/faq`                  |
| Languages / Linguagens   | `docs/js`, `docs/php`, `docs/python`, `docs/ruby`                         |
| Playground / Playground  | `docs/playground/cpf`, `docs/playground/cnpj`                             |
| Concepts / Conceitos     | `docs/concepts/cpf`, `docs/concepts/cnpj`, `docs/concepts/errors`         |
| Project / Projeto        | `docs/roadmap`, `docs/contributing`, `docs/design-system`, `docs/license` |

## MDX components used in docs

- **Playground pages** (`playground/*.mdx`): import `Playground` from `src/components/playground/Playground.astro` with `kind="cpf"` or `kind="cnpj"`. It needs the `.not-content` escape class (already inside the component).
- **Package tables** (`js/php/python/ruby.mdx`, `packages.mdx`, etc.): `PackageTable.astro` (`lang` prop) reads from `src/data/site.ts`.
- **Dependency graph**: `DependencyGraph.astro` (no props) in `packages.mdx`.
- **Name matrix**: `NameMatrix.astro` (no props).
- **Design system** (`design-system.mdx`): `DesignTokens.astro` with `show="colors" | "type" | "components"`.
- **Starlight components**: `Aside`, `Tabs`, `TabItem`, `Code`, `Steps`, etc. from `@astrojs/starlight/components`. MDX rejects HTML comments — use `{/* ... */}`.

## Content rules

- Code samples must match the real published API of each language. The canonical parity examples live in `PARITY_SNIPPETS` and `INSTALL_COMMANDS` in `src/data/snippets.ts`; keep docs and snippets consistent.
- Registry/package names per language come from `LANGUAGES` in `src/data/site.ts` (e.g. `@lacussoft/cpf-utils` on npm, `lacus/cpf-utils` on Packagist, `cpf-utils` on PyPI, `cpf-utilities` on RubyGems). Never type names by hand in prose without checking that file.
- Roadmap status shown on the home page comes from `ROADMAP` in `src/data/home.ts`; `docs/roadmap.md` is prose and should stay aligned with it.
- Do not mention Docusaurus; the site is Astro + Starlight.
- Package READMEs are the source for language-specific API details — link to `readmeUrl()` repos rather than copying large API docs into the site.
