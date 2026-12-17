# `src/lib/idUtils.ts`

> Companion doc for [`idUtils.ts`](./idUtils.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Shared non-React utility (or, for `generator.ts`, the public generation entry point). Imported by engines, stores, routes and components alike — keep dependency direction pointing inward (lib does not import components).

Kind: **Library utility** · 35 lines · 2 KiB.

From the file itself: “Generates a unique ID string. Uses a 3-tier fallback strategy: 1. crypto.randomUUID (modern browsers) 2. crypto.getRandomValues UUIDv4 polyfill (older browsers) 3. Seeded PRNG timestamp fallback (SSR / test environments) Tier 3 uses the seeded getRandom() so IDs remain deterministic when a seed is active — matching the behavior callers expect.”

## Key contents

- Exports: `makeId` (const).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/lib/randomUtils.ts`](./randomUtils.md)

## Used by

- [`src/lib/index.ts`](./index.md)
- [`src/logic/CharacterGenerator.ts`](../logic/CharacterGenerator.md)
- [`src/logic/inventory/InventoryEngine.ts`](../logic/inventory/InventoryEngine.md)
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
