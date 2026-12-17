# `src/routes/buildCharacterDestination.ts`

> Companion doc for [`buildCharacterDestination.ts`](./buildCharacterDestination.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Non-route helper (excluded from routing by `routeFileIgnorePattern` in `vite.config.ts`): normalises name/seed via `lib/characterInput`, mints a fallback seed (random chars + base-36 timestamp suffix) when none is given, and returns a typed TanStack navigation destination `{ to:'/character/$id', params, search }`. Its random/clock sources are injectable for tests.

Kind: **Route / route helper** · 49 lines · 2 KiB.

## Key contents

- Exports: `CharacterFormData` (interface), `createFallbackSeed` (function), `buildCharacterDestination` (function), `normalizeCharacterName`, `normalizeCharacterSeed`.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/lib/characterInput.ts`](../lib/characterInput.md)

## Used by

- [`src/routes/character.$id.tsx`](./character.$id.md)
- [`src/routes/index.tsx`](./index.md)
- [`test/routes/buildCharacterDestination.test.ts`](../../test/routes/buildCharacterDestination.test.md)

## Tests

- Mirror test: [`test/routes/buildCharacterDestination.test.ts`](../../test/routes/buildCharacterDestination.test.md)

## Editing guidance

- Never edit `src/routeTree.gen.ts` by hand — rename/add route files here and let the plugin regenerate it (restart dev server if stale).
- Files in this folder that must NOT become routes rely on the `-` prefix or the `routeFileIgnorePattern` in `vite.config.ts` (`buildCharacterDestination`, `.test`).
- Keep URL-visible output deterministic: same seed + name must rebuild the same character (`replay` mode in `lib/generator.ts`).

## Related

- Mirror test [`test/routes/buildCharacterDestination.test.ts`](../../test/routes/buildCharacterDestination.test.md)
- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
