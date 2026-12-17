# `src/logic/expansion/ExpansionErrorHandler.ts`

> Companion doc for [`ExpansionErrorHandler.ts`](./ExpansionErrorHandler.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Failure isolation for expansion sections: one broken pool must not destroy a whole character. `safeGenerateSection` runs a generator, and on any throw returns the section's fallback while reporting the failure in development only.

Kind: **Engine (generation logic)** · 46 lines · 1 KiB.

From the file itself: “Structured error thrown when a character expansion section fails.”

## Key contents

- Exports: `ExpansionSectionError` (class), `reportExpansionError` (function), `safeGenerateSection` (function).


## How the logic works

- `ExpansionSectionError` carries the section name and the original cause (via the standard `Error` cause chain).
- Reporting is gated to `import.meta.env.DEV && MODE !== 'test'`, so production and tests stay silent; the fallback is returned either way.
- Used at two levels: `CharacterExpansionEngine` wraps each top-level section (identity/world/magic/mechanics/bestiary/inventoryContext/legendaryIdentity), and `InventoryExpansionEngine` wraps each of its six sub-pools individually.
- Fallbacks are empty-but-valid shapes (empty arrays, null singles) defined next to each consumer, so a failed section renders as an empty panel section rather than a crash.

## Depends on

- No resolved internal imports.

## Used by

- [`src/logic/expansion/CharacterExpansionEngine.ts`](./CharacterExpansionEngine.md)
- [`src/logic/inventory/InventoryExpansionEngine.ts`](./inventory/InventoryExpansionEngine.md)
- [`test/logic/ExpansionErrorHandler.test.ts`](../../../test/logic/ExpansionErrorHandler.test.md)

## Tests

- Mirror test: [`test/logic/ExpansionErrorHandler.test.ts`](../../../test/logic/ExpansionErrorHandler.test.md)

## Editing guidance

- Determinism is a feature: draw all randomness from `lib/randomUtils` after `setSeed`, keep order of pool iteration stable, and never call `Math.random()`/`Date.now()` for content picks.
- Read tuning numbers from `src/config/*` and content from `src/data/*` — do not hard-code data tables or balance numbers in the engine.
- Add/update the mirror test in `test/logic/<SameName>.test.ts` and run `npx vitest run test/logic/<SameName>.test.ts`.

## Related

- Mirror test [`test/logic/ExpansionErrorHandler.test.ts`](../../../test/logic/ExpansionErrorHandler.test.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
