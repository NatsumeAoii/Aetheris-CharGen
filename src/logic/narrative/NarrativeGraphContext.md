# `src/logic/narrative/NarrativeGraphContext.ts`

> Companion doc for [`NarrativeGraphContext.ts`](./NarrativeGraphContext.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Builds the tag set that gates Legendary Identity narrative definitions: it flattens a (possibly partial) generated character into `prefix:value` tags the resolver matches requirements against. Defensive by design — missing sections yield fewer tags, never a throw.

Kind: **Engine (generation logic)** · 178 lines · 6 KiB.

From the file itself: “Builds the tag context used by the narrative graph resolver. Missing or partial character sections are normal and never throw. Tags are derived only from generated character data — never from UI state, routes, or preferences.”

## Key contents

- Exports: `NarrativeContext` (interface), `buildNarrativeContext` (function).


## How the logic works

- Core tags: race, role, region, guild, faction, rank (skipping `none`/`n_a`/`na`/empty after slug normalization via `normalizeTagFragment`), plus every special-power id (`power:`), skill name (`skill:`), and title name + rank (`title:`/`rank:`).
- Entry tags use id-or-name, then category and rarity, plus metadata keys `school`/`category`/`type`/`source` when present. Prefixed per section: `identity:bond/quirk/secret/psychology/flavour:`, `world:deity/language/custom/landmark/history:`, `magic:spell/hazard:`, `mechanics:feat/achievement/affliction/crime/martial_art:`.
- Bestiary contributes only the *chosen* companions — mount, pet, summon, and dreadBeast singular entries (`bestiary:dread_beast:`) — not the full companion lists.
- Inventory contributes item type, rarity, and tags (`inventory:type/rarity/tag:`) from equipment + backpack, plus generated enchantment entries (`inventory:enchantment:`).
- Context scalars default sensibly (level 1, age 0, empty strings) so partial fixture characters in tests build a valid context.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/data/legendaryIdentity/tags.ts`](../../data/legendaryIdentity/tags.md)
- [`src/types/index.ts`](../../types/index.md)

## Used by

- [`src/logic/LegendaryIdentityEngine.ts`](./LegendaryIdentityEngine.md)
- [`src/logic/narrative/NarrativeGraphResolver.ts`](./NarrativeGraphResolver.md)
- [`test/logic/NarrativeGraphContext.test.ts`](../../../test/logic/NarrativeGraphContext.test.md)
- [`test/logic/NarrativeGraphResolver.test.ts`](../../../test/logic/NarrativeGraphResolver.test.md)

## Tests

- Mirror test: [`test/logic/NarrativeGraphContext.test.ts`](../../../test/logic/NarrativeGraphContext.test.md)

## Editing guidance

- Determinism is a feature: draw all randomness from `lib/randomUtils` after `setSeed`, keep order of pool iteration stable, and never call `Math.random()`/`Date.now()` for content picks.
- Read tuning numbers from `src/config/*` and content from `src/data/*` — do not hard-code data tables or balance numbers in the engine.
- Add/update the mirror test in `test/logic/<SameName>.test.ts` and run `npx vitest run test/logic/<SameName>.test.ts`.

## Related

- Mirror test [`test/logic/NarrativeGraphContext.test.ts`](../../../test/logic/NarrativeGraphContext.test.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
