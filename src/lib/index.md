# `src/lib/index.ts`

> Companion doc for [`index.ts`](./index.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Shared non-React utility (or, for `generator.ts`, the public generation entry point). Imported by engines, stores, routes and components alike — keep dependency direction pointing inward (lib does not import components).

Kind: **Barrel file** · 9 lines · 1 KiB.

## Key contents

- Pure re-exports (see Depends on):
- re-exports `./generator`
- re-exports `./randomUtils`
- re-exports `./rankUtils`
- re-exports `./rarityUtils`
- re-exports `./exportImage`
- re-exports `./idUtils`
- re-exports `./clipboard`
- re-exports `./characterInput`

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/lib/generator.ts`](./generator.md)
- [`src/lib/randomUtils.ts`](./randomUtils.md)
- [`src/lib/rankUtils.ts`](./rankUtils.md)
- [`src/lib/rarityUtils.ts`](./rarityUtils.md)
- [`src/lib/exportImage.ts`](./exportImage.md)
- [`src/lib/idUtils.ts`](./idUtils.md)
- [`src/lib/clipboard.ts`](./clipboard.md)
- [`src/lib/characterInput.ts`](./characterInput.md)

## Used by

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

- Only add/remove re-export lines here; no logic, no side effects.
- Barrels pull the whole folder into an import graph — for very large data files, direct file imports keep bundle splitting predictable (see `vite.config.ts` manualChunks).

## Related

- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
