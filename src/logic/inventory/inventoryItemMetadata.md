# `src/logic/inventory/inventoryItemMetadata.ts`

> Companion doc for [`inventoryItemMetadata.ts`](./inventoryItemMetadata.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Translates item definitions into `ItemMetadata` and applies the mechanic-quality modifier tiers (DAMAGED…SUPERIOR from `INVENTORY_CONFIG.MECHANIC_QUALITY`) that scale an instance's combat/economic numbers when it is generated.

Kind: **Engine (inventory logic)** · 180 lines · 9 KiB.

## Key contents

- Exports: `InventoryItemDefinitionMetadata` (type), `getItemDefinitionMetadata` (const), `selectItemMechanicModifierTier` (const), `applyItemMechanicModifier` (const).


## How the logic works

- `getItemDefinitionMetadata` whitelists fields (definitionType, equipmentSlot, materialGroup with `group` fallback, handedness, validRoles copy, damage/defense/penalties, effect, durability, capacity, extraSlots, duration/cooldown with `baseDuration`/`baseCooldown` taking precedence when both exist, potionStats).
- `selectItemMechanicModifierTier(itemTier, roll)` clamps tier to 1–8 and walks that tier's weighted pool with the supplied 0–1 roll (callers pass a seeded `getRandom()`), falling back to the last pool entry.
- `scaleInteger` guarantees the scaled value actually moves by at least 1 in the multiplier's direction (when the input magnitude allows), with a floor of 1/-1 for non-zero inputs — so quality tiers never produce invisible no-op scaling. Fractions clamp to [0.01, 1] at 2 decimals.
- `applyItemMechanicModifier` scales benefits (damage, defense, capacity, extraSlots, duration, potion stats incl. antidote tier clamped 1–6) by `benefitMultiplier`, penalties (movement/stealth penalty, cooldown) by `penaltyMultiplier`, durability by its own multiplier, and negative effect values by the penalty multiplier. Item instances therefore diverge from their definitions by design.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/types/potionStats.ts`](../../types/potionStats.md)
- [`src/config/inventoryConfig.ts`](../../config/inventoryConfig.md)
- [`src/types/index.ts`](../../types/index.md)

## Used by

- [`src/logic/inventory/InventoryEngine.ts`](./InventoryEngine.md)
- [`test/logic/inventoryItemMetadata.test.ts`](../../../test/logic/inventoryItemMetadata.test.md)

## Tests

- Mirror test: [`test/logic/inventoryItemMetadata.test.ts`](../../../test/logic/inventoryItemMetadata.test.md)

## Editing guidance

- All randomness through `lib/randomUtils` (seeded) — never `Math.random()` — so seeded loadouts reproduce.
- Re-export public functions from `src/logic/inventory/index.ts`; UI must go through these functions / the character store, not mutate `Character.inventory` directly.
- Cover changes in `test/logic/Inventory*.test.ts` / `inventory*` tests and run `npm test`.

## Related

- Folder barrel [`src/logic/inventory/index.ts`](./index.md)
- Mirror test [`test/logic/inventoryItemMetadata.test.ts`](../../../test/logic/inventoryItemMetadata.test.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
