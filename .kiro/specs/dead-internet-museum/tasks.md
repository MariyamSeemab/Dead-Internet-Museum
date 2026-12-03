# Implementation Plan: Dead Internet Museum

## Overview

This plan tracks the Dead Internet Museum build against the Kiroween 2026 **Resurrection** spec. Tasks are grouped by requirement area, linked to acceptance criteria, and marked with current implementation status.

**Status legend**

- `[x]` Complete / implemented in the current codebase
- `[ ]` Not complete / still needs work
- `_Requirements: X.Y_` traces to `requirements.md`

**Current build snapshot (codebase-observed)**

- Core 3D museum, intro, movement, minimap, plaques, haunted decor, and day/night blending are implemented.
- 100 paintings are loaded from `public/metadata.json`; 5 procedural tech objects are interactive.
- Exhibit pages exist under `public/exhibits/` and are opened through the Explore prompt.
- TypeScript typecheck script exists (`npm run typecheck`), but build pipeline validation/chaining is incomplete.
- Legacy statue exhibit folders still exist in `public/exhibits/`; statue runtime code has been removed.
- `scripts/validate-exhibits.mjs` and `npm run validate:exhibits` are not present yet.

---

## 1. Haunted Entrance

- [x] **1.1 Intro overlay and haunted-house prelude**
  - **Goal:** Present a haunted entry experience before the visitor enters the museum.
  - **Implementation details:**
    - `src/controls.ts` `injectOnboarding(...)` creates a full-screen intro overlay.
    - Loads `public/backgrounds/haunted-house-3d.html` in an iframe background.
    - Starts prelude audio (`placidplace-sinister-sound-effects-375770.mp3`) on overlay interaction as needed for autoplay restrictions.
    - "Enter If You Dare" button stops prelude, starts museum music, requests pointer lock, fades overlay, and calls `onEnter()`.
  - **Files:** `src/controls.ts`, `public/backgrounds/haunted-house-3d.html`, `public/audio/*`
  - **Verification:** Load app, confirm intro appears with audio/visuals; click Enter transitions into museum.
  - _Requirements: 1.1, 1.2_

- [x] **1.2 Skip intro query parameter**
  - **Goal:** Allow fast entry for development/judging.
  - **Implementation details:**
    - `injectOnboarding` checks `new URLSearchParams(window.location.search).get('skipIntro') === '1'`.
    - When true, skips overlay and wires first pointer/key interaction to start museum music.
  - **Files:** `src/controls.ts`
  - **Verification:** Open `/?skipIntro=1` (with base path in dev/prod) and confirm museum loads without intro overlay.
  - _Requirements: 1.3_

- [x] **1.3 Museum audio handoff and autoplay safety**
  - **Goal:** Ensure music transitions cleanly and respects browser autoplay rules.
  - **Implementation details:**
    - Prelude and museum tracks managed via `playAudio`/`stopAudio` helpers on `window` to avoid duplicate audio instances.
    - Playback failures from autoplay restrictions are caught (`.catch(() => {})`).
  - **Files:** `src/controls.ts`
  - **Verification:** Enter flow and skipIntro flow both start museum music after user gesture; no uncaught promise errors.
  - _Requirements: 1.1, 1.2_

---

## 2. Walkable Museum

- [x] **2.1 Four-room museum layout**
  - **Goal:** Build a connected haunted gallery with Atrium, North, East, and West wings.
  - **Implementation details:**
    - `src/gallery.ts` defines `R_ATRIUM`, `R_NORTH`, `R_EAST`, `R_WEST`.
    - Walls are created with `addWallX/addWallZ`, including doorway gaps (`DOOR_W`) and divider walls.
    - Ceilings, floor, coffers, trim, rails, and sconces are added per room/segment.
  - **Files:** `src/gallery.ts`
  - **Verification:** Walk through all four rooms; doorways connect Atrium to wings.
  - _Requirements: 2.1_

- [x] **2.2 First-person movement and look (desktop)**
  - **Goal:** Enable immersive gallery navigation.
  - **Implementation details:**
    - Pointer lock requested on canvas click; `pointerlockchange` tracks lock state.
    - Mouse movement updates yaw/pitch with clamped pitch.
    - WASD/arrow keys set movement input; velocity is smoothed with acceleration/damping and max speed.
  - **Files:** `src/controls.ts`
  - **Verification:** Click canvas, move mouse to look, use WASD/arrows to move; Esc releases lock.
  - _Requirements: 2.2_

