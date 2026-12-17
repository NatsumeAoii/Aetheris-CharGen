# `src/data/character/roles.ts`

> Companion doc for [`roles.ts`](./roles.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Static data — core character definition data (races, roles, ranks, per-role skills/titles, special powers, collection descriptions, and illogical-combination bans). Hand-authored catalogue, side-effect light, consumed by the engines in `src/logic/` (often through the folder `index.ts` barrel or a direct import).

Kind: **Static data module** · 2,453 lines · 41 KiB.

From the file itself: “Master list of all playable roles (classes) with stat profiles and descriptions.”

## Key contents

- Exports: `ROLES` (const).
- First/main export declaration: `export const ROLES … = {` — copy this shape for new entries.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/types/index.ts`](../../types/index.md)

## Used by

- [`src/data/character/index.ts`](./index.md)
- [`src/data/character/specialPowers.ts`](./specialPowers.md)
- [`src/data/character/unlogicalCombinations.ts`](./unlogicalCombinations.md)
- Also reached via the barrel(s) above (importers of the barrel, capped):
  - [`src/config/statsConfig.ts`](../../config/statsConfig.md)
  - [`src/lib/rankUtils.ts`](../../lib/rankUtils.md)
  - [`src/logic/CharacterGenerator.ts`](../../logic/CharacterGenerator.md)
  - [`src/logic/LoreEngine.ts`](../../logic/LoreEngine.md)
  - [`test/data/inventory/icons.test.ts`](../../../test/data/inventory/icons.test.md)
  - [`test/logic/LoreEngine.guardrails.test.ts`](../../../test/logic/LoreEngine.guardrails.test.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Keep the existing entry shape and exported names exactly; `vite.config.ts` manual-chunk rules key off these paths (large domains get their own `data-*` chunks).
- Append rather than reorder entries: `getRandomElement` picks by index under a seed, so reordering changes previously generated seeded characters.
- Validate with the data tests under `test/data/` (where present) plus `npm test`; keep ids/names unique (see the icons/recipes/container tests for the pattern).

## Related

- Folder barrel [`src/data/character/index.ts`](./index.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
