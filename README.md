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

| | |
|---|---|
| **Live Demo** | [mariyamseemab.github.io/Dead-Internet-Museum](https://mariyamseemab.github.io/Dead-Internet-Museum/) |
| **Demo Video** | [YouTube walkthrough](https://youtu.be/VCe_v_sLLlU?si=3DfRiBYqmqvhU3h5) |
| **Blog** | [AWS Builder post](https://builder.aws.com/content/3N0u0qRIkwrF1phygHYpNXBeg6e/i-turned-the-dead-internet-into-a-haunted-3d-museum-you-can-actually-explore) |
| **Status** | Core museum playable and deployed; exhibit interactivity is actively being upgraded in batches |
| **Run locally** | `npm install && npm run dev` |
| **Build check** | `npm run typecheck && npm run build` |

`#Kiroween` `#Kiroween2026` `#Resurrection` `#Kiro` `#KiroAI` `#SpecDrivenDevelopment` `#ThreeJS` `#WebGL` `#TypeScript` `#Vite` `#InteractiveMuseum` `#DeadInternet` `#Hackathon`

---

## Quick Navigation

<details open>
<summary><b>Jump to a section</b></summary>

| Area | Links |
|---|---|
| **Start here** | [Project at a Glance](#project-at-a-glance) · [Try It Live](#try-it-live) · [Screenshots / Media](#screenshots--media) |
| **Folder structure** | [Folder-by-Folder Structure](#folder-by-folder-structure) · [`.github/`](#github---ci-and-deployment) · [`.kiro/`](#kiro---kiro-workflow-artifacts) · [`docs/`](#docs---documentation-media-and-evidence) · [`public/`](#public---static-assets-served-as-is) · [`scripts/`](#scripts---utility-and-validation-scripts) · [`src/`](#src---application-source-code) · [Root files](#root-files) |
| **How it works** | [Architecture](#architecture) · [Interactive Experience](#interactive-experience) · [Controls](#controls) · [Ghost Messages](#-ghost-messages) |
| **Dev workflow** | [Prerequisites](#prerequisites) · [Local Development](#local-development) · [Tests / Build Checks](#tests--build-checks) · [Configuration & URLs](#configuration--urls) · [Deployment](#deployment) |
| **Kiro & quality** | [Kiro Workflow Artifacts](#kiro--kiro-workflow-artifacts-top-level) · [Feature Status](#feature-status) · [Troubleshooting](#troubleshooting) |
| **Reference** | [Content & Data Format](#content--data-format) · [Current Status / Known Gaps](#current-status--known-gaps) · [Third-party Notices](#third-party-notices) · [License](#license) |

</details>

---

## Project at a Glance

| Category | Details |
|---|---|
| **App type** | Browser-based 3D haunted museum (WebGL) |
| **Frontend stack** | Three.js, TypeScript, Vite, troika-three-text |
| **Core scene** | 4-room museum with paintings, retro tech objects, ghosts, minimap, day/night haunt mode |
| **Exhibits** | `131` exhibit folders in `public/exhibits/` (each typically with `entry.html`) |
| **Painting images** | `100` image files in `public/images/` |
| **Metadata** | `public/metadata.json` drives painting frames/titles/descriptions |
| **Audio** | Intro + ambience audio in `public/audio/` |
| **Validation** | `npm run validate:exhibits` checks exhibit integrity; chained into `npm run build` |
| **Deployment** | GitHub Pages via `.github/workflows/deploy.yml` and `npm run deploy` |
| **Kiro artifacts** | Specs, steering, hooks, custom agent, prompts, notes in `.kiro/` |

<details>
<summary><b>Key npm scripts</b></summary>

| Command | What it does |
|---|---|
| `npm run dev` | Start Vite dev server |
| `npm run typecheck` | Run `tsc --noEmit` |
| `npm run validate:exhibits` | Run `scripts/validate-exhibits.mjs` |
| `npm run build` | Typecheck + validate exhibits + Vite production build |
| `npm run preview` | Preview production build on port `5173` |
| `npm run deploy` | Build and publish `dist/` with `gh-pages` |

</details>

---

## Folder-by-Folder Structure

> This section is the map of the repository. Each top-level folder is broken down by purpose, key files, and how it fits into the app.

### Top-level overview

```text
Dead-Internet-Museum/
├── .github/                 # GitHub Actions workflows (Pages deploy)
├── .kiro/                   # Kiro specs, steering, hooks, agent, prompts, notes
├── dist/                    # Build output (generated)
├── docs/                    # Documentation, media, traceability, verification, planning notes
├── node_modules/            # Installed dependencies (generated)
├── public/                  # Static assets served by Vite (images, exhibits, audio, metadata)
├── scripts/                 # Utility and validation scripts
├── src/                     # TypeScript source for the 3D museum app
├── .gitignore
├── index.html               # App HTML shell + loading screen
├── LICENSE
├── package-lock.json
├── package.json
├── README.md
├── tsconfig.json
└── vite.config.ts
```

### Folder map

| Folder | Purpose | Key contents | When to touch it |
|---|---|---|---|
| [`.github/`](#github---ci-and-deployment) | CI/CD automation | `workflows/deploy.yml` | Change GitHub Pages deployment behavior |
| [`.kiro/`](#kiro---kiro-workflow-artifacts) | Kiro workflow artifacts | specs, steering, hooks, agent, prompts, notes | Update requirements/design/tasks/rules/hooks |
| [`docs/`](#docs---documentation-media-and-evidence) | Human docs & evidence | media, traceability, verification, planning docs | Add screenshots, evidence, planning/reference docs |
| [`public/`](#public---static-assets-served-as-is) | Static runtime assets | `exhibits/`, `images/`, `audio/`, `metadata.json` | Add/edit exhibits, images, audio, metadata |
| [`scripts/`](#scripts---utility-and-validation-scripts) | Automation utilities | validation + generation/copy scripts | Validate exhibits or run helper scripts |
| [`src/`](#src---application-source-code) | App source code | `main.ts`, `gallery.ts`, `controls.ts`, etc. | Change museum behavior, UI, rendering, mapping |
| [Root files](#root-files) | Project config & entry | `index.html`, `package.json`, `vite.config.ts` | Build config, dependencies, app shell |

---

### `.github/` - CI and deployment

<details open>
<summary><b>Open folder details</b></summary>

**Purpose:** Contains GitHub Actions workflow(s) for building and deploying the site.

```text
.github/
└── workflows/
    └── deploy.yml
```

| File | Role | Notes |
|---|---|---|
| `workflows/deploy.yml` | GitHub Pages deploy pipeline | Triggers on push to `main` and manual dispatch; runs `npm ci`, `npm run build`, uploads `dist/`, deploys Pages |

**What the deploy workflow does:**
1. Checks out the repo.
2. Sets up Node.js 20 with npm cache.
3. Installs dependencies with `npm ci`.
4. Builds with `npm run build` (typecheck + exhibit validation + Vite build).
5. Uploads `dist/` as Pages artifact and deploys.

</details>

---

### `.kiro/` - Kiro workflow artifacts

<details open>
<summary><b>Open folder details</b></summary>

**Purpose:** Stores Kiro workflow artifacts used to plan, guide, review, and scale development. These are committed artifacts/documentation of workflow, not automatic proof of every execution.

```text
.kiro/
├── agents/
│   └── exhibit-curator.md
├── hooks/
│   ├── exhibit-review-on-save.json
│   ├── manifest-check-on-save.json
│   └── typecheck-on-save.json
├── notes/
│   └── devlog.md
├── prompts/
│   └── prompt-templates.md
├── specs/
│   └── dead-internet-museum/
│       ├── design.md
│       ├── implementation.md
│       ├── requirements.md
│       └── tasks.md
└── steering/
    ├── development-guidelines.md
    └── kiro-development-process.md
```

| Subfolder | Purpose | Key files |
|---|---|---|
| `agents/` | Custom Kiro agent definitions | `exhibit-curator.md` - research/build/wire/verify exhibit workflow |
| `hooks/` | Save-time hook configs | typecheck on TS save, exhibit review on exhibit HTML save, manifest/mapping check on manifest/main save |
| `notes/` | Process notes | `devlog.md` |
| `prompts/` | Reusable prompt templates | `prompt-templates.md` |
| `specs/dead-internet-museum/` | Spec-driven artifacts | `requirements.md`, `design.md`, `tasks.md`, `implementation.md` |
| `steering/` | Project rules/guidelines | development guidelines + Kiro process/scope rules |

> For full hook/agent/spec details, see [Kiro — Kiro Workflow Artifacts (Top-Level)](#kiro--kiro-workflow-artifacts-top-level).

</details>

---

### `docs/` - Documentation, media, and evidence

<details open>
<summary><b>Open folder details</b></summary>

**Purpose:** Project documentation, submission/evidence artifacts, and planning/reference notes.

```text
docs/
├── media/
│   ├── .gitkeep
│   ├── README.md
│   ├── back-to-museum.png
│   ├── dusk-mode.png
│   ├── exhibit-interactive.png
│   ├── exhibit-prompt.png
│   ├── mobile-controls.png
│   └── museum-haunt.png
├── BUILD_EXHIBITS_8_TO_18.md
├── CREATE_ALL_100_EXHIBITS.md
├── CREATE_FINAL_EXHIBITS_BATCH.txt
├── CREATE_REMAINING_EXHIBITS.md
├── DEAD_INTERNET_MUSEUM.md
├── EXHIBITS_SUMMARY.md
├── FINAL_EXHIBITS_UPDATE.md
├── FINAL_STATUS_AND_NEXT_STEPS.md
├── IMAGE-DOWNLOAD-LINKS.md
├── traceability.md
└── verification.md
```

| Path | Purpose |
|---|---|
| `media/` | Screenshots/media assets used by README or submission materials |
| `traceability.md` | Requirement -> design -> task -> implementation -> verification mapping |
| `verification.md` | Dated command results and manual smoke-test checklist/evidence |
| `DEAD_INTERNET_MUSEUM.md` | Project overview/reference document |
| `EXHIBITS_SUMMARY.md` | Exhibit inventory/summary notes |
| `FINAL_STATUS_AND_NEXT_STEPS.md` | Status snapshot / next steps notes |
| `IMAGE-DOWNLOAD-LINKS.md` | Image sourcing/reference links |
| `BUILD_EXHIBITS_8_TO_18.md`, `CREATE_*` docs | Historical planning/generation notes for exhibit batches |

</details>

---

### `public/` - Static assets served as-is

<details open>
<summary><b>Open folder details</b></summary>

**Purpose:** Everything here is served statically by Vite. This is where exhibit pages, painting images, audio, and metadata live.

```text
public/
├── audio/
│   ├── nastelbom-halloween-halloween-music-623739.mp3
│   └── placidplace-sinister-sound-effects-375770.mp3
├── backgrounds/
│   └── haunted-house-3d.html
├── exhibits/
│   ├── <exhibit-slug>/
│   │   └── entry.html
│   ├── ...
│   ├── auto-exhibit.html
│   └── template/
├── images/
│   ├── 001_geocities.jpg
│   ├── ...
│   └── 100_ustream_classic.jpg
└── metadata.json
```

#### `public/` subfolder breakdown

| Subfolder | What it contains | Used by | Notes |
|---|---|---|---|
| `audio/` | Intro/ambience/sting audio files | `src/main.ts` / audio setup | Browser autoplay requires user interaction |
| `backgrounds/` | Intro/background HTML assets | Intro/loading experience | `haunted-house-3d.html` present |
| `exhibits/` | Interactive exhibit recreations | Opened from museum prompt via `window.open` | **131 directories**; most contain `entry.html`; also includes `auto-exhibit.html` and `template/` |
| `images/` | Painting/artwork image files | `metadata.json` + `src/frame.ts`/`image-fetcher.ts` | **100 files** currently |
| `metadata.json` | Painting metadata records | `src/main.ts` loads it at runtime | Drives frame titles/descriptions/mapping inputs |

<details>
<summary><b>Exhibit folder convention</b></summary>

| Item | Convention |
|---|---|
| Folder path | `public/exhibits/<slug>/` |
| Main entry | `entry.html` |
| Back link from `entry.html` | `../../index.html?skipIntro=1` |
| Back link from `public/exhibits/*.html` | `../index.html?skipIntro=1` |
| Preferred style | Self-contained HTML/CSS/JS, iframe-safe, responsive |

</details>

<details>
<summary><b>Public asset quick counts (current workspace)</b></summary>

| Path | Count |
|---|---|
| `public/exhibits/` directories | 131 |
| `public/images/` files | 100 |
| `public/audio/` files | 2 |
| `public/backgrounds/` files | 1 |

</details>

</details>

---

### `scripts/` - Utility and validation scripts

<details open>
<summary><b>Open folder details</b></summary>

**Purpose:** Helper scripts for validation, exhibit generation, and asset management.

```text
scripts/
├── copy_images.ps1
├── create-remaining-exhibits.ps1
├── download_images.py
├── generate-exhibits-batch.ps1
└── validate-exhibits.mjs
```

| Script | Type | Purpose | Typical use |
|---|---|---|---|
| `validate-exhibits.mjs` | Node.js (ESM) | Validates exhibit integrity/mapping expectations | `npm run validate:exhibits` / part of build |
| `generate-exhibits-batch.ps1` | PowerShell | Batch exhibit generation/helper workflow | Manual batch creation/updates |
| `create-remaining-exhibits.ps1` | PowerShell | Creates remaining exhibits in bulk | Manual exhibit scaffolding |
| `download_images.py` | Python | Downloads image assets | Manual asset acquisition |
| `copy_images.ps1` | PowerShell | Copies/organizes image assets | Manual asset management |

> **Note:** Some scripts are workflow helpers and may assume specific local inputs or manual review. Treat them as developer utilities, not guaranteed one-click pipelines for every environment.

</details>

---

### `src/` - Application source code

<details open>
<summary><b>Open folder details</b></summary>

**Purpose:** Main TypeScript source for the 3D museum, controls, exhibit wiring, and UI behavior.

```text
src/
├── assets/
│   ├── icon.svg
│   ├── placeholder.png
│   └── typescript.svg
├── controls.ts
├── exhibit-types.ts
├── exhibit-viewer.ts
├── frame.ts
├── gallery.ts
├── image-fetcher.ts
├── main.ts
└── types.d.ts
```

| File / Folder | Responsibility | Touch when... |
|---|---|---|
| `main.ts` | App bootstrap, metadata loading, exhibit mapping, raycasting, prompt UI, day/night loop, audio wiring | Changing core flow, mappings, interactions, overlays |
| `gallery.ts` | Builds 3D rooms, walls/colliders, frames, decor, lights, ghosts, proximity points | Changing museum layout/visuals/collision/proximity |
| `controls.ts` | Intro overlay, pointer lock, keyboard/mouse/mobile movement, minimap, plaques | Changing movement/controls/UI overlays |
| `frame.ts` | Painting frame mesh, lazy texture loading, captions | Changing frame look/behavior/texture loading |
| `image-fetcher.ts` | Image loading/cache/placeholder handling | Changing image loading/caching/fallbacks |
| `exhibit-viewer.ts` | Exhibit viewer/modal utilities (present in codebase) | Changing viewer/modal behavior |
| `exhibit-types.ts` | Exhibit-related type definitions | Changing exhibit data shapes/types |
| `types.d.ts` | Shared types (`ArtworkMeta`, `Bounds`, `RectXZ`) | Changing shared type contracts |
| `assets/` | Local static assets imported/bundled by source | Adding/updating local app assets |

</details>

---

### Root files

<details open>
<summary><b>Open folder details</b></summary>

| File | Purpose | Notes |
|---|---|---|
| `index.html` | App shell and loading screen | Mounts `#scene` canvas and loads `/src/main.ts` |
| `package.json` | Scripts and dependencies | Build chains typecheck + exhibit validation + Vite build |
| `package-lock.json` | Locked dependency graph | npm lockfile |
| `tsconfig.json` | TypeScript compiler configuration | Used by `npm run typecheck` / build |
| `vite.config.ts` | Vite config | Sets `base: '/Dead-Internet-Museum/'` and 3D asset includes |
| `.gitignore` | Git ignore rules | Ignores `node_modules`, `dist`, logs, editor files, etc. |
| `LICENSE` | MIT license | Project license |
| `README.md` | You are here | Project documentation and folder map |

</details>

---

## .kiro — Kiro Workflow Artifacts (Top-Level)

> The `.kiro/` directory is committed at the top level of the repo and contains Kiro workflow artifacts (specs, steering rules, hooks, and a custom agent) used to plan, guide, review, and scale the Dead Internet Museum. These artifacts document intended workflow; they are not, by themselves, proof of every execution.

### Directory map

```text
.kiro/
├── agents/
│   └── exhibit-curator.md                 # Custom agent: research + build + wire + verify an exhibit
├── hooks/
│   ├── exhibit-review-on-save.json        # PostFileSave agent review for exhibit HTML files
│   ├── manifest-check-on-save.json        # PostFileSave agent check for manifest/metadata integrity
│   └── typecheck-on-save.json             # PostFileSave command: npm run typecheck
├── notes/
│   └── devlog.md                          # Factual process/audit notes
├── prompts/
│   └── prompt-templates.md                # Reusable prompt templates
├── specs/
│   └── dead-internet-museum/
│       ├── requirements.md                # Requirements / acceptance criteria
│       ├── design.md                      # Architecture and design decisions
│       ├── tasks.md                       # Task plan and progress tracking
│       └── implementation.md              # Implementation plan / verification checklist
└── steering/
    ├── development-guidelines.md          # TypeScript/Three.js/exhibit/haunted-theme rules
    └── kiro-development-process.md        # Scope rules + Kiro feature workflow
```

### What each layer does

| Layer | Path | What it contains | How it was used in this project |
|---|---|---|---|
| **Specs** | `.kiro/specs/dead-internet-museum/requirements.md` | Numbered requirements and acceptance criteria | Defined what "done" means: 3D museum, exhibit mapping, interactive resurrection, haunted theme |
| **Specs** | `.kiro/specs/dead-internet-museum/design.md` | Design/architecture decisions | Guided module boundaries (`main/gallery/controls/frame`), exhibit flow, and implementation choices |
| **Specs** | `.kiro/specs/dead-internet-museum/tasks.md` | Task breakdown with progress/status | Tracked implementation work and known gaps; links tasks to requirements |
| **Specs** | `.kiro/specs/dead-internet-museum/implementation.md` | Implementation phases/checklist | Tracks museum core, exhibit upgrades, validation, and docs |
| **Steering** | `.kiro/steering/development-guidelines.md` | TS strictness, Three.js perf/disposal, exhibit authoring rules, haunted theme palette, pre-commit checks | Kept code/exhibits consistent across many files and agents |
| **Steering** | `.kiro/steering/kiro-development-process.md` | Scope rules (dead internet tech only), Kiro feature workflow, exhibit-add workflow, key files | Prevented scope drift and enforced spec-first changes |
| **Hook** | `.kiro/hooks/typecheck-on-save.json` | `PostFileSave` on `src/**/*.ts` -> runs `npm run typecheck` (120s timeout) | Fast feedback on TS regressions while editing source |
| **Hook** | `.kiro/hooks/exhibit-review-on-save.json` | `PostFileSave` on `public/exhibits/**/*.html` -> agent review against exhibit rules | Checks self-contained HTML, era-accurate UI, real interaction, iframe/mobile compatibility, no copyrighted audio, mapping/manifest accuracy |
| **Hook** | `.kiro/hooks/manifest-check-on-save.json` | `PostFileSave` on `src/main.ts` or `public/metadata.json` -> agent integrity check | Checks painting->folder mapping, manifest id/folder match, valid years, no placeholders, entry file exists |
| **Custom agent** | `.kiro/agents/exhibit-curator.md` | Kiro custom agent configuration with read/write/shell/web tools | Defines a workflow for researching facts, building a self-contained exhibit `entry.html`, wiring mappings, and running typecheck |
| **Process note** | `.kiro/notes/devlog.md` | Kiro workflow and process notes | Documents the Kiro workflow artifacts and how to audit the spec-to-implementation trail |
| **Prompt templates** | `.kiro/prompts/prompt-templates.md` | Reusable prompt templates for exhibit fixes, batch upgrades, and docs | Supports consistent Kiro-assisted development workflows |

### Traceability & verification

- **Traceability matrix:** [`docs/traceability.md`](docs/traceability.md) maps Requirement -> Design -> Task -> Implementation files -> Verification -> Evidence.
- **Verification evidence:** [`docs/verification.md`](docs/verification.md) records dated command results and a pending manual browser smoke-test checklist.
- **Kiro process note:** [`.kiro/notes/devlog.md`](.kiro/notes/devlog.md) documents the Kiro workflow artifacts and process notes.

Example path: **Req 7 (Exhibit integrity)** -> `design.md` "Exhibit integrity check" -> `tasks.md` 7.1/7.2 -> `scripts/validate-exhibits.mjs`, `package.json` -> `npm run validate:exhibits` -> recorded in `docs/verification.md`.

<details>
<summary><b>Hook details (actual config)</b></summary>

#### `typecheck-on-save.json` - command hook
- **Trigger:** `PostFileSave`
- **Matcher:** `src[\\/].*\.ts$`
- **Action:** command `npm run typecheck`
- **Timeout:** 120s
- **Purpose:** catch TypeScript errors immediately after source edits.

#### `exhibit-review-on-save.json` - agent hook
- **Trigger:** `PostFileSave`
- **Matcher:** `public[\\/]exhibits[\\/].*\.html$`
- **Action:** agent review against `.kiro/steering/development-guidelines.md`
- **Checks:** self-contained inline CSS/JS, no external scripts; authentic platform look; at least one real core interaction; iframe/mobile safe; no copyrighted audio; mapped in `customExhibitFolders`/`techExhibitMap`; manifest facts accurate.

#### `manifest-check-on-save.json` - agent hook
- **Trigger:** `PostFileSave`
- **Matcher:** `(src[\\/]main\.ts|public[\\/]metadata\.json)$`
- **Action:** agent verification against Requirement 6
- **Checks:** every painting resolves to a folder; manifest id equals folder; `yearsActive[0] <= yearsActive[1] <= 2026`; no placeholder text ("Coming soon"); referenced `entry.html` exists.

</details>

<details>
<summary><b>Custom agent: <code>exhibit-curator</code></b></summary>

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

## Try It Live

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

**Demo video:** [Watch on YouTube](https://youtu.be/VCe_v_sLLlU?si=3DfRiBYqmqvhU3h5)  
**Blog post:** [Read on AWS Builder Center](https://builder.aws.com/content/3N0u0qRIkwrF1phygHYpNXBeg6e/i-turned-the-dead-internet-into-a-haunted-3d-museum-you-can-actually-explore)

| Landing Page | Museum (Haunt Mode) | Museum (Dusk Mode) |
|---|---|---|
| ![Landing page](imgs/landing_page.PNG) | ![Museum haunt mode](imgs/museum_haunt%20mode.PNG) | ![Museum dusk mode](imgs/museum_duskmode.PNG) |

| Explore Prompt | Interactive Exhibit | Gallery Map |
|---|---|---|
| ![Explore option](imgs/exploring_optio.PNG) | ![Picture working](imgs/picture_working.PNG) | ![Gallery map](imgs/gallery_map.PNG) |

| WASD Controls | Ghost Message |
|---|---|
| ![WASD controls](imgs/wasd%20control.PNG) | ![Ghost message](imgs/ghost_message.PNG) |

<details>
<summary><b>Media checklist</b></summary>

- [x] Add screenshots from `imgs/`
- [x] Add YouTube demo URL
- [x] Add blog URL: [AWS Builder blog post](https://builder.aws.com/content/3N0u0qRIkwrF1phygHYpNXBeg6e/i-turned-the-dead-internet-into-a-haunted-3d-museum-you-can-actually-explore)
- [ ] Add 30–60s gameplay GIF near top of README

</details>

---

## Feature Status

Status reflects what is currently implemented in the repo. "Verified locally" means checked by local code inspection/build/typecheck in this workspace; "In progress" means active batch upgrades are underway.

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
| Exhibit library in `public/exhibits/` | ✅ Implemented | 131 exhibit folders + `auto-exhibit.html` + `template/` |
| Mapping fixes for metadata 75–99 | ✅ Implemented (local) | Rewired to matching interactive exhibits; added back links |
| complete "app-like" upgrades across all exhibits | 🚧 In progress | Batch upgrades ongoing; review before calling any single exhibit final |
| Exhibit validation script/pipeline (`validate:exhibits`) | ✅ Implemented | `scripts/validate-exhibits.mjs`; chained in `npm run build` |

### Known gaps / honest limitations

- Some exhibits may still feel lightweight until all batch upgrades finish and are reviewed.
- Some image filenames and metadata titles have legacy naming inconsistencies (mapping has been corrected where found).
- Not every exhibit has been manually browser-tested end-to-end in this session; build/typecheck have been run locally.
- Legacy/statue-era artifact cleanup may still be tracked in specs/tasks.

---

## 👻 Ghost Messages

When you walk near a ghost in the museum, it whispers a different dead-technology message:

- "I kept dial-up hidden from everyone... the screech was my lullaby."
- "They buried Flash, but I still remember every click-to-play plugin."
- "I cached your old GeoCities page... under construction, forever."
- "I was the last friend online on AIM... BRB never came back."
- "I haunt the floppy disk... 1.44MB of secrets, still unread."
- "I saw the Blue Screen once... and it stared back."

---

## Interactive Experience

### What makes it "Resurrection"

Dead Internet Museum doesn't just describe dead platforms—it **recreates them** as interactive mini-apps inside a 3D haunted museum.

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
| **Walk near ghost** | Shows a unique ghost-specific tech-themed message |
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

### Runtime asset layout

| Path | Purpose |
|---|---|
| `public/metadata.json` | Painting metadata (file/title/author/year/description) |
| `public/images/` | Painting image files |
| `public/exhibits/` | Interactive exhibit pages (`<slug>/entry.html`) |
| `public/audio/` | Intro and ambience audio |
| `public/backgrounds/` | Intro haunted background |
| `index.html` | App shell/loading screen; loads `src/main.ts` |

---

## Prerequisites

| Tool | Recommended | Notes |
|---|---|---|
| Node.js | 18+ (LTS recommended) | Required for Vite/TypeScript tooling |
| npm | Comes with Node | Uses `package-lock.json` |
| Browser | Modern WebGL browser | Chrome/Firefox recommended |

No AWS account, no backend server, no API keys required for local run.

---

## Local Development

```bash
git clone https://github.com/MariyamSeemab/Dead-Internet-Museum.git
cd Dead-Internet-Museum
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173/Dead-Internet-Museum/` because of the configured base path).

<details>
<summary><b>Quick local sanity check</b></summary>

1. Intro loads and Enter works.
2. WASD/mouse movement works after pointer lock.
3. Clicking a painting opens an Explore prompt.
4. Explore opens an exhibit in a new tab.
5. Exhibit interactions work (buttons/inputs/tabs/flows).
6. **Back to Museum** returns to `index.html?skipIntro=1`.

</details>

---

## Tests / Build Checks

No automated unit/E2E test suite is currently configured in `package.json`. Current validation commands:

| Command | Purpose | Expected |
|---|---|---|
| `npm run typecheck` | TypeScript check (`tsc --noEmit`) | Pass |
| `npm run validate:exhibits` | Exhibit integrity/mapping validation | Pass |
| `npm run build` | Typecheck + validate exhibits + production build | Pass (chunk-size warning may appear) |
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

- Workflow file: `.github/workflows/deploy.yml`
- Triggers: push to `main` or manual `workflow_dispatch`
- Build command in CI: `npm run build`
- Manual deploy script exists: `npm run deploy` (builds + publishes `dist/` via `gh-pages`)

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
| Build fails on exhibit validation | Missing/invalid exhibit mapping or manifest issue | Run `npm run validate:exhibits` and follow script output; check `src/main.ts`, `public/metadata.json`, and exhibit folders |

---

## How it was built with Kiro

This project includes Kiro workflow artifacts for planning, steering, quality checks, and agent-assisted implementation. The auditable in-repo trail is:

- **Traceability matrix:** [`docs/traceability.md`](docs/traceability.md) maps requirements to design, tasks, implementation files, and verification.
- **Verification evidence:** [`docs/verification.md`](docs/verification.md) records dated command results and pending manual smoke-test checks.
- **Process note:** [`.kiro/notes/devlog.md`](.kiro/notes/devlog.md) documents artifact scope and evidence limits.

<details>
<summary><b>Kiro artifacts in this repo</b></summary>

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

</details>

---

## Content & Data Format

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

## Current Status / Known Gaps

Tracked in detail in `.kiro/specs/dead-internet-museum/tasks.md` and [`docs/verification.md`](docs/verification.md). Notable items:

- [x] Add `scripts/validate-exhibits.mjs` and `validate:exhibits` npm script
- [x] Chain build pipeline: `tsc --noEmit && npm run validate:exhibits && vite build`
- [x] Replace source-defined tech manifest placeholders and extend validation to `techExhibitMap`/`exhibitMap` (Task 6.3)
- [ ] Run manual browser smoke tests and add screenshots/GIFs in `docs/media/` (record in `docs/verification.md`)
- [x] Add final blog/YouTube links for submission polish ([YouTube](https://youtu.be/VCe_v_sLLlU?si=3DfRiBYqmqvhU3h5) · [Blog](https://builder.aws.com/content/3N0u0qRIkwrF1phygHYpNXBeg6e/i-turned-the-dead-internet-into-a-haunted-3d-museum-you-can-actually-explore))

---

## Third-party Notices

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
