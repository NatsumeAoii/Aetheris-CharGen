# `src/styles/customization.css`

> Companion doc for [`customization.css`](./customization.css) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Global/accessibility-layer CSS. `theme.css` holds the design tokens (all colours/typography must be defined there), `customization.css` is the manual tuning layer loaded after it, and `cathedral.css` adds component atmosphere/motion on top.

Kind: **Stylesheet** · 58 lines · 2 KiB.

## Key contents

- 23 CSS custom properties (e.g. `--custom-font-mono`, `--custom-font-sans`, `--custom-font-serif`, `--custom-motion-base`, `--custom-motion-fast`, `--custom-motion-scale`, `--custom-motion-slow`, `--custom-panel-height-max`).

## Depends on

- No resolved internal imports.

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