- [x] **2.3 Collision and bounds clamping**
  - **Goal:** Prevent walking through walls or leaving the museum.
  - **Implementation details:**
    - `collides(x, z)` checks player radius against `RectXZ` wall colliders.
    - Movement is applied per-axis; colliding axis velocity is zeroed.
    - `clampBounds` enforces min/max X/Y/Z bounds from gallery.
  - **Files:** `src/controls.ts`, `src/gallery.ts`, `src/types.d.ts`
  - **Verification:** Attempt to walk into walls/outside edges; player is blocked/clamped.
  - _Requirements: 2.3_

- [x] **2.4 Mobile/touch controls**
  - **Goal:** Make museum navigable on touch devices.
  - **Implementation details:**
    - `setupTouchControls()` creates left/right touch joysticks when touch capability is detected.
    - Left joystick controls movement; right joystick controls look with `TOUCH_LOOK_SENS`.
    - Minimap position adjusted on touch devices to avoid overlap.
  - **Files:** `src/controls.ts`
  - **Verification:** On touch device/emulation, joysticks appear and control movement/look.
  - _Requirements: 2.4_

- [x] **2.5 Minimap**
  - **Goal:** Provide spatial orientation and exhibit awareness.
  - **Implementation details:**
    - `setupMinimap(...)` renders room rectangles, proximity points, player dot, and facing wedge on a canvas overlay.
    - Proximity point kind styling: `tech` = larger gold marker, `artwork` = smaller blue marker.
  - **Files:** `src/controls.ts`, `src/gallery.ts`
  - **Verification:** Minimap updates as player moves/rotates; exhibits/rooms visible.
  - _Requirements: 2.5_

- [x] **2.6 Proximity plaques**
  - **Goal:** Identify nearby exhibits while exploring.
  - **Implementation details:**
    - `setupPlaque()` shows/hides animated plaque element.
    - `controls.update()` finds nearest `ProximityPoint` within `PLAQUE_DIST` (3.0m) and displays label/sublabel.
    - Gallery populates proximity points for paintings and tech objects.
  - **Files:** `src/controls.ts`, `src/gallery.ts`
  - **Verification:** Walk within 3m of painting/tech object; plaque appears with correct name/era.
  - _Requirements: 2.6_

---

## 3. Haunted Atmosphere

- [x] **3.1 Day/Night (Haunt/Dusk) palettes and toggle**
  - **Goal:** Let visitors control museum mood.
  - **Implementation details:**
    - `src/main.ts` defines `DAY` and `NIGHT` palettes (bg, fog density, ambient/hemi/sun/nightFill/tech intensities, exposure).
    - UI button toggles target mode; render loop lerps palette values over time (`dt * 1.8` blend factor).
    - Updates renderer exposure, scene background/fog, and lighting refs from `buildGallery`.
  - **Files:** `src/main.ts`, `src/gallery.ts`
  - **Verification:** Click Haunt/Dusk button; lighting/fog/exposure transition smoothly.
  - _Requirements: 3.1, 3.2_

- [x] **3.2 Haunted decor and animated effects**
  - **Goal:** Create a spooky dead-internet graveyard atmosphere.
  - **Implementation details:**
    - `addHalloweenDecor(...)` adds pumpkins, floating ghosts, cobwebs, decals, hanging bats, accent lights, frayed cables, dead-pixel haze, and data-drip decals.
    - Returns `ghosts` and `tickables`; tickables are updated in render loop.
    - Sconce flicker tickables are also registered after instancing/placement.
  - **Files:** `src/gallery.ts`, `src/main.ts`
  - **Verification:** Observe animated/flickering elements and ghost movement in-scene.
  - _Requirements: 3.3_

- [x] **3.3 Ghost click horror sting (Web Audio)**
  - **Goal:** Reward exploration with an interactive scare.
  - **Implementation details:**
    - Ghost meshes are raycasted on click.
    - `playHorrorSong()` synthesizes a horror sting using Web Audio oscillators/gain/noise (no external file dependency for the sting).
  - **Files:** `src/main.ts`
  - **Verification:** Click a floating ghost; synthesized sting plays.
  - _Requirements: 3.4_

---

## 4. Exhibits on Display

- [x] **4.1 Painting placement on wall segments**
  - **Goal:** Hang all metadata paintings with museum-safe spacing.
  - **Implementation details:**
    - `src/gallery.ts` builds wall segments (`segs`) and hangs frames along X/Z segments.
    - Placement considers frame width, wall gap, segment margin, spacing, corner collision checks, and doorway-segment splitting.
    - Each placed frame stores `userData.artworkMeta` and adds a proximity point.
  - **Files:** `src/gallery.ts`, `src/frame.ts`, `public/metadata.json`
  - **Verification:** Paintings appear across rooms without obvious wall/doorway/corner overlap issues.
  - _Requirements: 4.1_

