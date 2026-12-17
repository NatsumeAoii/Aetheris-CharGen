# `src/lib/characterInput.ts`

> Companion doc for [`characterInput.ts`](./characterInput.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Shared non-React utility (or, for `generator.ts`, the public generation entry point). Imported by engines, stores, routes and components alike — keep dependency direction pointing inward (lib does not import components).

Kind: **Library utility** · 43 lines · 1 KiB.

## Key contents

- Exports: `MAX_CHARACTER_NAME_LENGTH` (const), `MAX_CHARACTER_SEED_LENGTH` (const), `FALLBACK_SEED_LENGTH` (const), `normalizeCharacterName` (function), `normalizeCharacterSeed` (function), `safeDecodeUriComponent` (function).

## Depends on

- No resolved internal imports.

## Used by

- [`src/lib/generator.ts`](./generator.md)
- [`src/lib/index.ts`](./index.md)
- [`src/logic/CharacterGenerator.ts`](../logic/CharacterGenerator.md)
- [`src/routes/buildCharacterDestination.ts`](../routes/buildCharacterDestination.md)
- [`src/store/characterStore.ts`](../store/characterStore.md)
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
