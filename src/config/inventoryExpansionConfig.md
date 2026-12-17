# `src/config/inventoryExpansionConfig.ts`

> Companion doc for [`inventoryExpansionConfig.ts`](./inventoryExpansionConfig.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Counts and scoring inputs for the inventory-context pools (curios, cuisine, enchantments, instruments, merchandise, recipes): per-level count brackets, role-keyword weight rules, enchantment rarity caps, and recipe difficulty floors. Consumed by `InventoryExpansionEngine`/`Scoring` via ExpansionUtils resolvers.

Kind: **Configuration** · 162 lines · 8 KiB.

## Key contents

- Exports: `INVENTORY_EXPANSION_CONFIG` (const).


## How it is consumed / recheck verdict

- Counts are per-section totals by level — enlarging pools requires no count change (variety rises, totals stay).
- `resolveMaxRarity`/`resolveMinDifficulty` use `resolveChoice`: the cap drawn is a *random element* of the bracket's list (e.g. `['Common','Uncommon']`), not the list maximum — caps therefore vary per generation within a bracket by design.
- Role weight rules match by substring keywords against the actual role name (`roleMatches`). Several keywords are legacy: `warrior`/`berserker`/`samurai`/`performer`/`chemist`/`merchant`/`noble`/`smuggler` match few or no current role names, while `knight`/`paladin`/`mage`/`ranger`/`bard`/`rogue` etc. match many — weights are relative biases (not gates), the system still functions, and the recent additions did not affect these pools, so they were left as-is and documented here rather than silently rewritten.
- Recipe difficulty floors use *negative* modifiers (higher level = more negative = harder recipes unlocked); the scoring formula rewards |difficultyModifier| scaled by level.
- **Verdict:** no readjustment needed — none of these six pools changed size in the recent additions.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/logic/expansion/ExpansionUtils.ts`](../logic/expansion/ExpansionUtils.md)

## Used by

- [`src/config/index.ts`](./index.md)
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
