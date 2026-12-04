# NYB: New Year's Bingo Maker, Implementation Plan

## Decisions
- **Stack:** Next.js (App Router) + TypeScript + Tailwind, deployed on Vercel.
- **Editing:** typed text per square, sticker/doodle icons, editable title and "main themes" list (as on the 2026 card).
- **Persistence:** local only. Autosave to localStorage, export as PNG. No backend or accounts.
- **Theming:** presets plus full custom overrides (palette, font, decorations).

## User stories -> features
| Story | Feature |
|---|---|
| 1. 5x5 card of resolutions | `<BingoGrid>` with 25 squares; optional free-space toggle (default off, since 2026 card had none) |
| 2. Download PNG | Export button -> high-res PNG (2x/3x pixel ratio) |
| 3. Pick font, aesthetic, colours | Theme panel: preset picker, font picker, colour pickers, decoration set |
| 4. Type into each square | Click square -> inline editable text, auto-shrinks to fit |

## Routes (mirrors the reference site's simple funnel)
- `/`: landing: cute hero, tagline, "Make my 2027 bingo" CTA (optionally "start in a preset" buttons, like the reference's colour/mono entry points via `?theme=`).
- `/build`: the editor (the whole app).
- No `/gallery` in MVP.

## Editor layout
- **Left/center:** live card preview (title, 5x5 grid, themes section, stickers).
- **Right (bottom sheet on mobile):** tabs: *Design* (preset, font, colours), *Stickers*, *Details* (title, themes list).
- **Top bar:** Download PNG, Shuffle/Reset, Undo.

## Data model (single JSON blob in localStorage, versioned)
```ts
type Card = {
  v: 1;
  title: string;                 // "Moki's 2027 BINGO"
  cells: { text: string; color?: string }[];   // length 25
  themesHeading: string;         // "Main Themes 2027"
  themes: string[];              // up to ~5 lines
  design: { presetId: string; fontId: string; palette: Palette; decor: string };
  stickers: { id: string; assetId: string; x: number; y: number; scale: number; rot: number }[]; // % coords
};
```

## Design system
- **Presets (starting set, 5):** Sage Garden (your 2026 palette), Confetti Pop, Midnight Sparkle, Champagne Gold, Blush Party.
- **Fonts (Google via `next/font`):** a handwritten display font for titles and a cute readable one for cells, e.g. Caveat, Patrick Hand, Gloria Hallelujah, Fredoka, Playfair Display. 5-6 options.
- **Palette:** background, grid lines, title, and a cycling set of 3-4 text accent colours (as in your card, where each square's ink varies). Cell ink can cycle automatically or be set per cell.
- **Sticker packs (exactly two):**
  - **Doodle:** hand-drawn line-art style (like dddoodle): stars, sparkles, confetti, streamers, hearts, party hats, champagne glasses, fireworks, leaves. Drawn as our own SVGs, recolourable per theme.
  - **Watercolour:** soft painted-wash versions of the same motifs. Authored as our own SVGs (gradients/blur filters) or as transparent PNGs; need to confirm export fidelity of SVG filters in `html-to-image`.
  - Same motif list in both packs (~20 each); user picks a pack, then places stickers. Any third-party art must be CC0 and listed in `CREDITS.md`.
- **Celebratory touches:** corner decorations per preset and a small confetti burst on download.
- **Style:** soft, rounded, playful, with a hand-drawn grid line (slightly wobbly SVG strokes) to echo the handmade feel.

## Rendering and export (the riskiest part)
- Render the card as a fixed-size DOM node (e.g. 1080x1440) scaled to fit with CSS transform.
- Export with `html-to-image` (`toPng`, pixelRatio 2-3). Known pitfalls to handle:
  - wait for `document.fonts.ready` before export;
  - inline SVG stickers (avoid cross-origin images);
  - verify Safari/iOS (often needs a warm-up render or double call).
- Fallback if DOM capture is flaky: draw the card directly to `<canvas>`.
- Filename: `{title}-bingo.png`.

## Milestones
1. **Scaffold:** Next.js + Tailwind + fonts, landing page, deploy to Vercel.
2. **Core editor:** 5x5 grid, editable cells, title, localStorage autosave.
3. **PNG export:** working, fonts verified, mobile tested.
4. **Theming:** preset system + font picker + colour pickers + per-cell ink.
5. **Stickers + themes section:** drag/scale/delete stickers; themes list.
6. **Polish:** animations, confetti on download, responsive/mobile layout, a11y (labels, keyboard, contrast), OG image/meta, empty-state sample card.
7. **Stretch:** shareable URL, mark-off squares and bingo-line celebration, "inspiration" prompts for resolutions, free-draw.

## Testing
- Unit: card state/reducer, localStorage migration.
- Playwright smoke: type in a cell, change theme, download a PNG and check dimensions.
- Manual: Safari/iOS export, long text overflow, all presets and fonts.

## Resolved
- **Name:** New Years Bingo 🎉
- **Free centre square:** included as a toggle.
- **Stickers:** two packs only (Doodle, Watercolour), see Design system.
