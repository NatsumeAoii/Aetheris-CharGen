# `src/logic/inventory/InventoryEngine.ts`

> Companion doc for [`InventoryEngine.ts`](./InventoryEngine.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Generates the starting loadout (equipment, jewelry, containers, quickslots, backpack consumables, currency, and weight) and the item-building helpers other inventory code reuses. Role drives armor class and weapon eligibility via config keyword tables plus substring matching against actual role names.

Kind: **Engine (inventory logic)** · 558 lines · 25 KiB.

From the file itself: “Quickslot item builder — pure function at module scope to avoid closure re-creation per generateLoadout call”

## Key contents

- Exports: `InventoryEngine` (const).


## How the logic works

- Tier/rarity: item tier is drawn from the level's `TIER_RANGES` bracket and mapped through `RARITY.TIER_MAP`; grades come from `GRADE_BY_LEVEL`. Mechanic quality tier (DAMAGED…SUPERIOR) is rolled per item via `inventoryItemMetadata` and scales damage/defense/capacity/durability/effect/potion stats.
- Naming: with a `group` (weapons carry METAL/WOOD; armor's `materialGroup` does not take this path), tier ≥ 6 uses the artifact grammar (`{prefix} {base} {suffix}` + quoted quote), otherwise the name becomes `{condition} {material} {variant}` with material tier ±1 jitter (20% chance of tier−1) and condition from the same/previous tier pool. No-group items keep the variant name verbatim.
- Armor: BODY always spawns in the preferred class (first matching `ROLE_ARMOR_TYPE` keyword, else MEDIUM); HEAD/HANDS/LEGS/FEET are chance/guarantee gated; HANDS_2 only if HANDS spawned; SHOULDER cloak is drawn from all shoulder armor regardless of preferred class.
- Containers: BACK picks a random BACK container (the large backpack only enters the pool above `LARGE_BACKPACK_LEVEL`); BELT picks a random belt container. Container generation rolls rarity-based capacity sign/magnitude and slot modifiers; item value is `tier × 15` flat.
- Weapons: eligibility is `validRoles.some(vr => role.includes(vr))` (legacy substrings like `Mage` match `Archmage`) OR the definition lists `Mercenary`, which makes it eligible for every role; fallback is WEAPONS[0]. Off-hand logic branches by role substrings: dual-wielders (rogue/assassin/ranger/berserker) draw from dagger/rapier/sword/axe/claws, casters (mage/wizard/warlock) may get a dagger, everyone else (unless defensive: heavy armor, paladin/knight/cleric substrings) may draw any other 1H weapon. Two-handed mains never get off-hands; items are tagged with handedness (`1H`/`2H`) for the move engine.
- Jewelry slots (RING, RING_2, NECK, EAR, WAIST) each draw a random accessory definition for that slot; quickslots draw one definition per pool (throwable/torch/potion/food) as COMMON-rarity items valued by weight × factor.
- Backpack: quantity from the level bracket, hard-capped by satchel capacity (16 + equipment extraSlots); potions are prefix-filtered to the level's allowed potion tiers; variant price/duration get independent 1×–5× variance rolls (cooldown is not varied). Rolls that exceed capacity are simply discarded. `weight.current` is the rounded sum of all item weights; `calculateMaxWeight` is re-exported from CapacityUtils for the generator's final max-weight stamp.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/data/inventory/index.ts`](../../data/inventory/index.md)
- [`src/types/index.ts`](../../types/index.md)
- [`src/lib/idUtils.ts`](../../lib/idUtils.md)
- [`src/lib/randomUtils.ts`](../../lib/randomUtils.md)
- [`src/logic/inventory/CapacityUtils.ts`](./CapacityUtils.md)
- [`src/config/index.ts`](../../config/index.md)
- [`src/data/inventory/icons.ts`](../../data/inventory/icons.md)
- [`src/logic/inventory/inventoryItemMetadata.ts`](./inventoryItemMetadata.md)
- [`src/logic/inventory/inventorySatchelState.ts`](./inventorySatchelState.md)

## Used by

- [`src/logic/CharacterGenerator.ts`](../CharacterGenerator.md)
- [`src/logic/inventory/index.ts`](./index.md)
- [`test/logic/InventoryEngine.accessories.test.ts`](../../../test/logic/InventoryEngine.accessories.test.md)
- [`test/logic/InventoryEngine.guardrails.test.ts`](../../../test/logic/InventoryEngine.guardrails.test.md)
- [`test/logic/InventoryEngine.icons.test.ts`](../../../test/logic/InventoryEngine.icons.test.md)
- [`test/logic/InventoryEngine.metadata.test.ts`](../../../test/logic/InventoryEngine.metadata.test.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- All randomness through `lib/randomUtils` (seeded) — never `Math.random()` — so seeded loadouts reproduce.
- Re-export public functions from `src/logic/inventory/index.ts`; UI must go through these functions / the character store, not mutate `Character.inventory` directly.
- Cover changes in `test/logic/Inventory*.test.ts` / `inventory*` tests and run `npm test`.

## Related

- Folder barrel [`src/logic/inventory/index.ts`](./index.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
