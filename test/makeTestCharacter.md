# `test/makeTestCharacter.ts`

> Companion doc for [`makeTestCharacter.ts`](./makeTestCharacter.ts) · Index of all per-file docs: [FILE_GUIDE.md](../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Shared test fixture: builds a real character through the public `generateCharacter` with the fixed seed `cathedral-brass-fixture` / name `Lyra Ashdown`, then applies caller overrides (keeping stats/inventory/backstory object identity unless overridden) so component/logic tests get a realistic, deterministic character.

Kind: **Test** · 18 lines · 0 KiB.

## Key contents

- Exports: `makeTestCharacter` (function).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/lib/generator.ts`](../src/lib/generator.md)
- [`src/types/index.ts`](../src/types/index.md)

## Used by

- [`test/components/CommandMenu.test.tsx`](./components/CommandMenu.test.md)
- [`test/components/IdentityPanel.test.ts`](./components/IdentityPanel.test.md)
- [`test/components/Inventory/InventoryCraftingPanel.test.ts`](./components/Inventory/InventoryCraftingPanel.test.md)
- [`test/components/Inventory/InventoryPanel.test.ts`](./components/Inventory/InventoryPanel.test.md)
- [`test/components/LegendaryIdentityPanel.test.tsx`](./components/LegendaryIdentityPanel.test.md)
- [`test/components/LorePanel.test.ts`](./components/LorePanel.test.md)
- [`test/components/OverviewPanel.test.ts`](./components/OverviewPanel.test.md)
- [`test/components/StatsPanel.test.ts`](./components/StatsPanel.test.md)
- [`test/components/WorldPanel.test.ts`](./components/WorldPanel.test.md)
- [`test/components/identityPanelPools.test.ts`](./components/identityPanelPools.test.md)
- [`test/components/worldPanelPools.test.ts`](./components/worldPanelPools.test.md)
- [`test/logic/BestiaryEngine.test.ts`](./logic/BestiaryEngine.test.md)
- [`test/logic/CharacterExpansionEngine.test.ts`](./logic/CharacterExpansionEngine.test.md)
- [`test/logic/InventoryMoveEngine.test.ts`](./logic/InventoryMoveEngine.test.md)
- [`test/logic/LegendaryIdentityEngine.test.ts`](./logic/LegendaryIdentityEngine.test.md)
- [`test/logic/MechanicsEngine.test.ts`](./logic/MechanicsEngine.test.md)
- …and 3 more (search imports of this path; see FILE_GUIDE.md).

## Tests

- This file IS a test. Source(s) it exercises are listed under Depends on above.

## Editing guidance

- Run just this file with `npx vitest run <path>`; run the whole suite with `npm test`.
- Keep tests deterministic: seed via `lib/randomUtils.setSeed` or shared fixtures (`test/makeTestCharacter.ts`) instead of relying on `Math.random`.
- Mirror-test rule: when you change the matching `src/` file, update this test in the same change.

## Related

- Master index [FILE_GUIDE.md](../FILE_GUIDE.md)
