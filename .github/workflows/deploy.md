# `.github/workflows/deploy.yml`

> Companion doc for [`deploy.yml`](./deploy.yml) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

GitHub Pages workflow: on push to `main` or manual dispatch — Node 22, `npm ci`, `npm run lint`, `npm run build`, upload `dist/`; a second job deploys it to Pages with least-privilege permissions and one-at-a-time concurrency.

Kind: **Project file** · 63 lines · 1 KiB.

## Key contents

- Workflow: `Deploy to GitHub Pages`; jobs: `push`, `workflow_dispatch`, `build`, `deploy`.
- Steps: Checkout; Setup Node; Install dependencies; Lint; Build; Configure Pages; Upload artifact; Deploy to GitHub Pages.

## Depends on

- No resolved internal imports.

## Used by

- No static importers found by import-graph extraction (entry point, test fixture, or reached only via a barrel/dynamic path — check FILE_GUIDE.md).

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Follow the conventions of neighbouring files in the same folder.

## Related

- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
