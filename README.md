# 👻 Dead Internet Museum

> **The Internet Never Forgets.** A haunted 3D browser museum that resurrects dead internet platforms as interactive, explorable experiences.

[![Kiroween 2026](https://img.shields.io/badge/Kiroween-2026-6d28d9?style=for-the-badge)](https://kiroween.devpost.com)
[![Category: Resurrection](https://img.shields.io/badge/Category-Resurrection-991b1b?style=for-the-badge)](https://kiroween.devpost.com)
[![Built with Kiro](https://img.shields.io/badge/Built%20with-Kiro-2563eb?style=for-the-badge)](https://kiro.dev)
[![Three.js](https://img.shields.io/badge/Three.js-0.180-111827?style=for-the-badge&logo=three.js&logoColor=white)](https://threejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-f59e0b?style=for-the-badge)](./LICENSE)

**Dead Internet Museum** is a browser-based 3D haunted museum built for **Kiroween 2026 (Resurrection category)**. Instead of showing static screenshots of dead platforms, it lets you walk through a haunted museum, click paintings/retro tech objects, and open **interactive HTML/CSS/JS exhibit recreations** of obsolete internet experiences.

**Live demo:** [https://mariyamseemab.github.io/Dead-Internet-Museum/](https://mariyamseemab.github.io/Dead-Internet-Museum/)

> **Project status:** Core museum is playable and deployed. Exhibit interactivity is being actively upgraded in batches so each picture/exhibit feels like an complete explorable app (not just a memorial page).

`#Kiroween` `#Kiroween2026` `#Resurrection` `#Kiro` `#KiroAI` `#SpecDrivenDevelopment` `#ThreeJS` `#WebGL` `#TypeScript` `#Vite` `#InteractiveMuseum` `#DeadInternet` `#Hackathon`

---

## .kiro — Kiro Workflow Artifacts (Top-Level)

> The `.kiro/` directory is committed at the top level of the repo and contains Kiro workflow artifacts (specs, steering rules, hooks, and a custom agent) used to plan, guide, review, and scale the Dead Internet Museum. These artifacts document intended workflow; they are not, by themselves, proof of every execution.

### Directory map

```text
.kiro/
+-- agents/
�   +-- exhibit-curator.md                 # Custom agent: research + build + wire + verify an exhibit
+-- hooks/
�   +-- exhibit-review-on-save.json        # PostFileSave agent review for exhibit HTML files
�   +-- manifest-check-on-save.json        # PostFileSave agent check for manifest/metadata integrity
�   +-- typecheck-on-save.json             # PostFileSave command: npm run typecheck
+-- notes/
�   +-- devlog.md                          # Factual process/audit notes
+-- prompts/
�   +-- prompt-templates.md                # Reusable prompt templates
+-- specs/
�   +-- dead-internet-museum/
�       +-- requirements.md                # Requirements / acceptance criteria
�       +-- design.md                      # Architecture and design decisions
�       +-- tasks.md                       # Task plan and progress tracking
�       +-- implementation.md              # Implementation plan / verification checklist
+-- steering/
    +-- development-guidelines.md          # TypeScript/Three.js/exhibit/haunted-theme rules
    +-- kiro-development-process.md        # Scope rules + Kiro feature workflow
```

### What each layer does

| Layer | Path | What it contains | How it was used in this project |
|---|---|---|---|
| **Specs** | `.kiro/specs/dead-internet-museum/requirements.md` | Numbered requirements and acceptance criteria | Defined what "done" means: 3D museum, exhibit mapping, interactive resurrection, haunted theme |
| **Specs** | `.kiro/specs/dead-internet-museum/design.md` | Design/architecture decisions | Guided module boundaries (`main/gallery/controls/frame`), exhibit flow, and implementation choices |
| **Specs** | `.kiro/specs/dead-internet-museum/tasks.md` | Task breakdown with progress/status | Tracked implementation work and known gaps; links tasks to requirements |
| **Steering** | `.kiro/steering/development-guidelines.md` | TS strictness, Three.js perf/disposal, exhibit authoring rules, haunted theme palette, pre-commit checks | Kept code/exhibits consistent across many files and agents |
| **Steering** | `.kiro/steering/kiro-development-process.md` | Scope rules (dead internet tech only), Kiro feature workflow, exhibit-add workflow, key files | Prevented scope drift and enforced spec-first changes |
| **Hook** | `.kiro/hooks/typecheck-on-save.json` | `PostFileSave` on `src/**/*.ts` -> runs `npm run typecheck` (120s timeout) | Fast feedback on TS regressions while editing source |
| **Hook** | `.kiro/hooks/exhibit-review-on-save.json` | `PostFileSave` on `public/exhibits/**/*.html` -> agent review against exhibit rules | Checks self-contained HTML, era-accurate UI, real interaction, iframe/mobile compatibility, no copyrighted audio, mapping/manifest accuracy |
| **Hook** | `.kiro/hooks/manifest-check-on-save.json` | `PostFileSave` on `src/main.ts` or `public/metadata.json` -> agent integrity check | Checks painting->folder mapping, manifest id/folder match, valid years, no placeholders, entry file exists |
| **Custom agent configuration** | `.kiro/agents/exhibit-curator.md` | Kiro custom agent configuration with read/write/shell/web tools | Defines a workflow for researching facts, building a self-contained exhibit `entry.html`, wiring `customExhibitFolders`/`exhibitMap`, and running typecheck |
| **Implementation plan** | `.kiro/specs/dead-internet-museum/implementation.md` | Implementation phases, acceptance criteria, and verification | Tracks museum core, exhibit upgrades, validation, and docs |
| **Process note** | `.kiro/notes/devlog.md` | Kiro workflow and process notes | Documents the Kiro workflow artifacts and how to audit the spec-to-implementation trail |
| **Prompt templates** | `.kiro/prompts/prompt-templates.md` | Reusable prompt templates for exhibit fixes, batch upgrades, and docs | Supports consistent Kiro-assisted development workflows |

### Traceability & verification

- **Traceability matrix:** [`docs/traceability.md`](docs/traceability.md) maps Requirement -> Design -> Task -> Implementation files -> Verification -> Evidence.
- **Verification evidence:** [`docs/verification.md`](docs/verification.md) records dated command results and a pending manual browser smoke-test checklist.
- **Kiro process note:** [`.kiro/notes/devlog.md`](.kiro/notes/devlog.md) documents the Kiro workflow artifacts and process notes.

Example path: **Req 7 (Exhibit integrity)** -> `design.md` "Exhibit integrity check" -> `tasks.md` 7.1/7.2 -> `scripts/validate-exhibits.mjs`, `package.json` -> `npm run validate:exhibits` -> recorded in `docs/verification.md`.

### Hook details (actual config)

<details>
<summary><b><code>typecheck-on-save.json</code></b> - command hook</summary>

- **Trigger:** `PostFileSave`
- **Matcher:** `src[\\/].*\.ts$`
- **Action:** command `npm run typecheck`
- **Timeout:** 120s
- **Purpose:** catch TypeScript errors immediately after source edits.

</details>

<details>
<summary><b><code>exhibit-review-on-save.json</code></b> - agent hook</summary>

- **Trigger:** `PostFileSave`
- **Matcher:** `public[\\/]exhibits[\\/].*\.html$`
- **Action:** agent review against `.kiro/steering/development-guidelines.md`
- **Checks:** self-contained inline CSS/JS, no external scripts; authentic platform look; at least one real core interaction; iframe/mobile safe; no copyrighted audio; mapped in `customExhibitFolders`/`techExhibitMap`; manifest facts accurate.

</details>

<details>
<summary><b><code>manifest-check-on-save.json</code></b> - agent hook</summary>

- **Trigger:** `PostFileSave`
- **Matcher:** `(src[\\/]main\.ts|public[\\/]metadata\.json)$`
- **Action:** agent verification against Requirement 6
- **Checks:** every painting resolves to a folder; manifest id equals folder; `yearsActive[0] <= yearsActive[1] <= 2026`; no placeholder text ("Coming soon"); referenced `entry.html` exists.

</details>

### Custom agent: `exhibit-curator`

<details>
<summary><b>Workflow defined in <code>.kiro/agents/exhibit-curator.md</code></b></summary>

**Input:** dead/obsolete internet platform name (e.g., "Netscape Navigator").

**Guardrails:**
- Internet-era dead tech only (no statues/sculptures/non-internet artifacts).
- If platform is still fully active, ask before continuing.
- Verifiable facts only; no invented dates/owners/user counts.

**Workflow:**
1. **Research** - active years, owners, specific death cause/date, replacement; record source URLs.
2. **Check existing state** - derive kebab-case id, check `public/exhibits/<id>/`, check `customExhibitFolders` in `src/main.ts`, resolve painting key; ask before overwriting.
3. **Build exhibit** - single self-contained `entry.html` with inline CSS/JS, era-accurate UI, at least one real core interaction, iframe-safe, responsive to 360px, no external scripts/tracking/copyrighted audio.
4. **Wire in `src/main.ts`** - add `customExhibitFolders` mapping and `ExhibitManifest` with accurate `summary`, `whyItDied`, `whatReplacedIt`, `entry` using `import.meta.env.BASE_URL`, and `sources`.
5. **Verify** - run `npm run typecheck`; optionally `npm run validate:exhibits` if present; sanity-check no external URLs and viewport meta.

**Output:** files changed, painting key, interaction implemented, key facts with sources, typecheck result, open questions.

</details>

---

## Contents

- [.kiro — Kiro Workflow Artifacts](#kiro--kiro-workflow-artifacts-top-level)
- [Blog & Demo](#blog--demo)
- [Try it live](#try-it-live)
- [Screenshots / Media](#screenshots--media)
- [Feature status](#feature-status)
- [Ghost Messages](#-ghost-messages)
- [Interactive experience](#interactive-experience)
- [Controls](#controls)
- [Architecture](#architecture)
- [Repository layout](#repository-layout)
- [Prerequisites](#prerequisites)
- [Local development](#local-development)
- [Tests / build checks](#tests--build-checks)
- [Configuration & URLs](#configuration--urls)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)
- [How it was built with Kiro](#how-it-was-built-with-kiro)
- [Content & data format](#content--data-format)
- [Current status / known gaps](#current-status--known-gaps)
- [Third-party notices](#third-party-notices)
- [License](#license)

---

## Blog & Demo

> Replace placeholders when ready.

- **Blog post:** [Your Blog Title Here](https://example.com/your-blog-post) <!-- TODO: replace with real blog URL -->
- **YouTube demo:** [Watch the Demo](https://youtube.com/watch?v=YOUR_VIDEO_ID) <!-- TODO: replace with real YouTube URL -->
- **Live demo:** [Dead Internet Museum](https://mariyamseemab.github.io/Dead-Internet-Museum/)

---

## Try it live

No account, API keys, or credentials required.

1. Open the **[Live Demo](https://mariyamseemab.github.io/Dead-Internet-Museum/)**.
2. Click **Enter** on the haunted intro screen (or open with `?skipIntro=1` to skip intro).
3. Click the canvas to lock pointer.
4. Move with **W/A/S/D** (or arrow keys) and look with mouse.
5. Walk up to a painting or retro tech object and click it.
6. Read the exhibit prompt (years, summary, why it died, what replaced it), then click **Explore**.
7. Interact with the exhibit app (buttons, inputs, tabs, mini-flows).
8. Click **← Back to Museum** inside the exhibit to return (`?skipIntro=1`).
9. Toggle **Haunt / Dusk** mode, walk near a ghost for a spooky guide message, or click a ghost for a horror sting.

**Recommended first exhibits:** Geocities, AIM, Winamp, MySpace, Napster, Internet Explorer, Dial-up Modem, CRT Monitor.

---

## Screenshots / Media

> Add screenshots/GIFs/video thumbnail here for the hackathon submission. Suggested shots:

| Museum (Haunt Mode) | Exhibit Prompt | Interactive Exhibit |
|---|---|---|
| ![Museum screenshot placeholder](docs/media/museum-haunt.png) | ![Prompt screenshot placeholder](docs/media/exhibit-prompt.png) | ![Exhibit screenshot placeholder](docs/media/exhibit-interactive.png) |

| Mobile Controls | Day/Night Toggle | Back to Museum Flow |
|---|---|---|
| ![Mobile placeholder](docs/media/mobile-controls.png) | ![Dusk placeholder](docs/media/dusk-mode.png) | ![Back flow placeholder](docs/media/back-to-museum.png) |

**Media checklist (for submission):**
- [ ] Add `docs/media/` screenshots/GIFs
- [ ] Add blog URL
- [ ] Add YouTube demo URL
- [ ] Add 30–60s gameplay GIF near top of README

---

## Feature status

Status reflects what is currently implemented in the repo. “Verified locally” means checked by local code inspection/build/typecheck in this workspace; “In progress” means active batch upgrades are underway.

### Core museum

| Feature | Status | Notes / Evidence |
|---|---|---|
| 3D haunted museum (4 rooms) | ✅ Implemented | `src/gallery.ts` builds Atrium/North/East/West, walls, colliders, decor, lighting |
| First-person desktop controls + pointer lock | ✅ Implemented | `src/controls.ts`, `src/main.ts` |
| Mobile touch joysticks | ✅ Implemented | `src/controls.ts` |
| Painting frames from metadata | ✅ Implemented | `public/metadata.json`, `src/frame.ts`, `src/gallery.ts` |
| Click → Explore prompt → open exhibit | ✅ Implemented | `src/main.ts` raycast + prompt + `window.open` |
| Back to Museum flow | ✅ Implemented | Exhibit pages use `../../index.html?skipIntro=1` (auto-exhibit uses `../index.html?skipIntro=1`) |
| Haunt/Dusk atmosphere toggle | ✅ Implemented | `DAY/NIGHT` palettes in `src/main.ts` |
| Audio (intro + ambience + ghost sting) | ✅ Implemented | `public/audio/*`, Web Audio in `src/main.ts` |
| GitHub Pages base path support | ✅ Implemented | `vite.config.ts` `base: '/Dead-Internet-Museum/'` |

### Interactive exhibits

| Area | Status | Notes |
|---|---|---|
| Exhibit library in `public/exhibits/` | ✅ Implemented | 100+ exhibit folders with `entry.html` pages |
| Mapping fixes for metadata 75–99 | ✅ Implemented (local) | Rewired to matching interactive exhibits; added back links |
| complete “app-like” upgrades across all exhibits | 🚧 In progress | 15 background batches launched; multiple batches completed, remaining batches still running |
| Exhibit validation script/pipeline (`validate:exhibits`) | ⏳ Planned | Tracked in `.kiro/specs/dead-internet-museum/tasks.md` |

### Known gaps / honest limitations

- Some exhibits may still feel lightweight until all batch upgrades finish and are reviewed.
- Some image filenames and metadata titles have legacy naming inconsistencies (mapping has been corrected where found).
- Not every exhibit has been manually browser-tested complete in this session; build/typecheck have been run locally.
- Legacy statue exhibit folders may still exist (see task plan).

---

## ?? Ghost Messages

When you walk near a ghost in the museum, it whispers a different dead-technology message:

- "I kept dial-up hidden from everyone... the screech was my lullaby."
- "They buried Flash, but I still remember every click-to-play plugin."
- "I cached your old GeoCities page... under construction, forever."
- "I was the last friend online on AIM... BRB never came back."
- "I haunt the floppy disk... 1.44MB of secrets, still unread."
- "I saw the Blue Screen once... and it stared back."

---

## Interactive experience

### What makes it “Resurrection”

Dead Internet Museum doesn’t just describe dead platforms—it **recreates them** as interactive mini-apps inside a 3D haunted museum.

| Layer | Experience | Tech |
|---|---|---|
| **3D Museum** | Walkable haunted space, lighting, fog, ghosts, minimap, plaques | Three.js, WebGL |
| **Exhibit Prompt** | Context card: years, summary, why it died, replacement | DOM overlay in `main.ts` |
| **Interactive Exhibit** | Self-contained `entry.html` app-like recreation | HTML/CSS/JS per exhibit |
| **Return Loop** | Back to Museum without losing flow | `?skipIntro=1` |

### Example interaction flows (varies by exhibit)

- **Chat/messenger exhibits:** buddy lists, send/receive simulated messages, status changes.
- **Media/player exhibits:** play/pause, seek, playlists, volume, visualizers.
- **Social/feed exhibits:** post, like/comment/share, tabs/filters, profile actions.
- **Utility/OS/hardware exhibits:** simulated boot/connect/download/search/settings flows.
- **Game exhibits:** playable mini-games with score/state/reset.

---

## Controls

| Input | Action |
|---|---|
| **W / A / S / D** or **Arrow keys** | Move |
| **Mouse** (pointer lock) | Look around |
| **Click canvas** | Lock pointer / interact |
| **Click painting / tech object** | Open exhibit prompt |
| **Explore** | Open interactive exhibit page |
| **← Back to Museum** (in exhibit) | Return to museum with intro skipped |
| **Esc** | Release pointer lock |
| **Haunt / Dusk button** | Toggle atmosphere blend |
| **Walk near ghost** | Shows a unique ghost-specific tech-themed message (different per ghost) |
| **Click ghost** | Play horror sting |
| **Mobile left joystick** | Move |
| **Mobile right joystick** | Look |
| **`?skipIntro=1`** | Skip intro overlay |

---

## Architecture

### High-level flow

```text
Browser
  ├── index.html (canvas + Vite module entry)
  └── src/main.ts
        ├── loads public/metadata.json
        ├── buildGallery(...) from src/gallery.ts
        ├── createControls(...) from src/controls.ts
        ├── raycasts frames/tech/ghosts
        ├── shows Explore prompt
        └── opens exhibit: public/exhibits/<slug>/entry.html
              └── Back to Museum -> ../../index.html?skipIntro=1
```

### Key modules

| File | Responsibility |
|---|---|
| `src/main.ts` | App bootstrap, metadata loading, exhibit mapping, raycasting, prompt UI, day/night loop |
| `src/gallery.ts` | 3D room construction, colliders, frames, tech objects, decor, lights, proximity points |
| `src/controls.ts` | Intro overlay, pointer lock, keyboard/mouse/mobile movement, minimap, plaques |
| `src/frame.ts` | Painting frame mesh, lazy texture loading, captions |
| `src/image-fetcher.ts` | Image loading/cache/placeholder |
| `src/exhibit-viewer.ts` | Exhibit viewer/modal utilities (available in codebase) |
| `src/exhibit-types.ts` | Exhibit type definitions |
| `src/types.d.ts` | Shared types (`ArtworkMeta`, `Bounds`, `RectXZ`) |

### Public asset layout

| Path | Purpose |
|---|---|
| `public/metadata.json` | Painting metadata (file/title/author/year/description) |
| `public/images/` | Painting image files |
| `public/exhibits/` | Interactive exhibit pages (`<slug>/entry.html`) |
| `public/audio/` | Intro and ambience audio |
| `public/backgrounds/` | Intro haunted background |
| `public/models/`, `public/textures/` | 3D assets/textures |

---

## Repository layout

```text
.
├── .github/workflows/              # GitHub Actions deployment workflow(s)
├── .kiro/                          # Kiro specs, steering, hooks, agents
│   ├── agents/
│   │   └── exhibit-curator.md
│   ├── hooks/
│   │   ├── exhibit-review-on-save.json
│   │   ├── manifest-check-on-save.json
│   │   └── typecheck-on-save.json
│   ├── specs/dead-internet-museum/
│   │   ├── requirements.md
│   │   ├── design.md
│   │   └── tasks.md
│   └── steering/
│       ├── development-guidelines.md
│       └── kiro-development-process.md
├── public/
│   ├── audio/
│   ├── backgrounds/
│   ├── exhibits/                   # Interactive exhibit folders (entry.html)
│   ├── images/                     # Painting images
│   ├── models/
│   ├── textures/
│   └── metadata.json
├── scripts/                        # Utility/generation scripts
├── src/
│   ├── assets/
│   ├── controls.ts
│   ├── exhibit-types.ts
│   ├── exhibit-viewer.ts
│   ├── frame.ts
│   ├── gallery.ts
│   ├── image-fetcher.ts
│   ├── loaders.ts
│   ├── main.ts
│   ├── style.css
│   ├── types.d.ts
│   └── ui.ts
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## Prerequisites

| Tool | Recommended | Notes |
|---|---|---|
| Node.js | 18+ (LTS recommended) | Required for Vite/TypeScript tooling |
| npm | Comes with Node | Uses `package-lock.json` |
| Browser | Modern WebGL browser | Chrome/Firefox recommended |

No AWS account, no backend server, no API keys required for local run.

---

## Local development

```bash
git clone https://github.com/MariyamSeemab/Dead-Internet-Museum.git
cd Dead-Internet-Museum
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173/Dead-Internet-Museum/` because of the configured base path).

### Quick local sanity check

1. Intro loads and Enter works.
2. WASD/mouse movement works after pointer lock.
3. Clicking a painting opens an Explore prompt.
4. Explore opens an exhibit in a new tab.
5. Exhibit interactions work (buttons/inputs/tabs/flows).
6. **Back to Museum** returns to `index.html?skipIntro=1`.

---

## Tests / build checks

No automated unit/E2E test suite is currently configured in `package.json`. Current validation commands:

| Command | Purpose | Expected |
|---|---|---|
| `npm run typecheck` | TypeScript check (`tsc --noEmit`) | Pass |
| `npm run build` | Production build (`vite build`) | Pass (chunk-size warning may appear) |
| `npm run preview` | Preview production build locally | Serves built app |

Recommended before pushing:

```bash
npm run typecheck
npm run build
```

---

## Configuration & URLs

### Vite / hosting

`vite.config.ts` sets:

- `base: '/Dead-Internet-Museum/'` — required for GitHub Pages project-site paths.
- `assetsInclude` for 3D/model formats (`.obj`, `.mtl`, `.glb`, `.gltf`, `.hdr`, `.exr`).

### Useful URL params

| Param | Effect |
|---|---|
| `?skipIntro=1` | Skip haunted intro and enter museum directly |

### Exhibit back-link convention

- Exhibits in `public/exhibits/<slug>/entry.html` should use: `../../index.html?skipIntro=1`
- Exhibits directly in `public/exhibits/*.html` (e.g. `auto-exhibit.html`) should use: `../index.html?skipIntro=1`

---

## Deployment

### GitHub Pages

- Workflow files live in `.github/workflows/`.
- Manual deploy script exists: `npm run deploy` (builds + publishes `dist/` via `gh-pages`).

### Production build

```bash
npm run typecheck
npm run build
npm run preview
```

---

## Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| App loads blank on GitHub Pages/local preview path | Base path mismatch | Use `vite.config.ts` base `/Dead-Internet-Museum/`; open the correct base-prefixed URL |
| Clicking Explore does nothing / popup blocked | Browser blocked `window.open` | Allow popups for the site; click is user-initiated so it should usually work |
| Exhibit Back to Museum goes to wrong path | Wrong relative depth | Use `../../index.html?skipIntro=1` from `exhibits/<slug>/entry.html` |
| Intro audio doesn’t play immediately | Browser autoplay policy | Interact with the page (Enter/click) to start audio |
| Controls feel stuck | Pointer lock state | Press `Esc` to unlock, click canvas to relock |
| Mobile look/move not working | Touch controls not detected / viewport issue | Use mobile joysticks; refresh; ensure device width triggers mobile controls |
| Some exhibits feel static | Batch upgrade still pending or exhibit not yet enhanced | Check latest batch status / rerun exhibit upgrade pass for that file |

---

## How it was built with Kiro

This project includes Kiro workflow artifacts for planning, steering, quality checks, and agent-assisted implementation. The auditable in-repo trail is:

- **Traceability matrix:** [`docs/traceability.md`](docs/traceability.md) maps requirements to design, tasks, implementation files, and verification.
- **Verification evidence:** [`docs/verification.md`](docs/verification.md) records dated command results and pending manual smoke-test checks.
- **Process note:** [`.kiro/notes/devlog.md`](.kiro/notes/devlog.md) documents artifact scope and evidence limits.

### Kiro artifacts in this repo

| Area | Path | How it helped |
|---|---|---|
| **Requirements spec** | `.kiro/specs/dead-internet-museum/requirements.md` | Defined Resurrection goals, user flows, and acceptance criteria |
| **Design spec** | `.kiro/specs/dead-internet-museum/design.md` | Captured architecture and implementation decisions for museum + exhibits |
| **Task plan** | `.kiro/specs/dead-internet-museum/tasks.md` | Tracked work in ordered tasks and progress, with requirement traces |
| **Implementation plan** | `.kiro/specs/dead-internet-museum/implementation.md` | Tracked phased implementation, acceptance criteria, and verification |
| **Steering guidelines** | `.kiro/steering/development-guidelines.md` | Kept exhibit/UI implementation patterns consistent |
| **Process steering** | `.kiro/steering/kiro-development-process.md` | Maintained scope/discipline during hackathon iteration |
| **Hooks** | `.kiro/hooks/typecheck-on-save.json`, `exhibit-review-on-save.json`, `manifest-check-on-save.json` | Configured save-time checks/reviews during development |
| **Custom agent** | `.kiro/agents/exhibit-curator.md` | Specialized exhibit research/build workflow |
| **Traceability matrix** | `docs/traceability.md` | Makes requirement -> task -> file -> verification auditable |
| **Verification evidence** | `docs/verification.md` | Records command results and pending smoke-test evidence |

### How Kiro helped in practice

- **Spec-driven structure:** requirements -> design -> tasks define the intended work and acceptance criteria for the Resurrection category.
- **Consistency rules:** steering docs define exhibit/code conventions used across the codebase.
- **Configured automation:** hooks and the `exhibit-curator` agent are committed as workflow artifacts for typecheck, manifest checks, exhibit review, and exhibit authoring.
- **Batch/script assistance:** the repository also contains batch-generation/helper scripts in `scripts/` (for example `create-remaining-exhibits.ps1`, `generate-exhibits-batch.ps1`, `download_images.py`, `copy_images.ps1`) for exhibit and asset generation/management.
- **Auditable trail:** traceability and verification docs map requirements, tasks, implementation files, and validation.

---

## Content & data format

### Painting metadata (`public/metadata.json`)

Example:

```json
{
  "file": "001_geocities.jpg",
  "title": "Geocities Homepage",
  "author": "1994-2009 • Click to Explore!"
}
```

Type definition (`src/types.d.ts`):

```ts
export type ArtworkMeta = {
  file: string;
  title?: string;
  author?: string;
  year?: string;
  description?: string;
};
```

### Exhibit convention

- Folder: `public/exhibits/<slug>/`
- Main file: `entry.html`
- Optional: additional exhibit assets/data/scripts/styles (self-contained preferred)
- Back link: `../../index.html?skipIntro=1`

---

## Current status / known gaps

Tracked in detail in `.kiro/specs/dead-internet-museum/tasks.md` and [`docs/verification.md`](docs/verification.md). Notable items:

- [x] Add `scripts/validate-exhibits.mjs` and `validate:exhibits` npm script
- [x] Chain build pipeline: `tsc --noEmit && npm run validate:exhibits && vite build`
- [x] Replace source-defined tech manifest placeholders and extend validation to `techExhibitMap`/`exhibitMap` (Task 6.3)
- [ ] Run manual browser smoke tests and add screenshots/GIFs in `docs/media/` (record in `docs/verification.md`)
- [ ] Add final blog/YouTube links for submission polish

---

## Third-party notices

Main dependencies (see `package.json` for exact versions):

| Package | Purpose | License |
|---|---|---|
| `three` | 3D rendering / WebGL scene | MIT |
| `troika-three-text` | 3D text rendering utilities | MIT |
| `vite` | Dev server/build tool | MIT |
| `typescript` | Type checking | Apache-2.0 |
| `gh-pages` | GitHub Pages deployment helper | MIT |

Third-party platform names/logos/references (Geocities, AIM, MySpace, etc.) belong to their respective owners and are used for historical/educational context.

---

## Credits & Attribution

- **Third-party platform names/logos/references:** Belong to their respective owners; used for historical/educational context.
- **Audio/assets:** Verify individual licenses before reuse (especially `public/audio/`).

## License

MIT License. See [LICENSE](./LICENSE).
