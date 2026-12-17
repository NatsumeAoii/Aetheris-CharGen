# `src/lib/generator.ts`

> Companion doc for [`generator.ts`](./generator.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

THE public generation entry point — per its header, the only API for generating a character. Sanitises/caps the seed, activates the seeded PRNG (`setSeed`), calls `logic/CharacterGenerator.generate()`, then clears the seed back to `Math.random()`. `GenerationMode`: `fresh` rolls may apply preferences + the pity counter, `replay` (shared/URL seeds) ignores both so a shared link always rebuilds the identical character. Contains an obfuscated hidden-seed validator that can force the top pity bracket — see the comments in the file.

Kind: **Library utility** · 135 lines · 6 KiB.

From the file itself: “Generation mode: - 'fresh':  Forge-driven rolls may apply generation preferences and the pity system (generationCount). - 'replay': URL/shared-seed generation. Uses seed and original name only; preferences and pity state are ignored so shared links always reproduce the exact same character and legend graph.”

## Key contents

- Exports: `GenerationMode` (type), `GenerationOptions` (interface), `generateCharacter` (const).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/logic/CharacterGenerator.ts`](../logic/CharacterGenerator.md)
- [`src/lib/randomUtils.ts`](./randomUtils.md)
- [`src/lib/characterInput.ts`](./characterInput.md)
- [`src/types/index.ts`](../types/index.md)

## Used by

- [`src/lib/index.ts`](./index.md)
- [`src/store/characterStore.ts`](../store/characterStore.md)
- [`test/logic/LIContentSweep.test.ts`](../../test/logic/LIContentSweep.test.md)
- [`test/logic/LegendaryIdentityDistribution.test.ts`](../../test/logic/LegendaryIdentityDistribution.test.md)
- [`test/logic/LegendaryIdentityEngine.test.ts`](../../test/logic/LegendaryIdentityEngine.test.md)
- [`test/makeTestCharacter.ts`](../../test/makeTestCharacter.md)
- Also reached via the barrel(s) above (importers of the barrel, capped):
  - [`test/logic/BackstoryEngine.test.ts`](../../test/logic/BackstoryEngine.test.md)
  - [`test/logic/CharacterExpansionEngine.test.ts`](../../test/logic/CharacterExpansionEngine.test.md)
  - [`test/logic/CharacterGenerator.test.ts`](../../test/logic/CharacterGenerator.test.md)
  - [`test/logic/InventoryEngine.accessories.test.ts`](../../test/logic/InventoryEngine.accessories.test.md)
  - [`test/logic/InventoryEngine.guardrails.test.ts`](../../test/logic/InventoryEngine.guardrails.test.md)
  - [`test/logic/InventoryEngine.icons.test.ts`](../../test/logic/InventoryEngine.icons.test.md)
  - [`test/logic/InventoryEngine.metadata.test.ts`](../../test/logic/InventoryEngine.metadata.test.md)
  - [`test/logic/InventoryExpansionEngine.test.ts`](../../test/logic/InventoryExpansionEngine.test.md)
  - [`test/logic/PoolEngine.test.ts`](../../test/logic/PoolEngine.test.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Prefer importing the specific util file directly in UI code so Vite does not pull the whole generator/data graph into the initial chunk (see README).
- Keep functions pure/deterministic unless the file's job is randomness (`randomUtils`) or ids; cover changes in `test/lib/` where present.

## Related

- Folder barrel [`src/lib/index.ts`](./index.md)
- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
