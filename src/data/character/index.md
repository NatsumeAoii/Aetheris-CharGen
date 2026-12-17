# `src/data/character/index.ts`

> Companion doc for [`index.ts`](./index.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Static data — core character definition data (races, roles, ranks, per-role skills/titles, special powers, collection descriptions, and illogical-combination bans). Hand-authored catalogue, side-effect light, consumed by the engines in `src/logic/` (often through the folder `index.ts` barrel or a direct import).

Kind: **Barrel file** · 9 lines · 0 KiB.

## Key contents

- Pure re-exports (see Depends on):
- re-exports `./races`
- re-exports `./roles`
- re-exports `./ranks`
- re-exports `./roleSkills`
- re-exports `./roleTitles`
- re-exports `./collectionDesc`
- re-exports `./specialPowers`
- re-exports `./unlogicalCombinations`

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/data/character/races.ts`](./races.md)
- [`src/data/character/roles.ts`](./roles.md)
- [`src/data/character/ranks.ts`](./ranks.md)
- [`src/data/character/roleSkills.ts`](./roleSkills.md)
- [`src/data/character/roleTitles.ts`](./roleTitles.md)
- [`src/data/character/collectionDesc.ts`](./collectionDesc.md)
- [`src/data/character/specialPowers.ts`](./specialPowers.md)
- [`src/data/character/unlogicalCombinations.ts`](./unlogicalCombinations.md)

## Used by

- [`src/config/statsConfig.ts`](../../config/statsConfig.md)
- [`src/lib/rankUtils.ts`](../../lib/rankUtils.md)
- [`src/logic/CharacterGenerator.ts`](../../logic/CharacterGenerator.md)
- [`src/logic/LoreEngine.ts`](../../logic/LoreEngine.md)
- [`test/data/inventory/icons.test.ts`](../../../test/data/inventory/icons.test.md)
- [`test/logic/LoreEngine.guardrails.test.ts`](../../../test/logic/LoreEngine.guardrails.test.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Only add/remove re-export lines here; no logic, no side effects.
- Barrels pull the whole folder into an import graph — for very large data files, direct file imports keep bundle splitting predictable (see `vite.config.ts` manualChunks).

## Related

- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
