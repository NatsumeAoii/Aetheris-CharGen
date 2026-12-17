# `index.html`

> Companion doc for [`index.html`](./index.html) · Index of all per-file docs: [FILE_GUIDE.md](./FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

The single Vite HTML entry: `<div id="root">`, module script `/src/main.tsx`, Cinzel + Inter fonts, favicon `/favicon.svg`, Open Graph/Twitter meta, and an inline FOUC-prevention script that reads `localStorage.theme` and sets `data-theme` (default dark) before first paint.

Kind: **Project file** · 57 lines · 2 KiB.

## Key contents

- Title: “Aetheris Character Forge”.
- Scripts: `/src/main.tsx`.
- Linked assets: `/favicon.svg`, `https://natsumeaoii.github.io/Aetheris-CharGen/`, `https://fonts.googleapis.com`, `https://fonts.gstatic.com`, `https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Inter:wght@300;400;500;600&display=swap`.

## Depends on

- No resolved internal imports.

## Used by

- Nothing imports it — it is the Vite entry HTML that loads `src/main.tsx`.

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Follow the conventions of neighbouring files in the same folder.

## Related

- Master index [FILE_GUIDE.md](./FILE_GUIDE.md)
