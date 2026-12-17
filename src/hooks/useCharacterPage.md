# `src/hooks/useCharacterPage.ts`

> Companion doc for [`useCharacterPage.ts`](./useCharacterPage.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Page-level hook wiring the character route to the store (moved out of `src/hooks/`): reads route seed/name, triggers generation/replay and exposes character + tab + loading state to `character.$id.tsx`.

Kind: **Store / store-layer module** · 92 lines · 3 KiB.

From the file itself: “Encapsulates all side-effect logic for the character page: generation trigger, export, share, inventory moves, and navigation. The stale-request pattern in characterStore.generate() ensures that rapid re-mounts (e.g. React strict mode) don't produce race conditions.”

## Key contents

- Exports: `useCharacterPage` (function).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/lib/clipboard.ts`](../lib/clipboard.md)
- [`src/lib/exportImage.ts`](../lib/exportImage.md)
- [`src/logic/inventory/InventoryMoveEngine.ts`](../logic/inventory/InventoryMoveEngine.md)
- [`src/logic/inventory/inventoryCrafting.ts`](../logic/inventory/inventoryCrafting.md)
- [`src/logic/inventory/inventoryMoveFeedback.ts`](../logic/inventory/inventoryMoveFeedback.md)
- [`src/store/characterStore.ts`](../store/characterStore.md)
- External packages: `@tanstack/react-router`, `react`, `sonner`.

## Used by

- [`src/routes/character.$id.tsx`](../routes/character.$id.md)
- [`src/store/index.ts`](../store/index.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Do not persist whole `Character` objects as the source of truth — characters are rebuilt from seed + name; only snapshots/preferences/history belong in `localStorage`.
- Keep selectors and analyser/planner functions pure; add new exports to `src/store/index.ts` when they are part of the public store-layer API.
- Update `test/store/` when changing persistence keys or actions.

## Related

- Folder barrel [`src/store/index.ts`](../store/index.md)
- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
