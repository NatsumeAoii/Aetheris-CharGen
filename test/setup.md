# `test/setup.ts`

> Companion doc for [`setup.ts`](./setup.ts) · Index of all per-file docs: [FILE_GUIDE.md](../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Vitest setup: registers `@testing-library/jest-dom` matchers and, after every test, unmounts the DOM, clears `localStorage` and removes `data-theme` so theme/storage state cannot leak between tests.

Kind: **Test** · 10 lines · 0 KiB.

## Key contents

- See the source file.

## Depends on

- No resolved internal imports.
- External packages: `@testing-library/jest-dom/vitest`, `@testing-library/react`, `vitest`.

## Used by

- Nothing imports it — discovered and run by Vitest (`npm test` / `npx vitest run <path>`).

## Tests

- This file IS a test. Source(s) it exercises are listed under Depends on above.

## Editing guidance

- Run just this file with `npx vitest run <path>`; run the whole suite with `npm test`.
- Keep tests deterministic: seed via `lib/randomUtils.setSeed` or shared fixtures (`test/makeTestCharacter.ts`) instead of relying on `Math.random`.
- Mirror-test rule: when you change the matching `src/` file, update this test in the same change.

## Related

- Master index [FILE_GUIDE.md](../FILE_GUIDE.md)
