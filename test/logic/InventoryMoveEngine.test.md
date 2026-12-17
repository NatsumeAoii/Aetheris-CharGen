# `test/logic/InventoryMoveEngine.test.ts`

> Companion doc for [`InventoryMoveEngine.test.ts`](./InventoryMoveEngine.test.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Test — see Key contents.

Kind: **Test** · 233 lines · 8 KiB.

## Key contents

- Covers 8 `describe`/`it` block(s), e.g.:
- “InventoryMoveEngine”
- “equips one satchel item into a compatible empty slot”
- “returns an equipped item to the satchel when capacity allows it”
- “swaps an occupied equipment slot back into the satchel”
- “rejects incompatible slot drops without changing inventory”
- “includes satchel-capacity details when removing a storage item would overfill the backpack”
- “rejects equipment swaps that only fit before a displaced storage item loses its bonus slots”
- “uses equipped containers to calculate satchel capacity”

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`test/makeTestCharacter.ts`](../makeTestCharacter.md)
- [`src/types/index.ts`](../../src/types/index.md)
- [`src/logic/inventory/InventoryMoveEngine.ts`](../../src/logic/inventory/InventoryMoveEngine.md)
- External packages: `vitest`.

## Used by

- Nothing imports it — discovered and run by Vitest (`npm test` / `npx vitest run <path>`).

## Tests

- This file IS a test. Source(s) it exercises are listed under Depends on above.

## Editing guidance

- Run just this file with `npx vitest run <path>`; run the whole suite with `npm test`.
- Keep tests deterministic: seed via `lib/randomUtils.setSeed` or shared fixtures (`test/makeTestCharacter.ts`) instead of relying on `Math.random`.
- Mirror-test rule: when you change the matching `src/` file, update this test in the same change.

## Related

- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
