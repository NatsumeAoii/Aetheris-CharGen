# `src/config/inventoryConfig.ts`

> Companion doc for [`inventoryConfig.ts`](./inventoryConfig.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Loadout generation tuning consumed by `InventoryEngine`: tier ranges by level, backpack quantity, equipment-slot guarantees and per-slot spawn chances, role→armor class keywords, the large-backpack level gate, rarity/grade tables, mechanic-quality pools and modifiers, container capacity/slot modifiers by rarity, and potion tier availability by level.

Kind: **Configuration** · 277 lines · 12 KiB.

From the file itself: “inventoryConfig.ts — Inventory Generation Configuration Equipment tiers, slot chances, rarities, container modifiers, potion tiers, grades, and role-armor mappings. Consumed by InventoryEngine.”

## Key contents

- Exports: `INVENTORY_CONFIG` (const).


## How it is consumed / recheck verdict

- Slot chances are *per-slot spawn* probabilities (only consulted when the guarantee bracket doesn't force the slot), not per-item probabilities — so enlarging item pools (weapons 11→18 bases, accessories 7→12, containers 7→13, throwables 3→9) does not dilute spawn rates and needs no numeric readjustment. Guarantees escalate: core armor always from level 50, accessories from 69, quickslots from 100 (`EQUIPMENT_GUARANTEE`).
- `LARGE_BACKPACK_LEVEL` (20) now works as a pool gate rather than a hard switch: `InventoryEngine` picks a random BACK container, excluding `large_backpack` at or below the gate. Capacity impact checked: satchel capacity = 16 + equipment extraSlots (container def + rarity slots modifier, +3…+22 by tier) sits ~21–61 across brackets, always above the rolled backpack quantity for its bracket (5–8 → 25–35), so no quantity readjustment was required; the random BACK pick mainly trims filler on the rare low-capacity rolls, with context items taking priority anyway.
- TIER_RANGES/POTION_TIER_RANGES are level-banded rarity/potion-prefix unlocks — the new item bases reuse the same tiers, so bands stay correct.
- MECHANIC_QUALITY (the DAMAGED…SUPERIOR pools and benefit/penalty/durability multipliers) and CONTAINER_MODIFIERS apply per generated instance regardless of base type — new bases inherit identical tuning with no changes.
- Grade pools intentionally include display strings `MY` (≤2999) and `???` (Infinity) alongside letter grades; pre-existing cosmetic oddity, left untouched as it is not balance-related.
- **Verdict:** no numeric readjustment needed; the engine-side BACK-pool randomization (previous turn) was the only behavioural change required for the new containers to spawn.

## Depends on

- No resolved internal imports.

## Used by

- [`src/config/generation.ts`](./generation.md)
- [`src/config/index.ts`](./index.md)
- [`src/logic/inventory/inventoryItemMetadata.ts`](../logic/inventory/inventoryItemMetadata.md)
- [`test/logic/inventoryItemMetadata.test.ts`](../../test/logic/inventoryItemMetadata.test.md)
- Also reached via the barrel(s) above (importers of the barrel, capped):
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
  - …and 6 more via barrel.

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Change numbers here, not in engines/data, when rebalancing counts or chances; keep the `*_BY_LEVEL` bracket shape (`maxLevel` ascending, ending in `Infinity`) intact where used.
- Export through `src/config/index.ts` if a new config object is added; run `npx vitest run test/config/ test/logic/` (or `npm test`) after tuning changes.

## Related

- Folder barrel [`src/config/index.ts`](./index.md)
- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
