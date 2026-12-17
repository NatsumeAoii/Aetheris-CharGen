# `src/lib/clipboard.ts`

> Companion doc for [`clipboard.ts`](./clipboard.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Shared non-React utility (or, for `generator.ts`, the public generation entry point). Imported by engines, stores, routes and components alike — keep dependency direction pointing inward (lib does not import components).

Kind: **Library utility** · 54 lines · 2 KiB.

From the file itself: “Copy text to clipboard with a fallback for browsers without the Clipboard API. Shows toast notifications for success/failure.”

## Key contents

- See the source file.

## Depends on

- No resolved internal imports.
- External packages: `sonner`.

## Used by

- [`src/components/CommandMenu.tsx`](../components/CommandMenu.md)
- [`src/lib/index.ts`](./index.md)
- [`src/hooks/useCharacterPage.ts`](../hooks/useCharacterPage.md)
- [`test/lib/clipboard.test.ts`](../../test/lib/clipboard.test.md)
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

- Mirror test: [`test/lib/clipboard.test.ts`](../../test/lib/clipboard.test.md)

## Editing guidance

- Prefer importing the specific util file directly in UI code so Vite does not pull the whole generator/data graph into the initial chunk (see README).
- Keep functions pure/deterministic unless the file's job is randomness (`randomUtils`) or ids; cover changes in `test/lib/` where present.

## Related

- Folder barrel [`src/lib/index.ts`](./index.md)
- Mirror test [`test/lib/clipboard.test.ts`](../../test/lib/clipboard.test.md)
- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