- [x] **4.2 Procedural dead tech objects**
  - **Goal:** Showcase obsolete internet hardware as interactive 3D exhibits.
  - **Implementation details:**
    - `createTechObject(type)` procedurally builds CRT monitor, desktop PC, router, modem, and floppy disk on pedestals.
    - `addTechObjectsAtSectionCenters(...)` places objects, adds spotlights, floating labels, proximity points, and click metadata.
  - **Files:** `src/gallery.ts`
  - **Verification:** All 5 tech objects appear with labels/spotlights and are clickable.
  - _Requirements: 4.2_

- [x] **4.3 Lazy image loading and placeholders**
  - **Goal:** Improve performance while preserving gallery feel.
  - **Implementation details:**
    - `src/frame.ts` creates placeholder texture immediately and loads full image when camera is within `LOAD_DISTANCE` (15m).
    - `src/image-fetcher.ts` caches images, dedupes in-flight requests, and falls back to placeholder on error.
    - Optional eager loading helper exists (`loadAllImages`), default behavior is distance-based.
  - **Files:** `src/frame.ts`, `src/image-fetcher.ts`
  - **Verification:** Distant frames show placeholders/titles; approaching loads full image; failures do not crash app.
  - _Requirements: 4.3_

- [ ] **4.4 Internet-technology-only exhibit policy (no statues)**
  - **Goal:** Ensure every museum exhibit represents dead/obsolete internet technology.
  - **Implementation details / status:**
    - [x] **4.4.1** Runtime statue loading/placement/pedestals/labels removed from gallery code (`src/gallery.ts` has no statue placement path).
    - [x] **4.4.2** `ProximityPoint.kind` is `'artwork' | 'tech'`; no `statueLights`/`statueMeshes` in `buildGallery`; minimap/plaque logic uses tech/artwork kinds (`src/gallery.ts`, `src/controls.ts`).
    - [x] **4.4.3** No `statueExhibitMap`, statue click/hover handling, or `statueInt` in `src/main.ts`.
    - [ ] **4.4.4** Delete legacy statue exhibit folders still present in `public/exhibits/`: `classical-figure`, `david`, `draped-figure`, `egyptian-pharaoh`, `nataraja-shiva`, `seated-buddha`, `the-thinker`.
  - **Files:** `src/gallery.ts`, `src/controls.ts`, `src/main.ts`, `public/exhibits/*`
  - **Verification:** Code search shows no statue runtime handling; exhibit folders contain no statue-only content after 4.4.4.
  - _Requirements: 4.4_

---

## 5. Resurrecting Exhibits

- [x] **5.1 Click-to-explore prompt**
  - **Goal:** Let visitors inspect exhibit context before opening the recreation.
  - **Implementation details:**
    - Raycasting in `src/main.ts` checks nearby frames first, then tech objects, then ghosts.
    - `showExplorePrompt(exhibit)` displays title, years, era, summary, death/replacement context, and Explore action.
    - Prompt is hidden when clicking empty space or opening an exhibit.
  - **Files:** `src/main.ts`
  - **Verification:** Click a painting/tech object; prompt appears with exhibit metadata and Explore button.
  - _Requirements: 5.1, 5.6_

- [x] **5.2 Open exhibit entry pages**
  - **Goal:** Launch resurrected platform experiences.
  - **Implementation details:**
    - Explore opens `exhibit.entry` (typically `public/exhibits/<slug>/entry.html`) in a new tab/window.
    - Exhibit viewer module exists for modal/viewer support (`src/exhibit-viewer.ts`).
  - **Files:** `src/main.ts`, `src/exhibit-viewer.ts`, `public/exhibits/**/entry.html`
  - **Verification:** Explore opens the correct entry page for selected exhibit.
  - _Requirements: 5.2_

- [x] **5.3 Exhibit content coverage**
  - **Goal:** Provide resurrected experiences for paintings and tech objects.
  - **Implementation details:**
    - `public/metadata.json` contains painting entries mapped to exhibit pages/folders.
    - `techExhibitMap` defines CRT, dial-up modem, desktop PC, WiFi router, floppy disk.
    - `public/exhibits/` contains many `entry.html` recreations including template/auto-exhibit support files.
  - **Files:** `src/main.ts`, `public/metadata.json`, `public/exhibits/`
  - **Verification:** Spot-check representative painting and all 5 tech objects open an exhibit page.
  - _Requirements: 5.3, 5.4_

