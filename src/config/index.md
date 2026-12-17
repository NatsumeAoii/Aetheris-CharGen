# `src/config/index.ts`

> Companion doc for [`index.ts`](./index.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Config barrel: re-exports every domain config object (`GENERATION_CONSTANTS` via generation, `CHARACTER_CONFIG`, `STATS_CONFIG`, `INVENTORY_CONFIG`, `IDENTITY_CONFIG`, `WORLD_CONFIG`, `MAGIC_CONFIG`, `MECHANICS_CONFIG`, `BESTIARY_CONFIG`, `INVENTORY_EXPANSION_CONFIG`, `LEGENDARY_IDENTITY_CONFIG`) plus `MAX_LEVEL`, so engines import from `../config` in one place. No numbers of its own.

Kind: **Barrel file** · 12 lines · 1 KiB.

## Key contents

- Pure re-exports (see Depends on):
- re-exports `./generation`
- re-exports `./characterConfig`
- re-exports `./statsConfig`
- re-exports `./inventoryConfig`
- re-exports `./identityConfig`
- re-exports `./worldConfig`
- re-exports `./magicConfig`
- re-exports `./mechanicsConfig`
- re-exports `./bestiaryConfig`
- re-exports `./inventoryExpansionConfig`
- re-exports `./legendaryIdentityConfig`


## How it is consumed / recheck verdict

- When adding a config object, export it here (and check `Generation.ts` if it should join the composite).
- **Verdict:** no readjustment needed; it automatically surfaces the new `SPECIAL_POWERS.MAX_ELIGIBLE_POWERS` through CHARACTER_CONFIG.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/config/generation.ts`](./generation.md)
- [`src/config/characterConfig.ts`](./characterConfig.md)
- [`src/config/statsConfig.ts`](./statsConfig.md)
- [`src/config/inventoryConfig.ts`](./inventoryConfig.md)
- [`src/config/identityConfig.ts`](./identityConfig.md)
- [`src/config/worldConfig.ts`](./worldConfig.md)
- [`src/config/magicConfig.ts`](./magicConfig.md)
- [`src/config/mechanicsConfig.ts`](./mechanicsConfig.md)
- [`src/config/bestiaryConfig.ts`](./bestiaryConfig.md)
- [`src/config/inventoryExpansionConfig.ts`](./inventoryExpansionConfig.md)
- [`src/config/legendaryIdentityConfig.ts`](./legendaryIdentityConfig.md)

## Used by

- [`src/components/panels/identityPanelPools.ts`](../components/panels/identityPanelPools.md)
- [`src/components/panels/worldPanelPools.ts`](../components/panels/worldPanelPools.md)
- [`src/logic/BackstoryEngine.ts`](../logic/BackstoryEngine.md)
- [`src/logic/BestiaryEngine.ts`](../logic/BestiaryEngine.md)
- [`src/logic/CharacterGenerator.ts`](../logic/CharacterGenerator.md)
- [`src/logic/IdentityEngine.ts`](../logic/IdentityEngine.md)
- [`src/logic/LoreEngine.ts`](../logic/LoreEngine.md)
- [`src/logic/MagicEngine.ts`](../logic/MagicEngine.md)
- [`src/logic/MechanicsEngine.ts`](../logic/MechanicsEngine.md)
- [`src/logic/StatEngine.ts`](../logic/StatEngine.md)
- [`src/logic/WorldEngine.ts`](../logic/WorldEngine.md)
- [`src/logic/bestiaryCatalog.ts`](../logic/bestiaryCatalog.md)
- [`src/logic/inventory/InventoryEngine.ts`](../logic/inventory/InventoryEngine.md)
- [`src/logic/inventory/InventoryExpansionEngine.ts`](../logic/inventory/InventoryExpansionEngine.md)
- [`src/logic/inventory/InventoryExpansionScoring.ts`](../logic/inventory/InventoryExpansionScoring.md)
- [`test/components/identityPanelPools.test.ts`](../../test/components/identityPanelPools.test.md)
- …and 2 more (search imports of this path; see FILE_GUIDE.md).

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Only add/remove re-export lines here; no logic, no side effects.
- Barrels pull the whole folder into an import graph — for very large data files, direct file imports keep bundle splitting predictable (see `vite.config.ts` manualChunks).

## Related

- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
