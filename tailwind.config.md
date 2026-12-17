# `tailwind.config.js`

> Companion doc for [`tailwind.config.js`](./tailwind.config.js) · Index of all per-file docs: [FILE_GUIDE.md](./FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Tailwind v3-style config mapping font sizes/weights/leading/fonts/spacing/radius/shadows to the CSS variables defined in `src/styles/theme.css` (`--fs-*`, `--fw-*`, `--font-*`, `--space-*`, `--radius-*`, `--shadow-*`). Caution: no `@config` reference to this file was found in `src/` and the active Tailwind v4 entry is `@import "tailwindcss"` in `theme.css`, so verify it is still loaded before relying on edits here; colours are documented as living in `theme.css` via `@theme`.

Kind: **Project file** · 64 lines · 2 KiB.

From the file itself: “@type {import('tailwindcss').Config}”

## Key contents

- Exports: a default export.

## Depends on

- No resolved internal imports.
- External packages: `tailwindcss`.

## Used by

- Tooling entry point (read by npm/Vite/ESLint/CI directly, not imported from code).

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Follow the conventions of neighbouring files in the same folder.

## Related

- Master index [FILE_GUIDE.md](./FILE_GUIDE.md)
