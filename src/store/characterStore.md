# `src/store/characterStore.ts`

> Companion doc for [`characterStore.ts`](./characterStore.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Core Zustand store (with devtools): holds the generated `Character`, active tab, current seed, loading/error state and the lifetime `generationCount` pity counter (plus a one-shot `freshGenerationCount`). Actions: `generate` (dynamic-imports `lib/generator`, 15s timeout, user-safe error), `requestFreshRoll`, inventory `moveInventoryItem`/`craftInventoryRecipe` delegating to `logic/inventory/*`, `setTab`, `updateBestiary`, `updateName`/`updateGender` (gender change regenerates the backstory under a derived seed), `reset`. Characters are NOT persisted whole — they are rebuilt from seed + name.

Kind: **Store / store-layer module** · 307 lines · 11 KiB.

From the file itself: “Character Store - Zustand State Management Wraps the existing generateCharacter function from lib/generator.ts to provide centralized state management with URL-based seeding. Character is regenerated fresh each session - no persistence.”

## Key contents

- Exports: `useCharacterStore` (const).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/logic/BackstoryEngine.ts`](../logic/BackstoryEngine.md)
- [`src/lib/randomUtils.ts`](../lib/randomUtils.md)
- [`src/logic/inventory/inventoryCrafting.ts`](../logic/inventory/inventoryCrafting.md)
- [`src/store/historyStore.ts`](./historyStore.md)
- [`src/store/preferencesStore.ts`](./preferencesStore.md)
- [`src/lib/characterInput.ts`](../lib/characterInput.md)
- [`src/logic/inventory/InventoryMoveEngine.ts`](../logic/inventory/InventoryMoveEngine.md)
- [`src/types/index.ts`](../types/index.md)
- [`src/components/Layout/TopTabs.tsx`](../components/Layout/TopTabs.md)
- [`src/lib/generator.ts`](../lib/generator.md)
- External packages: `zustand`, `zustand/middleware`.

## Used by

- [`src/components/CommandMenu.tsx`](../components/CommandMenu.md)
- [`src/store/index.ts`](./index.md)
- [`src/hooks/useCharacterPage.ts`](./useCharacterPage.md)
- [`test/components/CommandMenu.test.tsx`](../../test/components/CommandMenu.test.md)
- [`test/store/characterStore.test.ts`](../../test/store/characterStore.test.md)
- [`test/store/preferencesStore.test.ts`](../../test/store/preferencesStore.test.md)

## Tests

- Mirror test: [`test/store/characterStore.test.ts`](../../test/store/characterStore.test.md)

## Editing guidance

- Do not persist whole `Character` objects as the source of truth — characters are rebuilt from seed + name; only snapshots/preferences/history belong in `localStorage`.
- Keep selectors and analyser/planner functions pure; add new exports to `src/store/index.ts` when they are part of the public store-layer API.
- Update `test/store/` when changing persistence keys or actions.

## Related

- Folder barrel [`src/store/index.ts`](./index.md)
- Mirror test [`test/store/characterStore.test.ts`](../../test/store/characterStore.test.md)
- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
