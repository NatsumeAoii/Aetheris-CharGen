# `src/components/Layout/ConstellationBackdrop.tsx`

> Companion doc for [`ConstellationBackdrop.tsx`](./ConstellationBackdrop.tsx) - Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)

## What this file is

Decorative fixed backdrop rendered behind the app chrome. Draws an animated constellation on a canvas (drifting stars, connecting lines, twinkle) that reacts to cursor proximity.

Kind: **React component**.

## Key contents

- Exports: `ConstellationBackdrop` (function).
- Canvas animation loop (rAF): star drift/twinkle, nearby-star links, cursor-reactive links/glow/repel.

## Depends on

- [`src/styles/cathedral.css`](../../styles/cathedral.md) (canvas container style)
- Theme token `--rgb-gold` (read from computed styles for palette match)

## Used by

- [`src/components/Layout/AppChrome.tsx`](./AppChrome.md)

## Editing guidance

- Keep decorative only: `aria-hidden`, no pointer events, no gameplay/data logic.
- Preserve reduced-motion behavior (`prefers-reduced-motion` / `[data-motion='reduced']`).
