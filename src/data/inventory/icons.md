# `src/data/inventory/icons.ts`

> Companion doc for [`icons.ts`](./icons.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Icon-name catalogue mapping logical icon names to react-icons (`Gi*` etc.) identifiers; engines store icon names on items and the UI resolves them through here. Kept separate so data files never import React.

Kind: **Static data module** · 1,561 lines · 36 KiB.

From the file itself: “Centralized icon registry and semantic resolver. Data can still provide exact React Icon names. Generated variants, skills, and titles can use `resolveIconName` to pick a closer icon from text without forcing every data entry to carry an explicit icon field.”

## Key contents

- Exports: `ICON_REGISTRY` (const), `IconName` (type), `FALLBACK_ICON_NAME` (const), `FALLBACK_ICON` (const), `IconResolveInput` (interface), `getSemanticIconRuleNames` (function), `getDataIconFallbackGroups` (function), `getDataIconFallbackIds` (function), `resolveIconName` (function), `getIcon` (const).
- First/main export declaration: `export const ICON_REGISTRY … = {` — copy this shape for new entries.

## Depends on

- No resolved internal imports.
- External packages: `react-icons/fa`, `react-icons/gi`, `react-icons/lu`, `react-icons/tb`.

## Used by

- [`src/components/Inventory/InventorySlot.tsx`](../../components/Inventory/InventorySlot.md)
- [`src/components/panels/SkillsPanel.tsx`](../../components/panels/SkillsPanel.md)
- [`src/components/panels/TitlesPanel.tsx`](../../components/panels/TitlesPanel.md)
- [`src/data/inventory/slots.ts`](./slots.md)
- [`src/logic/expansion/ExpansionUtils.ts`](../../logic/expansion/ExpansionUtils.md)
- [`src/logic/LoreEngine.ts`](../../logic/LoreEngine.md)
- [`src/logic/inventory/InventoryEngine.ts`](../../logic/inventory/InventoryEngine.md)
- [`src/logic/inventory/inventoryContextItems.ts`](../../logic/inventory/inventoryContextItems.md)
- [`test/data/inventory/icons.test.ts`](../../../test/data/inventory/icons.test.md)
- [`test/logic/CharacterExpansionEngine.test.ts`](../../../test/logic/CharacterExpansionEngine.test.md)
- [`test/logic/ExpansionUtils.icons.test.ts`](../../../test/logic/ExpansionUtils.icons.test.md)
- [`test/logic/LoreEngine.icons.test.ts`](../../../test/logic/LoreEngine.icons.test.md)

## Tests

- Mirror test: [`test/data/inventory/icons.test.ts`](../../../test/data/inventory/icons.test.md)

## Editing guidance

- Keep the existing entry shape and exported names exactly; `vite.config.ts` manual-chunk rules key off these paths (large domains get their own `data-*` chunks).
- Append rather than reorder entries: `getRandomElement` picks by index under a seed, so reordering changes previously generated seeded characters.
- Validate with the data tests under `test/data/` (where present) plus `npm test`; keep ids/names unique (see the icons/recipes/container tests for the pattern).

## Related

- Folder barrel [`src/data/inventory/index.ts`](./index.md)
- Mirror test [`test/data/inventory/icons.test.ts`](../../../test/data/inventory/icons.test.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
