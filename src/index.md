# `src/index.css`

> Companion doc for [`index.css`](./index.css) · Index of all per-file docs: [FILE_GUIDE.md](../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Reserved base-styles file — its own comment says the Tailwind import is handled by `theme.css` and this file is for future custom base styles. Imported last by `main.tsx`.

Kind: **Stylesheet** · 1 lines · 0 KiB.

From the file itself: “Base Tailwind import handled by theme.css — this file reserved for future custom base styles”

## Key contents

- Plain CSS rules (see file).

## Depends on

- No resolved internal imports.

## Used by

- [`src/main.tsx`](./main.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Edit tokens in `theme.css` and broad tuning knobs in `customization.css` first; avoid scattering magic values into components.
- Loaded order in `main.tsx` is theme -> customization -> cathedral -> index.css — later layers win on equal specificity.
- Theme tests live in `test/styles/`; run them after token renames.

## Related

- Master index [FILE_GUIDE.md](../FILE_GUIDE.md)
