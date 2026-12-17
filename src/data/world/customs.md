# `src/data/world/customs.ts`

> Companion doc for [`customs.ts`](./customs.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Static data — world lore data (factions, deities, history, landmarks, languages, customs, and per-race guild/region tables). Hand-authored catalogue, side-effect light, consumed by the engines in `src/logic/` (often through the folder `index.ts` barrel or a direct import).

Kind: **Static data module** · 561 lines · 31 KiB.

From the file itself: “A cultural tradition or social practice observed by a specific race or faction within Aetheris. Organized by cultural lineages to apply variations to grouped races efficiently.”

## Key contents

- Exports: `CustomType` (type), `CustomVariation` (interface), `Custom` (interface), `CUSTOMS` (const).
- First/main export declaration: `export const CUSTOMS … = [` — copy this shape for new entries.

## Depends on

- No resolved internal imports.

## Used by

- [`src/data/world/index.ts`](./index.md)
- Also reached via the barrel(s) above (importers of the barrel, capped):
  - [`src/components/panels/WorldPanel.tsx`](../../components/panels/WorldPanel.md)
  - [`src/components/panels/worldPanelPools.ts`](../../components/panels/worldPanelPools.md)
  - [`src/logic/LoreEngine.ts`](../../logic/LoreEngine.md)
  - [`src/logic/WorldEngine.ts`](../../logic/WorldEngine.md)
  - [`test/data/inventory/icons.test.ts`](../../../test/data/inventory/icons.test.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Keep the existing entry shape and exported names exactly; `vite.config.ts` manual-chunk rules key off these paths (large domains get their own `data-*` chunks).
- Append rather than reorder entries: `getRandomElement` picks by index under a seed, so reordering changes previously generated seeded characters.
- Validate with the data tests under `test/data/` (where present) plus `npm test`; keep ids/names unique (see the icons/recipes/container tests for the pattern).

## Related

- Folder barrel [`src/data/world/index.ts`](./index.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
