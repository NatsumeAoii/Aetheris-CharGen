# `src/data/identity/flavourSheet.ts`

> Companion doc for [`flavourSheet.ts`](./flavourSheet.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Static data — identity flavour pools (bonds, quirks, secrets, phobias & manias) drawn by the identity/backstory engines. Hand-authored catalogue, side-effect light, consumed by the engines in `src/logic/` (often through the folder `index.ts` barrel or a direct import).

Kind: **Static data module** · 281 lines · 16 KiB.

From the file itself: “The "flavour sheet" pools: the small, readable preferences that make a generated character feel like a person — a hobby pursued too keenly, foods they would walk miles for, sayings that escape unbidden. Plain phrase pools (like PERSONALITY_POOL in story/traits) picked by IdentityEngine. Everything here is light medieval fare: hearths, markets, roads, and taverns. No gadgets, no star maps of the future.”

## Key contents

- Exports: `FLAVOUR_HOBBIES` (const), `FLAVOUR_LOVES` (const), `FLAVOUR_HATES` (const), `FLAVOUR_FAVOURITE_FOODS` (const), `FLAVOUR_FAVOURITE_DRINKS` (const), `FLAVOUR_CATCHPHRASES` (const).
- First/main export declaration: `export const FLAVOUR_HOBBIES … = [` — copy this shape for new entries.

## Depends on

- No resolved internal imports.

## Used by

- [`src/data/identity/index.ts`](./index.md)
- Also reached via the barrel(s) above (importers of the barrel, capped):
  - [`src/components/panels/identityPanelPools.ts`](../../components/panels/identityPanelPools.md)
  - [`src/logic/IdentityEngine.ts`](../../logic/IdentityEngine.md)
  - [`test/components/IdentityPanel.test.ts`](../../../test/components/IdentityPanel.test.md)
  - [`test/components/identityPanelPools.test.ts`](../../../test/components/identityPanelPools.test.md)
  - [`test/data/inventory/icons.test.ts`](../../../test/data/inventory/icons.test.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Keep the existing entry shape and exported names exactly; `vite.config.ts` manual-chunk rules key off these paths (large domains get their own `data-*` chunks).
- Append rather than reorder entries: `getRandomElement` picks by index under a seed, so reordering changes previously generated seeded characters.
- Validate with the data tests under `test/data/` (where present) plus `npm test`; keep ids/names unique (see the icons/recipes/container tests for the pattern).

## Related

- Folder barrel [`src/data/identity/index.ts`](./index.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