- [x] **5.4 Auto-exhibit fallback**
  - **Goal:** Ensure no mapped painting click is dead-end when a dedicated exhibit folder is missing.
  - **Implementation details:**
    - Fallback path exists to `exhibits/auto-exhibit.html` when no dedicated folder/manifest mapping is available.
  - **Files:** `src/main.ts`, `public/exhibits/auto-exhibit.html`
  - **Verification:** Missing dedicated exhibit resolves to auto-exhibit fallback URL.
  - _Requirements: 5.5_

- [x] **5.5 Click handler first-hit priority (no ghost sting on exhibit click)**
  - **Goal:** Prevent conflicting interactions from a single click.
  - **Implementation details:**
    - Click handler returns after a painting hit is handled.
    - Click handler returns after a tech hit/intersection block, so ghost raycast is not evaluated for that click.
  - **Files:** `src/main.ts`
  - **Verification:** Clicking tech objects does not trigger ghost sting; ghost sting only on ghost clicks.
  - _Requirements: 5.6_

---

## 6. Accurate History

- [x] **6.1 Hand-written manifest baseline for key exhibits**
  - **Goal:** Provide accurate historical metadata for core resurrected platforms.
  - **Implementation details:**
    - Hand-written manifests exist in `src/main.ts` for early painting exhibits and tech exhibits.
    - Tech manifests include required fields (`id`, `title`, `wing`, `yearsActive`, `era`, `summary`, `whyItDied`, `whatReplacedIt`, `mode/entry` usage in app).
  - **Files:** `src/main.ts`, `src/exhibit-types.ts`
  - **Verification:** Inspect manifest objects for required fields and plausible dates/causes.
  - _Requirements: 6.1_

- [ ] **6.2 Manifest-folder key alignment for dial-up and LiveJournal**
  - **Goal:** Ensure hand-written manifests map to the folders/paintings they describe.
  - **Implementation details / status:**
    - Task requires dial-up (`10.jpeg`) and LiveJournal (`11.jpeg`) manifest keys to match their exhibit folders.
    - Needs verification/fix in `src/main.ts` mapping tables and any exhibit-local manifests.
  - **Files:** `src/main.ts`, `public/exhibits/dial-up-modem/*`, `public/exhibits/livejournal/*`
  - **Verification:** `exhibitMap` keys and manifest IDs resolve to the correct folders for 10/11; validator passes once implemented.
  - _Requirements: 6.2_

- [ ] **6.3 Complete tech manifest summaries/content quality**
  - **Goal:** Remove incomplete/placeholder historical text and ensure clarity.
  - **Implementation details / status:**
    - `wifi-router` has a manifest file, but `desktop-pc` and `floppy-disk` currently lack `manifest.json` in their exhibit folders (entry pages exist).
    - Task calls for full summaries for desktop PC, WiFi router, and floppy disk manifests.
    - Need to confirm no "Coming soon" placeholders across manifests.
  - **Files:** `public/exhibits/desktop-pc/`, `public/exhibits/wifi-router/`, `public/exhibits/floppy-disk/`, `src/main.ts`
  - **Verification:** Manifests present and complete; no placeholder text; dates valid.
  - _Requirements: 6.1, 6.3, 6.4_

---

## 7. Exhibit Integrity Check

- [ ] **7.1 Implement `scripts/validate-exhibits.mjs`**
  - **Goal:** Add automated exhibit/manifest integrity validation.
  - **Implementation details (planned by design):**
    - Node script with no external dependencies.
    - Parse `src/main.ts` mappings/manifests and read `public/metadata.json`.
    - Apply same legacy-key resolution rule as app.
    - Validate referenced folders have `entry.html`.
    - Validate manifest ID/folder match for hand-written painting manifests.
    - Validate `yearsActive` ranges and no "Coming soon" placeholders.
    - Warn on unreferenced exhibit folders; exit 1 on errors, 0 on success.
  - **Files:** `scripts/validate-exhibits.mjs` (to create), `src/main.ts`, `public/metadata.json`, `public/exhibits/**`
  - **Verification:** Script runs in Node, reports clear errors/warnings, correct exit code.
  - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5, 7.6_

