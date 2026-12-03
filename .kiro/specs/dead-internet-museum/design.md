# Design: Dead Internet Museum

## Overview

A static single-page app built with Vite. One Three.js scene renders the museum. Exhibits are standalone HTML pages under `public/exhibits/`, so each resurrected platform can be written in its own era's style without touching the 3D code.

```
index.html ─► src/main.ts ─┬─► src/gallery.ts      (scene construction)
                           ├─► src/controls.ts     (intro, movement, minimap, plaques)
                           ├─► src/frame.ts        (painting meshes, lazy images)
                           └─► exhibit manifests   ─► public/exhibits/<id>/entry.html
```

## Components

### `src/main.ts`: app shell
- Creates the `WebGLRenderer` (sRGB, ACES tone mapping, soft shadows), scene and camera.
- Fetches `public/metadata.json` and calls `ensureAllExhibitsMapped()`.
- Owns three manifest tables:
  - `techExhibitMap`: keyed by tech type (`crt-monitor`, `modem`, `old-computer`, `router`, `floppy-disk`).
  - `exhibitMap`: hand-written manifests keyed by legacy painting key (`'01.jpg'` … `'18.jpeg'`).
  - `customExhibitFolders`: legacy painting key → exhibit folder, for all 100 paintings.
- Raycasts clicks and hovers against nearby frames, then tech objects, then ghosts. The first hit wins and the handler returns.
- Shows the Explore prompt. Explore opens `entry` in a new tab.
- Blends `DAY` and `NIGHT` palettes in the render loop.

### Painting → exhibit resolution
```
file "010_dial_up_internet.jpg"
  └─ legacyArtworkKey(): leading number 10 → try "10.jpg", "10.jpeg"  → "10.jpeg"
       └─ customExhibitFolders["10.jpeg"] = "dial-up-modem"
            ├─ exhibitMap["10.jpeg"].id === "dial-up-modem" ? use hand-written manifest
            │                                              : generate generic manifest
            └─ entry = BASE_URL + "exhibits/dial-up-modem/entry.html"
no folder ─► entry = BASE_URL + "exhibits/auto-exhibit.html?tech=…&years=…"
```
A hand-written manifest is used only when its `id` matches the folder. The integrity check (below) enforces this so a mis-keyed manifest fails the build instead of silently falling back to generic text.

### `src/gallery.ts`: scene construction
- Room rectangles `R_ATRIUM`, `R_NORTH`, `R_EAST`, `R_WEST`, with divider walls and doorway gaps.
- Wall segments are split around doorways. Paintings are packed along each segment with a minimum gap and corner margin.
- Repeated geometry (trim, coffer beams) uses `InstancedMesh` via `flushBoxInstances`.
- `createTechObject(type)` builds each tech object procedurally on a pedestal and registers it in `techObjects` and `proximityPoints`.
- `addHalloweenDecor()` returns `ghosts` and `tickables` (objects with `tick(t, dt)` for flicker, drips, haze).
- Returns `{ suggestedSpawn, bounds, colliders, proximityPoints, rooms, lightingRefs, frames, techObjects, ghosts, tickables }`.

### `src/controls.ts`: visitor
- Intro overlay hosting `public/backgrounds/haunted-house-3d.html` in an iframe, with prelude and museum music.
- Pointer-lock look and damped velocity-based WASD movement (max 4.5 m/s); collision tests the visitor position against wall boxes expanded by a 0.35 m radius.
- Touch joysticks when `'ontouchstart' in window` or `navigator.maxTouchPoints > 0`.
- Minimap canvas drawn from room rectangles and `proximityPoints` (`kind: 'artwork' | 'tech'`).
- Plaque shown for the nearest proximity point within 3 m.

### Exhibit pages
- One `entry.html` per platform: inline CSS/JS, no build step, no external scripts.
- Built to the rules in `.kiro/steering/development-guidelines.md`.

## Data model

```ts
interface ExhibitManifest {
  id: string;                 // equals the exhibit folder name
  title: string;
  wing: 'websites' | 'messengers' | 'operating-systems' | 'communities' | …;
  yearsActive: [number, number];
  era: string;
  summary: string;            // what it was
  whyItDied: string;          // specific cause
  whatReplacedIt: string;
  mode: 'reconstructed' | 'hybrid' | …;
  entry: string;              // URL of entry.html
}
```

## Exhibit integrity check: `scripts/validate-exhibits.mjs`

Node script with no dependencies, so it runs in CI and in Kiro hooks.

1. Read `src/main.ts` as text and extract:
   - `customExhibitFolders` pairs (`'NN.ext': 'folder'`);
   - every object literal with an `id:` and `yearsActive:` (manifests), plus the summary, `whyItDied` and `whatReplacedIt` strings;
   - the key of each `exhibitMap` entry.
2. Read `public/metadata.json`; for each file apply the same legacy-key rule as `legacyArtworkKey()` and require a folder.
3. Require `public/exhibits/<folder>/entry.html` for every referenced folder.
4. For each `exhibitMap` key also present in `customExhibitFolders`, require `id === folder`.
5. Require `yearsActive[0] ≤ yearsActive[1] ≤ 2026` and no "Coming soon" text.
6. Warn about folders in `public/exhibits/` that nothing references.
7. Print a summary; `process.exit(1)` on any error.

Parsing `main.ts` as text keeps the manifests in one place for the app, at the cost of relying on the existing literal formatting. The check fails loudly if it finds no mappings, so a format change cannot pass silently.

## Build pipeline

```
npm run build
  = npm run typecheck          (tsc --noEmit)
  && npm run validate:exhibits (node scripts/validate-exhibits.mjs)
  && vite build
```
`.github/workflows/deploy.yml` runs `npm run build`, so CI enforces both checks.

## Kiro automation

| Artefact | Trigger | Action |
|----------|---------|--------|
| `.kiro/hooks/typecheck-on-save.json` | Save `src/**/*.ts` | Command: `npm run typecheck` |
| `.kiro/hooks/manifest-check-on-save.json` | Save `src/main.ts` or `public/metadata.json` | Agent: check Requirement 6 (id matches folder, valid years, no placeholders, page exists) |
| `.kiro/hooks/exhibit-review-on-save.json` | Save `public/exhibits/**/*.html` | Agent: review the page against the exhibit steering rules |
| `.kiro/agents/exhibit-curator.md` | On demand | Researches a platform, builds its `entry.html` and manifest following the steering rules, then runs `npm run typecheck` |

## Error handling
- Metadata fetch failure → empty painting list; the museum still loads with tech objects.
- Painting image failure → placeholder texture stays, with a console warning.
- Missing exhibit folder → caught at build time by the integrity check.
- Audio autoplay blocked → `play()` rejections are swallowed and playback resumes on the next pointer or key event.
