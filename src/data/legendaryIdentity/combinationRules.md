# `src/data/legendaryIdentity/combinationRules.ts`

> Companion doc for [`combinationRules.ts`](./combinationRules.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Compatibility/conflict rules between Legendary Identity pools (which ancestry/identity/future pairings are allowed, weighted or forbidden); enforced by `LegendaryIdentityEngine` when assembling a record.

Kind: **Static data (Legendary Identity)** · 510 lines · 15 KiB.

From the file itself: “Authored cross-node combination rules. Evaluated by the resolver in lexical ID order, once per pass, after every follow-up wave. Each rule fires at most once per generation.”

## Key contents

- Exports: `NarrativeCombinationRule` (interface), `NARRATIVE_COMBINATION_RULES` (const).
- First/main export declaration: `export const NARRATIVE_COMBINATION_RULES … = [` — copy this shape for new entries.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/types/legendaryIdentity.ts`](../../types/legendaryIdentity.md)

## Used by

- [`src/data/legendaryIdentity/index.ts`](./index.md)
- [`src/logic/narrative/NarrativeGraphResolver.ts`](../../logic/narrative/NarrativeGraphResolver.md)
- [`src/logic/narrative/NarrativeGraphValidation.ts`](../../logic/narrative/NarrativeGraphValidation.md)
- [`test/data/legendaryIdentity.validation.test.ts`](../../../test/data/legendaryIdentity.validation.test.md)
- [`test/logic/NarrativeGraphResolver.test.ts`](../../../test/logic/NarrativeGraphResolver.test.md)
- [`test/logic/NarrativeGraphValidation.test.ts`](../../../test/logic/NarrativeGraphValidation.test.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Keep every entry in exactly the exported shape/type of this file; engines and validation tests assume it.
- Append new entries; do not reorder existing ones — seeded generation picks by index, so reordering silently changes existing seeded characters.
- After adding content run `npx vitest run test/logic/LegendaryIdentityEngine.test.ts test/data/legendaryIdentity.validation.test.ts test/logic/LIContentSweep.test.ts`.

## Related

- Folder barrel [`src/data/legendaryIdentity/index.ts`](./index.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
