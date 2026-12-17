# `src/logic/CharacterGenerator.ts`

> Companion doc for [`CharacterGenerator.ts`](./CharacterGenerator.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Top-level orchestrator that assembles a complete `Character`: it rolls race/role, level, and age, then composes stats, special powers, skills/titles, the inventory loadout, all expansion sections, and finally the backstory. It is only called through `lib/generator.ts`, which owns seed sanitising and PRNG activation/cleanup.

Kind: **Engine (generation logic)** · 111 lines · 5 KiB.

From the file itself: “Generate a complete character from a name and generation count. @param name Display name for the character (trimmed, falls back to DEFAULT_NAME). @param currentGenerationCount Lifetime roll counter — triggers pity-system bonus tiers. @returns A frozen, ready-to-render Character object with pre-sorted skills/titles.”

## Key contents

- Exports: `CharacterGenerator` (const).


## How the logic works

- Guard: throws if RACES or ROLES data is empty, so a broken data barrel fails loudly instead of generating a hollow character.
- Level roll (`determineCharacterLevel`): pity brackets first — every 10th roll is level 100–500, every 100th is 500–1000, every 1000th is 1000–`LEVEL.MAX` and marks the character a Wanderer. Otherwise a `getRandom()` draw walks `LEVEL.DISTRIBUTION` thresholds and the level is drawn inside that bracket.
- Age comes from `GENERATION_CONSTANTS.AGE.BRACKETS` by level; Wanderers get fixed affiliations (`Wanderer`/`None`/`None`), everyone else gets `LoreEngine.determineAffiliations(race)`.
- Composition order: stats (`StatEngine`) → special powers and skills/titles (`LoreEngine`) → loadout (`InventoryEngine.generateLoadout`) → max weight recomputed from flattened stats (base + combat without dps + resource) and equipment capacity.
- Expansions are generated from the core character, then two merges happen: inventory-context items are folded into the satchel (priority over filler consumables, capacity-capped), and magic spells are merged into skills without duplicating names.
- Backstory is generated last from the fully assembled character (including spell-merged skills), assigned before `Object.freeze(character)` — the freeze is shallow, so nested objects are not protected.
- Determinism: every content draw goes through `lib/randomUtils` under the active seed, and `makeId` is seed-aware (seeded byte generation when `isSeededRandom()`), so the same seed + name + generation count reproduces the same character including ids.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/config/index.ts`](../config/index.md)
- [`src/lib/idUtils.ts`](../lib/idUtils.md)
- [`src/lib/randomUtils.ts`](../lib/randomUtils.md)
- [`src/logic/StatEngine.ts`](./StatEngine.md)
- [`src/logic/LoreEngine.ts`](./LoreEngine.md)
- [`src/logic/inventory/InventoryEngine.ts`](./inventory/InventoryEngine.md)
- [`src/logic/BackstoryEngine.ts`](./BackstoryEngine.md)
- [`src/logic/expansion/CharacterExpansionEngine.ts`](./CharacterExpansionEngine.md)
- [`src/logic/MagicEngine.ts`](./MagicEngine.md)
- [`src/logic/inventory/inventoryContextItems.ts`](./inventory/inventoryContextItems.md)
- [`src/data/character/index.ts`](../data/character/index.md)
- [`src/types/index.ts`](../types/index.md)
- [`src/lib/characterInput.ts`](../lib/characterInput.md)

## Used by

- [`src/lib/generator.ts`](../lib/generator.md)
- [`test/logic/CharacterGenerator.test.ts`](../../test/logic/CharacterGenerator.test.md)

## Tests

- Mirror test: [`test/logic/CharacterGenerator.test.ts`](../../test/logic/CharacterGenerator.test.md)

## Editing guidance

- Determinism is a feature: draw all randomness from `lib/randomUtils` after `setSeed`, keep order of pool iteration stable, and never call `Math.random()`/`Date.now()` for content picks.
- Read tuning numbers from `src/config/*` and content from `src/data/*` — do not hard-code data tables or balance numbers in the engine.
- Add/update the mirror test in `test/logic/<SameName>.test.ts` and run `npx vitest run test/logic/<SameName>.test.ts`.

## Related

- Mirror test [`test/logic/CharacterGenerator.test.ts`](../../test/logic/CharacterGenerator.test.md)
- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
