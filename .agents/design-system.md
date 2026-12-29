---
id: design-system
title: Verde-Amarelo design system
scope: src/styles/tokens.css, src/styles/starlight.css, astro.config.mjs (customCss), component styles
triggers:
  - changing design tokens, color scales, typography, spacing, radius, shadows, or motion
  - theming Starlight or adjusting dark/light parity
  - picking colors or styling new components / docs pages
  - editing src/content/docs/*/docs/design-system.mdx
---

# design-system

"Verde-Amarelo" is the BR Utils design system: scales built from the Brazilian flag colors (verde `#009C3B`, amarelo `#FFDF00`, azul `#002776`), technical typography, dark-first with light-theme parity.

## Files

- `src/styles/tokens.css` — **single source** for primitives and semantic tokens.
  - Primitives: `--verde-{50..950}`, `--amarelo-{50..800}`, `--azul-{50..900}`, `--cinza-{0..950}`. White-ringed steps in the docs specimen are the official flag colors (`verde-500`, `amarelo-400`, `azul-600`).
  - Semantic tokens (`--br-*`): `--br-bg`, `--br-bg-raised`, `--br-surface`, `--br-text`, `--br-text-muted`, `--br-text-subtle`, `--br-primary`, `--br-highlight`, `--br-info`, `--br-border`, `--br-border-strong`, `--br-gradient-flag`, `--br-gradient-text`; spacing `--br-space-1` (4px) … `--br-space-24` (96px) on a 4px grid; radii `sm` 6px, `md` 12px, `lg` 20px, `pill`; motion `--br-ease: cubic-bezier(0.22, 1, 0.36, 1)`, `--br-duration: 240ms`.
  - Font tokens: `--br-font-display` (Space Grotesk), `--br-font-body` (Inter), `--br-font-mono` (JetBrains Mono); sizes `--br-text-xs` … `--br-text-display` (largest two use `clamp()`).
  - Every semantic token has a dark and a light value; dark is the default (`:root`), light under `[data-theme='light']` (check the file's selectors before adding).
- `src/styles/starlight.css` — maps Starlight's `--sl-*` variables onto tokens (accent, grays, nav/sidebar backgrounds, hairlines, content width 48rem, fonts). Do not hardcode Starlight colors anywhere else.
- Fonts load through `@fontsource-variable/*` packages listed in `astro.config.mjs` `customCss` before the local CSS files.

## Rules

1. **Components use semantic tokens only** (`var(--br-*)`). Never use raw hex values or primitive scales (`--verde-500` etc.) in components — primitives are referenced only inside `tokens.css`.
2. **Both themes must work**: check dark and light (theme toggle) for any visual change. Use `color-mix()` or semantic tokens rather than hardcoded dark assumptions.
3. **Color roles**: green = links, success, focus; yellow = primary CTA/highlight (the one thing to click); blue = information; whitespace does the rest.
4. **Motion**: use `--br-ease` / `--br-duration` for UI transitions; page-level animations may use GSAP; always honor `prefers-reduced-motion: reduce`.
5. **Code is first-class**: monospace surfaces; Expressive Code themes are `github-dark-default` / `github-light-default`.

## Docs and specimens

`src/content/docs/{pt-br,en}/docs/design-system.mdx` documents the system and renders `DesignTokens.astro` specimens (`show="colors" | "type" | "components"`). When adding/renaming tokens or component utility classes, update:

- `src/styles/tokens.css` (and `starlight.css` if it affects Starlight),
- the `scales` map in `src/components/docs/DesignTokens.astro` (for color scales),
- both locales of `design-system.mdx`.

## Validation

- `bun run build` must pass.
- Inspect `/pt-br/docs/design-system/` and `/en/docs/design-system/` in `bun run dev`, toggling dark/light.
