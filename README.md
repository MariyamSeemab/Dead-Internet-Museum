# 👻 Dead Internet Museum

> **The Internet Never Forgets.** A haunted 3D museum where dead internet platforms come back to life.

[![Kiroween 2026](https://img.shields.io/badge/Kiroween-2026-purple)](https://kiroween.devpost.com)
[![Category: Resurrection](https://img.shields.io/badge/Category-Resurrection-darkred)](https://kiroween.devpost.com)
[![Built with Kiro](https://img.shields.io/badge/Built%20with-Kiro-blue)](https://kiro.dev)
[![Three.js](https://img.shields.io/badge/Three.js-0.180-black)](https://threejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF)](https://vite.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

**Live demo:** https://mariyamseemab.github.io/Dead-Internet-Museum/

---

## Table of Contents

- [Overview](#overview)
- [Kiroween 2026: Resurrection](#kiroween-2026-resurrection)
- [Features](#features)
  - [Haunted Entrance](#haunted-entrance)
  - [3D Museum Experience](#3d-museum-experience)
  - [Exhibits and Resurrections](#exhibits-and-resurrections)
  - [Atmosphere and Day/Night Modes](#atmosphere-and-daynight-modes)
  - [Audio](#audio)
- [Controls](#controls)
- [How It Works](#how-it-works)
  - [Application Flow](#application-flow)
  - [Painting-to-Exhibit Resolution](#painting-to-exhibit-resolution)
  - [Tech Object Exhibits](#tech-object-exhibits)
  - [Performance Techniques](#performance-techniques)
- [Architecture](#architecture)
  - [Source Modules](#source-modules)
  - [Public Assets](#public-assets)
  - [Kiro Artifacts](#kiro-artifacts)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Install and Run](#install-and-run)
  - [Available Scripts](#available-scripts)
- [Build and Deployment](#build-and-deployment)
- [Testing Instructions (For Judges)](#testing-instructions-for-judges)
- [Content and Data Format](#content-and-data-format)
  - [Painting Metadata](#painting-metadata)
  - [Exhibit Folder Convention](#exhibit-folder-convention)
- [Current Status / Known Gaps](#current-status--known-gaps)
- [License and Assets](#license-and-assets)

---

## Overview

**Dead Internet Museum** is a browser-based 3D haunted museum built with Three.js. Instead of only displaying static artwork, it resurrects obsolete internet platforms as interactive HTML/CSS/JS experiences. Visitors walk through connected gallery rooms, inspect paintings and retro tech objects, and open playable exhibit recreations that explain what each platform was, when it lived, why it died, and what replaced it.

The project combines:

- **WebGL 3D exploration** — a first-person museum with collision, minimap, plaques, and mobile controls.
- **Historical storytelling** — exhibit summaries, active years, death causes, and replacements.
- **Interactive resurrection** — recreated interfaces/games for dead platforms and old hardware.
- **Haunted presentation** — Halloween decor, ghosts, flickering lights, fog, and ambient audio.

---

## Kiroween 2026: Resurrection

The **Resurrection** category asks for dead or obsolete technology brought back to life with modern technology. Dead Internet Museum answers that by rebuilding early-web experiences that are no longer usable in their original form.

Examples of resurrected experiences include:

- **Geocities** — personal homepage culture, GIFs, visitor counters, under-construction vibes.
- **AOL Instant Messenger** — buddy lists, away messages, chat-style interaction.
- **Winamp** — classic media player UI.
- **MySpace** — profile customization and Top 8 era.
- **Napster** — P2P search/download interface metaphor.
- **Internet Explorer 6 / Flash-era experiences** — platforms broken by modern browser changes.
- **Dial-up modem / CRT / floppy / old PC / router** — hardware-era interactions represented as clickable 3D objects.

Each exhibit is intended to be more than a screenshot: it is a playable or explorable reconstruction with historical context.

---

## Features

### Haunted Entrance

- **Animated intro overlay** with haunted-house background (`public/backgrounds/haunted-house-3d.html`).
- **Prelude music** before entering; museum music starts after entry.
- **Enter button** requests pointer lock and transitions into the museum.
- **Skip intro** support via query parameter: `?skipIntro=1`.
- Intro logic is implemented in `src/controls.ts` (`injectOnboarding`).

### 3D Museum Experience

- **Four-room layout**: Atrium, North wing, East wing, and West wing.
- **Architectural detail**: walls, doorways, divider walls, ceiling coffers, trim/rails, sconces.
- **First-person desktop controls**: WASD/arrow movement + mouse look with pointer lock.
- **Collision detection**: wall colliders and bounds clamping prevent walking through geometry.
- **Mobile support**: on-screen touch joysticks for movement and look.
- **Minimap**: bottom-right map showing room layout, current player position/facing wedge, and nearby exhibit points.
- **Proximity plaques**: contextual label appears near artwork/tech objects when the player is close.
- **Billboard labels**: tech labels face the camera for readability.

### Exhibits and Resurrections

- **100 paintings** loaded from `public/metadata.json` and placed along museum walls.
- **5 procedural 3D tech objects** placed at section centers:
  - CRT Monitor
  - Desktop PC
  - WiFi Router
  - Dial-up Modem
  - 3.5" Floppy Disk
- **Explore prompt flow**: click an exhibit → see summary/years/death/replacement → press **Explore** to open `entry.html`.
- **Exhibit viewer/modal system** for exhibit presentation (`src/exhibit-viewer.ts`).
- **Fallback support**: `auto-exhibit.html` exists for exhibit fallback behavior.
- **Large exhibit library** under `public/exhibits/` with per-exhibit `entry.html` pages.

### Atmosphere and Day/Night Modes

- **Haunt / Dusk toggle** blends lighting and fog between two palettes (`DAY` and `NIGHT` in `src/main.ts`).
- **Haunted decor**: pumpkins, floating ghosts, cobwebs, hanging decals, bats, frayed cables, dead-pixel haze, data-drip wall effects.
- **Flickering lights**: sconces and accent lights animate for horror mood.
- **Ghost interaction**: clicking a ghost triggers a synthesized horror sting (Web Audio, no external sample required).
- **Painting wash lights**: room-level warm lights used for night mood.

### Audio

- Prelude intro track: `public/audio/placidplace-sinister-sound-effects-375770.mp3`
- Museum ambience/music: `public/audio/nastelbom-halloween-halloween-music-623739.mp3`
- Audio starts/resumes through user interaction to comply with browser autoplay restrictions.
- Ghost click uses procedural Web Audio effects in `src/main.ts`.

---

## Controls

| Input | Action |
|---|---|
| **W / A / S / D** or **Arrow keys** | Move forward / left / back / right |
| **Mouse move** (pointer locked) | Look around |
| **Click canvas** | Lock pointer / interact |
| **Click painting or tech object** | Show exhibit prompt (summary + Explore) |
| **Explore button** | Open exhibit `entry.html` |
| **Click ghost** | Play horror sting |
| **Esc** | Release pointer lock |
| **Haunt / Dusk button** (top-right UI) | Toggle atmosphere blend |
| **Mobile left joystick** | Move |
| **Mobile right joystick** | Look |
| **`?skipIntro=1` URL param** | Skip intro overlay |

---

## How It Works

### Application Flow

1. **Bootstrap** (`src/main.ts`)
   - Creates Three.js renderer, scene, camera.
   - Loads painting metadata from `public/metadata.json`.
   - Builds gallery via `buildGallery(...)`.
   - Sets up controls, exhibit viewer, raycasting, and day/night toggle.

2. **Gallery Build** (`src/gallery.ts`)
   - Constructs rooms, walls, ceilings, floor, trim, colliders.
   - Places paintings as framed meshes.
   - Creates procedural tech objects, labels, and spotlights.
   - Adds Halloween decor and animation tickables.
   - Returns scene refs: bounds, colliders, proximity points, rooms, frames, tech objects, ghosts, lighting refs.

3. **Interaction Loop** (`src/main.ts` + `src/controls.ts`)
   - `controls.update(dt)` handles movement, collision, look, plaque/minimap updates.
   - Raycaster checks nearby paintings/tech/ghosts on click and hover.
   - Exhibit prompt opens selected exhibit; ghosts trigger audio sting.

### Painting-to-Exhibit Resolution

- Painting metadata comes from `public/metadata.json`.
- `main.ts` maintains an `exhibitMap` keyed by artwork filename (e.g., `1.jpeg`) to exhibit metadata and paths.
- Clicking a frame resolves its `artworkMeta.file` to the mapped exhibit and shows the Explore prompt.

### Tech Object Exhibits

- Tech objects are created procedurally in `src/gallery.ts` (`createTechObject`).
- Clickable meshes carry `userData.techType` / `userData.techName`.
- `main.ts` maps `techType` (`crt-monitor`, `old-computer`, `router`, `modem`, `floppy-disk`) to exhibit entries.

### Performance Techniques

- **Instanced meshes** for repeated trim/rail/sconce/coffer geometry.
- **Distance-based lazy image loading** for painting textures (`src/frame.ts` + `src/image-fetcher.ts`).
- **Nearby-object raycast limiting** for hover/click checks (sort by distance, slice top N).
- **Throttled hover checks** (`mousemove` hover raycast throttled).
- **Fog + bounded scene** to reduce visual clutter and depth cost.
- **Pixel ratio cap** (`Math.min(devicePixelRatio, 2)`) for render cost control.

---

## Architecture

### Source Modules

| File | Responsibility |
|---|---|
| `src/main.ts` | App entry; renderer/camera/scene setup; metadata loading; exhibit mapping; click/hover raycasting; Explore prompt; day/night toggle; animation loop. |
| `src/gallery.ts` | Builds the 3D museum: rooms, walls, colliders, ceilings/floor, decor, lights, frames, tech objects, proximity points, minimap rooms, lighting refs. |
| `src/controls.ts` | Intro overlay, pointer lock, keyboard/mouse movement, touch joysticks, collision-aware movement, minimap, proximity plaques. |
| `src/frame.ts` | `Frame` mesh (painting plane + border + label), lazy texture loading by camera distance, disposal helpers. |
| `src/image-fetcher.ts` | Image loading with cache, in-flight dedupe, and placeholder fallback. |
| `src/exhibit-viewer.ts` | Exhibit modal/viewer UI behavior for opening exhibit pages/content. |
| `src/loaders.ts` | Loader utilities for 3D/model/textures (project asset loading support). |
| `src/exhibit-types.ts` | Exhibit-related TypeScript types/interfaces. |
| `src/types.d.ts` | Shared types: `ArtworkMeta`, `Bounds`, `RectXZ`. |
| `src/ui.ts` | UI helper(s) used by the app. |

### Public Assets

| Path | Purpose |
|---|---|
| `public/metadata.json` | Painting metadata (file/title/author/year/description). |
| `public/images/` | Painting image files referenced by metadata. |
| `public/exhibits/` | Resurrected exhibit pages (`entry.html`) and related exhibit assets. |
| `public/audio/` | Intro/music audio assets. |
| `public/backgrounds/` | Intro background scene (haunted house). |
| `public/models/` | 3D model assets (if used by loaders/scenes). |
| `public/textures/` | Texture assets. |

### Kiro Artifacts

The `.kiro/` directory documents the Kiro-assisted development workflow:

| Path | Purpose |
|---|---|
| `.kiro/specs/dead-internet-museum/requirements.md` | Requirements and acceptance criteria. |
| `.kiro/specs/dead-internet-museum/design.md` | Design/architecture decisions. |
| `.kiro/specs/dead-internet-museum/tasks.md` | Implementation plan with progress tracking. |
| `.kiro/steering/development-guidelines.md` | Development/exhibit authoring guidelines. |
| `.kiro/steering/kiro-development-process.md` | Process/scope guidance. |
| `.kiro/hooks/` | Automation hooks (typecheck/manifest/exhibit review). |
| `.kiro/agents/exhibit-curator.md` | Custom agent for exhibit research/building. |

---

## Project Structure

```text
dead-internet-museum/
├── .github/
│   └── workflows/              # GitHub Actions deployment workflow(s)
├── .kiro/
│   ├── agents/                 # Custom Kiro agents
│   ├── hooks/                  # Kiro hooks
│   ├── specs/                  # Requirements, design, tasks
│   └── steering/               # Steering/guidelines
├── public/
│   ├── audio/                  # Music / SFX
│   ├── backgrounds/            # Haunted intro background
│   ├── exhibits/               # One folder per exhibit (entry.html, assets)
│   ├── images/                 # Painting images
│   ├── models/                 # 3D models
│   ├── textures/               # Textures
│   └── metadata.json           # Painting metadata
├── scripts/                    # Utility/generation scripts
├── src/
│   ├── assets/                 # Local static assets used by code
│   ├── controls.ts             # Movement, intro, minimap, plaques
│   ├── exhibit-types.ts        # Exhibit types
│   ├── exhibit-viewer.ts       # Exhibit modal/viewer
│   ├── frame.ts                # Painting frame + lazy loading
│   ├── gallery.ts              # Scene construction and decor
│   ├── image-fetcher.ts        # Image cache/fetch/placeholder
│   ├── loaders.ts              # Asset loaders
│   ├── main.ts                 # App entry / orchestration
│   ├── style.css               # Styles
│   ├── types.d.ts              # Shared domain types
│   └── ui.ts                   # UI helpers
├── index.html                  # App shell / canvas mount
├── package.json                # Scripts and dependencies
├── tsconfig.json               # TypeScript config
├── vite.config.ts              # Vite config (base path, asset includes)
└── README.md
```

---

## Getting Started

### Prerequisites

- **Node.js 18+** (recommended: latest LTS)
- **npm** (comes with Node.js)
- A modern browser with WebGL support (Chrome/Firefox recommended)

### Install and Run

```bash
git clone https://github.com/MariyamSeemab/Dead-Internet-Museum.git
cd dead-internet-museum
npm install
npm run dev
```

Then open the local Vite URL printed in the terminal (typically `http://localhost:5173/Dead-Internet-Museum/` based on `vite.config.ts` base path).

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite development server. |
| `npm run typecheck` | Run TypeScript checks (`tsc --noEmit`). |
| `npm run build` | Create production build with Vite (`dist/`). |
| `npm run preview` | Preview production build locally (port 5173). |
| `npm run deploy` | Build and publish `dist/` via `gh-pages`. |

> Note: the Kiro task plan tracks a future build pipeline where `build` runs typecheck/validation before Vite build. The current `package.json` build script is `vite build`.

---

## Build and Deployment

### Vite Configuration

`vite.config.ts` sets:

- `base: '/Dead-Internet-Museum/'` for GitHub Pages/project-page hosting.
- `assetsInclude` for 3D/model formats: `.obj`, `.mtl`, `.glb`, `.gltf`, `.hdr`, `.exr`.

### GitHub Pages

- The repository includes a GitHub Actions workflow under `.github/workflows/` for deployment.
- Pushing to `main` is intended to deploy to GitHub Pages (per project workflow).
- Manual deploy is also possible via `npm run deploy` (uses `gh-pages`).

### Production Build

```bash
npm run typecheck
npm run build
npm run preview
```

---

## Testing Instructions (For Judges)

No login, API keys, or credentials are required.

1. **Open the live demo** (or run locally).
2. **Enter the museum** from the haunted intro screen. Use `?skipIntro=1` to skip intro if needed.
3. **Lock pointer** by clicking the canvas.
4. **Move around** using `WASD` / arrow keys and mouse look. Press `Esc` to unlock cursor.
5. **Visit exhibits**:
   - Walk close to a painting and click it.
   - Read the summary/years/death/replacement.
   - Click **Explore** to open the resurrection page.
6. **Try tech objects**:
   - Click the CRT monitor, dial-up modem, desktop PC, router, or floppy disk.
7. **Test atmosphere**:
   - Toggle **Haunt / Dusk**.
   - Click a floating ghost to hear the horror sting.
8. **Mobile check** (optional): verify on-screen joysticks appear and movement/look work.

**Recommended exhibits to start with:** Geocities, AIM, Winamp, MySpace, Napster, Ask Jeeves, MSN, IE6, Flash, CRT Monitor, Dial-up Modem.

---

## Content and Data Format

### Painting Metadata

Paintings are defined in `public/metadata.json` as an array of objects:

```json
{
  "file": "1.jpeg",
  "title": "Geocities Homepage (1998)",
  "author": "Yahoo! / Geocities users",
  "year": "1994–2009",
  "description": "..."
}
```

`src/types.d.ts` defines:

```ts
export type ArtworkMeta = {
  file: string;
  title?: string;
  author?: string;
  year?: string;
  description?: string;
};
```

### Exhibit Folder Convention

Each exhibit lives under `public/exhibits/<slug>/` and typically includes:

- `entry.html` — the interactive resurrection/recreation page.
- Optional `manifest.json` / metadata files (used by some exhibits and planned validation tooling).
- Optional assets (images, scripts, styles, audio) specific to that exhibit.

The museum resolves exhibits by mapping painting filenames / tech object types to exhibit paths in `src/main.ts`.

---

## Current Status / Known Gaps

The implementation plan in `.kiro/specs/dead-internet-museum/tasks.md` tracks progress. As of this README update, notable remaining items include:

- **3.4.4** — Remove the 7 legacy statue exhibit folders from `public/exhibits/` (`classical-figure`, `david`, `draped-figure`, `egyptian-pharaoh`, `nataraja-shiva`, `seated-buddha`, `the-thinker`).
- **5.2** — Key dial-up (`10.jpeg`) and LiveJournal (`11.jpeg`) manifests/folder mapping as described by the task.
- **5.3** — Write full summaries for desktop PC, WiFi router, and floppy disk manifests (some manifest files are missing/incomplete).
- **6.1 / 6.2** — Add `scripts/validate-exhibits.mjs` and `validate:exhibits` npm script; run and fix reported errors.
- **7.2.2** — Update build pipeline so `build` runs typecheck → validate → `vite build`.

This section is intentionally honest so judges/contributors can see what is complete versus planned.

---

## License and Assets

- **Code**: [MIT License](./LICENSE).
- **Third-party platform names/logos/content references**: belong to their respective owners; used for historical/educational reference.
- **Audio/assets**: check individual licenses before reuse, especially files in `public/audio/`.

---

<div align="center">

**🎃 The Internet Never Forgets 👻**

</div>