- [ ] **7.2 Wire npm script and fix validation failures**
  - **Goal:** Make integrity check part of normal developer workflow.
  - **Implementation details / status:**
    - Add `"validate:exhibits": "node scripts/validate-exhibits.mjs"` to `package.json`.
    - Run validator and fix all reported errors (mapping, missing entry, manifest issues).
  - **Files:** `package.json`, `scripts/validate-exhibits.mjs`, affected exhibits/manifests
  - **Verification:** `npm run validate:exhibits` passes.
  - _Requirements: 7.1, 7.6_

---

## 8. Build and Deploy

- [x] **8.1 TypeScript baseline check script**
  - **Goal:** Catch type errors before build/deploy.
  - **Implementation details:**
    - `package.json` includes `"typecheck": "tsc --noEmit"`.
    - Recent TS error in `src/controls.ts` (statue kind comparison) has been fixed.
  - **Files:** `package.json`, `tsconfig.json`, `src/**/*.ts`
  - **Verification:** `npm run typecheck` passes.
  - _Requirements: 8.1_

- [ ] **8.2 Enforced build pipeline (typecheck + validate + vite build)**
  - **Goal:** Prevent broken exhibits/code from shipping.
  - **Implementation details / status:**
    - Current `build` script is only `"vite build"`.
    - Target per design: `npm run typecheck && npm run validate:exhibits && vite build` (or equivalent script composition).
    - Depends on Task 7.1/7.2 for validate script availability.
  - **Files:** `package.json`
  - **Verification:** `npm run build` fails on typecheck/validation errors and stops before Vite build.
  - _Requirements: 8.2_

- [x] **8.3 GitHub Pages configuration and deployment workflow**
  - **Goal:** Deploy static build reliably.
  - **Implementation details:**
    - `vite.config.ts` sets `base: '/Dead-Internet-Museum/'` and includes 3D asset extensions.
    - `.github/workflows/deploy.yml` exists for GitHub Pages deployment (workflow present in repo).
    - `gh-pages` package and deploy script are available in `package.json`.
  - **Files:** `vite.config.ts`, `.github/workflows/deploy.yml`, `package.json`
  - **Verification:** CI deploys on push to main; built assets resolve under configured base path.
  - _Requirements: 8.3_

---

## 9. Kiro Automation

- [x] **9.1 Typecheck hook on TS save**
  - **Goal:** Immediate feedback on TypeScript regressions.
  - **Implementation details:**
    - Hook configured in `.kiro/hooks/` for `src/**/*.ts` save to run typecheck.
  - **Files:** `.kiro/hooks/typecheck-on-save.json` (expected), `package.json`
  - **Verification:** Saving a TS file triggers typecheck via Kiro hook.
  - _Requirements: 9.1_

- [x] **9.2 Manifest check hook on mapping/metadata save**
  - **Goal:** Catch exhibit metadata/mapping issues early.
  - **Implementation details:**
    - Hook configured for saves to `src/main.ts` or `public/metadata.json` to review Requirement 6 rules.
  - **Files:** `.kiro/hooks/manifest-check-on-save.json`, `src/main.ts`, `public/metadata.json`
  - **Verification:** Saving mapping/metadata prompts agent check for manifest rules.
  - _Requirements: 9.2_

- [x] **9.3 Exhibit HTML review hook**
  - **Goal:** Keep exhibit pages aligned with steering rules.
  - **Implementation details:**
    - Hook configured for `public/exhibits/**/*.html` saves to review against exhibit authoring guidelines.
  - **Files:** `.kiro/hooks/exhibit-review-on-save.json`, `.kiro/steering/development-guidelines.md`
  - **Verification:** Saving an exhibit `entry.html` triggers review guidance.
  - _Requirements: 9.3_

- [x] **9.4 Exhibit curator custom agent**
  - **Goal:** Standardize new exhibit creation workflow.
  - **Implementation details:**
    - Custom Kiro agent defined for researching/building exhibits and following steering rules.
  - **Files:** `.kiro/agents/exhibit-curator.md`
  - **Verification:** Agent is available in `.kiro/agents` and documents exhibit authoring workflow.
  - _Requirements: 9.4_

---

## Suggested Next Actions (Priority Order)

1. **Complete 4.4.4**: remove the 7 legacy statue exhibit folders after confirming no references remain.
2. **Complete 7.1/7.2**: add `scripts/validate-exhibits.mjs`, wire `validate:exhibits`, and fix all validator errors.
3. **Complete 8.2**: chain build to `typecheck && validate:exhibits && vite build`.
4. **Complete 6.2/6.3**: align dial-up/LiveJournal manifest mapping and fill missing tech manifest summaries.
5. **Run final verification**: `npm run typecheck`, `npm run validate:exhibits` (once added), `npm run build`, and manual smoke test in browser.