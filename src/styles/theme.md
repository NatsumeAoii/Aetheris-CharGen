# `src/styles/theme.css`

> Companion doc for [`theme.css`](./theme.css) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Global/accessibility-layer CSS. `theme.css` holds the design tokens (all colours/typography must be defined there), `customization.css` is the manual tuning layer loaded after it, and `cathedral.css` adds component atmosphere/motion on top.

Kind: **Stylesheet** · 1,105 lines · 33 KiB.

## Key contents

- 273 CSS custom properties (e.g. `--animate-fade-in`, `--animate-float`, `--animate-pulse-glow`, `--animate-pulse-slow`, `--animate-radar-spin`, `--animate-tab-enter`, `--base-accent-100`, `--base-accent-400`); 35 class selectors (e.g. `.bd-default`, `.bd-strong`, `.bg-elevated`, `.bg-page`, `.bg-surface`, `.border-gold-glow`, `.btn-gilded`, `.codex-inset`, `.codex-panel`, `.drop-shadow-accent`).

## Depends on

- No resolved internal imports.
- External packages: `tailwindcss`.

## Used by

- [`src/main.tsx`](../main.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Edit tokens in `theme.css` and broad tuning knobs in `customization.css` first; avoid scattering magic values into components.
- Loaded order in `main.tsx` is theme -> customization -> cathedral -> index.css — later layers win on equal specificity.
- Theme tests live in `test/styles/`; run them after token renames.

## Related

- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
