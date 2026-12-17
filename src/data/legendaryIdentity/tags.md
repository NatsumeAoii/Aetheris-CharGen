# `src/data/legendaryIdentity/tags.ts`

> Companion doc for [`tags.ts`](./tags.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Tag vocabulary for Legendary Identity entries, used by `combinationRules` to enforce/block thematic combinations.

Kind: **Static data (Legendary Identity)** · 130 lines · 3 KiB.

From the file itself: “Approved tag taxonomy for the Legendary Identity graph. Rules: - Tags are lowercase, colon-separated, and stable. - Prefixes establish meaning; dynamic prefixes (race:, role:, ...) are normalized at runtime with normalizeTagFragment, so only the *prefix* needs approval here. - Authored data may only use dynamic-prefix tags or tags listed in APPROVED_STATIC_TAGS.”

## Key contents

- Exports: `NARRATIVE_DYNAMIC_TAG_PREFIXES` (const), `APPROVED_STATIC_TAGS` (const), `normalizeTagFragment` (function), `isTagFormatValid` (function), `isApprovedTag` (function).
- First/main export declaration: `export const NARRATIVE_DYNAMIC_TAG_PREFIXES … = [` — copy this shape for new entries.

## Depends on

- No resolved internal imports.

## Used by

- [`src/data/legendaryIdentity/index.ts`](./index.md)
- [`src/logic/narrative/NarrativeGraphContext.ts`](../../logic/narrative/NarrativeGraphContext.md)
- [`src/logic/narrative/NarrativeGraphValidation.ts`](../../logic/narrative/NarrativeGraphValidation.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Keep every entry in exactly the exported shape/type of this file; engines and validation tests assume it.
- Append new entries; do not reorder existing ones — seeded generation picks by index, so reordering silently changes existing seeded characters.
- After adding content run `npx vitest run test/logic/LegendaryIdentityEngine.test.ts test/data/legendaryIdentity.validation.test.ts test/logic/LIContentSweep.test.ts`.

## Related

- Folder barrel [`src/data/legendaryIdentity/index.ts`](./index.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
