# `src/lib/generatedEntryUtils.ts`

> Companion doc for [`generatedEntryUtils.ts`](./generatedEntryUtils.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Shared non-React utility (or, for `generator.ts`, the public generation entry point). Imported by engines, stores, routes and components alike — keep dependency direction pointing inward (lib does not import components).

Kind: **Library utility** · 90 lines · 3 KiB.

## Key contents

- Exports: `SearchValue` (type), `flattenSearch` (function), `matchesSearch` (function), `matchesGeneratedEntry` (function), `metadataText` (function), `metadataString` (function), `metadataValue` (function), `formatMetadataLabel` (function), `formatMetadataValue` (function), `uniqueGeneratedEntries` (function).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/types/index.ts`](../types/index.md)

## Used by

- [`src/components/panels/IdentityPanel.tsx`](../components/panels/IdentityPanel.md)
- [`src/components/Inventory/InventoryStablePanel.tsx`](../components/Inventory/InventoryStablePanel.md)
- [`src/components/panels/MechanicsPanel.tsx`](../components/panels/MechanicsPanel.md)
- [`src/components/panels/SkillsPanel.tsx`](../components/panels/SkillsPanel.md)
- [`src/components/panels/WorldPanel.tsx`](../components/panels/WorldPanel.md)
- [`test/lib/generatedEntryUtils.test.ts`](../../test/lib/generatedEntryUtils.test.md)

## Tests

- Mirror test: [`test/lib/generatedEntryUtils.test.ts`](../../test/lib/generatedEntryUtils.test.md)

## Editing guidance

- Prefer importing the specific util file directly in UI code so Vite does not pull the whole generator/data graph into the initial chunk (see README).
- Keep functions pure/deterministic unless the file's job is randomness (`randomUtils`) or ids; cover changes in `test/lib/` where present.

## Related

- Folder barrel [`src/lib/index.ts`](./index.md)
- Mirror test [`test/lib/generatedEntryUtils.test.ts`](../../test/lib/generatedEntryUtils.test.md)
- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
