# `test/logic/CharacterGenerator.test.ts`

> Companion doc for [`CharacterGenerator.test.ts`](./CharacterGenerator.test.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Test — see Key contents.

Kind: **Test** · 82 lines · 3 KiB.

## Key contents

- Covers 6 `describe`/`it` block(s), e.g.:
- “CharacterGenerator”
- “preserves the character ID across equivalent seeded generations”
- “adds generated magic spells to the character skill list”
- “materializes generated inventory goods into the satchel”
- “keeps generated satchel contents within available inventory slots”
- “prioritizes generated inventory goods over generic filler when satchel slots are limited”

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/lib/index.ts`](../../src/lib/index.md)
- [`src/logic/CharacterGenerator.ts`](../../src/logic/CharacterGenerator.md)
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
