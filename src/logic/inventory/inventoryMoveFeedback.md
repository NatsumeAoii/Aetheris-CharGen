# `src/logic/inventory/inventoryMoveFeedback.ts`

> Companion doc for [`inventoryMoveFeedback.ts`](./inventoryMoveFeedback.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Maps move-rejection reasons to player-facing title/description pairs for toasts. Pure presentation logic over InventoryMoveEngine's typed results; no state.

Kind: **Engine (inventory logic)** · 74 lines · 3 KiB.

## Key contents

- Exports: `InventoryMoveFeedbackReason` (type), `getInventoryMoveFeedbackMessage` (function).


## How the logic works

- Static messages per reason (`missing-item`, `incompatible-slot`, `weight-capacity`, `same-location`, plus the store-level `missing-character` which the engine itself never emits).
- `satchel-full` is contextual: with `satchel-capacity` details it names the storage items being removed (1, 2, or Oxford-list formatting) and reports projected capacity vs required slots; without details it falls back to the generic message.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/logic/inventory/InventoryMoveEngine.ts`](./InventoryMoveEngine.md)

## Used by

- [`src/logic/inventory/index.ts`](./index.md)
- [`src/hooks/useCharacterPage.ts`](../../hooks/useCharacterPage.md)
- [`test/logic/inventoryMoveFeedback.test.ts`](../../../test/logic/inventoryMoveFeedback.test.md)

## Tests

- Mirror test: [`test/logic/inventoryMoveFeedback.test.ts`](../../../test/logic/inventoryMoveFeedback.test.md)

## Editing guidance

- All randomness through `lib/randomUtils` (seeded) — never `Math.random()` — so seeded loadouts reproduce.
- Re-export public functions from `src/logic/inventory/index.ts`; UI must go through these functions / the character store, not mutate `Character.inventory` directly.
- Cover changes in `test/logic/Inventory*.test.ts` / `inventory*` tests and run `npm test`.

## Related

- Folder barrel [`src/logic/inventory/index.ts`](./index.md)
- Mirror test [`test/logic/inventoryMoveFeedback.test.ts`](../../../test/logic/inventoryMoveFeedback.test.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
