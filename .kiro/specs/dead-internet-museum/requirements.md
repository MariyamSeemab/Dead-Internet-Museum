# Requirements: Dead Internet Museum

## Introduction

The Dead Internet Museum is a Kiroween 2026 **Resurrection** entry. Dead internet platforms (Geocities, AIM, Winamp, MySpace, Napster, Flash, IE6 and about a hundred more) are rebuilt as working browser recreations and displayed in a walkable, haunted Three.js museum. Every exhibit records when the platform lived, why it died and what replaced it.

## Glossary

- **Exhibit**: one resurrected platform, served from `public/exhibits/<id>/entry.html`.
- **Manifest**: exhibit metadata (`ExhibitManifest` in `src/exhibit-types.ts`).
- **Painting**: a framed image on a museum wall, listed in `public/metadata.json`.
- **Tech object**: a clickable 3D model of dead hardware (CRT, modem, PC, router, floppy disk).

## Requirements

### Requirement 1: Haunted entrance

**User story:** As a visitor, I want a haunted entrance, so that the museum feels like stepping into a graveyard of the old web.

**Acceptance criteria**
1. WHEN the page loads, THE app SHALL show an animated haunted-house intro scene with music.
2. WHEN the visitor clicks Enter, THE app SHALL start the museum and switch to museum music.
3. WHEN the URL contains `?skipIntro=1`, THE app SHALL skip the intro.

### Requirement 2: Walkable museum

**User story:** As a visitor, I want to walk through the museum in first person, so that I can browse exhibits like a real gallery.

**Acceptance criteria**
1. THE museum SHALL have four connected rooms: Atrium, North, East and West wings.
2. WHEN the pointer is locked, THE visitor SHALL move with WASD and look with the mouse.
3. THE visitor SHALL NOT pass through walls or leave the museum bounds.
4. WHEN the device is touch-only, THE app SHALL show on-screen move and look joysticks.
5. THE app SHALL show a minimap with rooms, the visitor's position and exhibit positions.
6. WHEN the visitor is within 3 m of an exhibit, THE app SHALL show a plaque naming it.

### Requirement 3: Haunted atmosphere

**User story:** As a visitor, I want a haunted atmosphere I can control.

**Acceptance criteria**
1. THE app SHALL provide a Haunt Mode / Dusk Mode toggle.
2. WHEN the mode changes, THE app SHALL blend background colour, fog density, light intensities and exposure over time.
3. THE museum SHALL contain floating ghosts, pumpkins, cobwebs, flickering sconces and wall decals.
4. WHEN a ghost is clicked, THE app SHALL play a synthesised horror sting.

### Requirement 4: Exhibits on display

**User story:** As a visitor, I want to find dead platforms throughout the museum.

**Acceptance criteria**
1. THE museum SHALL hang every painting in `public/metadata.json` on wall segments with no overlaps, corner clearance and no intrusion into doorways.
2. THE museum SHALL display 5 tech objects: CRT monitor, dial-up modem, desktop PC, WiFi router, floppy disk.
3. WHEN a painting is within 15 m, THE app SHALL load its full image; until then it SHALL show a titled placeholder.
4. Every exhibit SHALL be a dead or obsolete internet technology. THE museum SHALL NOT contain statues or non-internet artefacts.

### Requirement 5: Resurrecting an exhibit

**User story:** As a visitor, I want to use a dead platform again, not just read about it.

**Acceptance criteria**
1. WHEN a painting or tech object is clicked, THE app SHALL show an Explore prompt with the exhibit's title, active years, era and summary.
2. WHEN Explore is pressed, THE app SHALL open the exhibit's `entry.html`.
3. Each `entry.html` SHALL be self-contained, reproduce the original's look, and implement at least one core interaction of the original.
4. THE CRT monitor exhibit SHALL include a playable Snake game.
5. WHEN a painting has no dedicated folder, THE app SHALL fall back to `exhibits/auto-exhibit.html`.
6. WHEN a click hits an exhibit, THE app SHALL perform only that exhibit's action.

### Requirement 6: Accurate history

**User story:** As a visitor, I want each exhibit's history to describe that platform.

**Acceptance criteria**
1. Every manifest SHALL contain `id`, `title`, `wing`, `yearsActive`, `era`, `summary`, `whyItDied`, `whatReplacedIt` and `entry`.
2. FOR every painting with a hand-written manifest, THE manifest `id` SHALL equal the painting's exhibit folder.
3. FOR every manifest, `yearsActive[0]` SHALL be ≤ `yearsActive[1]` and `yearsActive[1]` SHALL be ≤ 2026.
4. Manifests SHALL NOT contain placeholder text such as "Coming soon".

### Requirement 7: Exhibit integrity

**User story:** As a developer, I want proof that every exhibit opens a real page.

**Acceptance criteria**
1. THE project SHALL provide `npm run validate:exhibits`.
2. FOR every painting with an explicit mapping in `src/main.ts`, THE check SHALL resolve the mapping using the same legacy-key rule as the app and fail if its `entry.html` is missing.
3. WHEN a painting has no explicit folder mapping, THE app SHALL use `exhibits/auto-exhibit.html` and THE check SHALL warn without failing.
4. THE check SHALL fail for invalid `yearsActive` ranges or placeholder text in standalone exhibit `manifest.json` files.
5. THE check SHALL warn, without failing, about exhibit folders nothing references.
6. THE check SHALL exit 0 on success and 1 on failure.

### Requirement 8: Build and deploy

**User story:** As a developer, I want broken code to stop the build.

**Acceptance criteria**
1. `npx tsc --noEmit` SHALL report 0 errors.
2. `npm run build` SHALL run the type check and the exhibit check, then `vite build`, stopping on the first failure.
3. THE build SHALL be served from GitHub Pages under `/Dead-Internet-Museum/`, deployed by GitHub Actions on push to `main`.

### Requirement 9: Kiro automation

**User story:** As a developer, I want Kiro to run the checks while I work.

**Acceptance criteria**
1. WHEN a `.ts` file under `src/` is saved, a Kiro hook SHALL run `npm run typecheck`.
2. WHEN `src/main.ts` or `public/metadata.json` is saved, a Kiro hook SHALL have Kiro check the rules in Requirement 6.
3. WHEN an exhibit `.html` file under `public/exhibits/` is saved, a Kiro hook SHALL have Kiro review it against the exhibit rules in `.kiro/steering/development-guidelines.md`.
4. THE repo SHALL contain a custom Kiro agent for authoring new exhibits according to `.kiro/steering/`.
