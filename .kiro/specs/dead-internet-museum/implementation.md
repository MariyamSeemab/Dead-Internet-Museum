# Dead Internet Museum — Implementation Plan

## Overview

This plan tracks implementation work for the Dead Internet Museum, guided by the Kiro artifacts in `.kiro/` (specs, steering, hooks, and agents).

**Status**
- `[x]` Complete
- `[~]` In progress
- `[ ]` Pending

---

## 1. Kiro Workflow Setup

- [x] Add specs: `requirements.md`, `design.md`, `tasks.md`
- [x] Add steering: `development-guidelines.md`, `kiro-development-process.md`
- [x] Add hooks: `typecheck-on-save.json`, `manifest-check-on-save.json`, `exhibit-review-on-save.json`
- [x] Add custom agent: `exhibit-curator.md`
- [x] Add prompt templates: `.kiro/prompts/prompt-templates.md`

**Acceptance criteria:** Kiro workflow artifacts are committed and reflect project rules.

---

## 2. Museum Foundation

- [x] Vite + TypeScript + Three.js app scaffold
- [x] GitHub Pages base path configured in `vite.config.ts`
- [x] Four-room haunted museum layout with colliders
- [x] First-person controls (WASD/mouse, pointer lock)
- [x] Mobile touch joysticks
- [x] Minimap and proximity plaques
- [x] Haunt/Dusk atmosphere toggle
- [x] Lazy-loaded painting frames from `public/metadata.json`
- [x] Interactive tech objects (CRT, dial-up modem, desktop PC, router, floppy disk)

**Acceptance criteria:** User can enter the museum, move around, and interact with paintings/tech objects.

**Verification:** `npm run dev`, manual smoke test.

---

## 3. Exhibit Flow

- [x] Click painting/tech object shows Explore prompt
- [x] Explore opens correct `public/exhibits/<slug>/entry.html`
- [x] Back to Museum returns via `?skipIntro=1`
- [x] Fixed metadata/exhibit mapping issues (including 75–99 remap)
- [x] Fixed `auto-exhibit.html` back-link depth
- [x] Added missing Back to Museum links on moved exhibits

**Acceptance criteria:** Mapped exhibits open correctly and return to the museum.

**Verification:** Click representative paintings/tech objects; confirm correct exhibit and return flow.

---

## 4. Interactive Exhibit Upgrades

- [x] Inventory `public/exhibits/*/entry.html`
- [x] Split upgrades into 15 batches
- [x] Run 15 background subagents with file ownership boundaries
- [x] Collect per-batch completion reports
- [x] Run post-upgrade `npm run typecheck` and `npm run build`

**Acceptance criteria:** Exhibits provide interactive, app-like flows (not static memorial pages only), remain self-contained, and keep Back to Museum navigation.

**Verification:** Batch reports, `npm run typecheck`, `npm run build`, browser smoke tests.

---

## 5. Quality & Validation

- [x] `npm run typecheck` passes
- [x] `npm run build` passes
- [x] Add `scripts/validate-exhibits.mjs`
- [x] Add `npm run validate:exhibits`
- [x] Chain build: `typecheck && validate:exhibits && vite build`
- [ ] Manual browser smoke test across representative exhibits
- [ ] Fix any regressions found during smoke testing

**Acceptance criteria:** Broken mappings/manifests fail validation; representative exhibits work in browser.

---

## 6. Documentation & Submission

- [x] README with setup, controls, architecture, deployment, troubleshooting
- [x] Prominent `.kiro/` section in README
- [x] Blog/YouTube placeholders in README
- [x] Relevant hashtags in README
- [x] Prompt templates and implementation plan in `.kiro/`
- [x] Add requirement-to-implementation traceability matrix (`docs/traceability.md`)
- [x] Add verification evidence record (`docs/verification.md`) and Kiro process note (`.kiro/notes/devlog.md`)
- [ ] Add screenshots/GIFs in `docs/media/`
- [ ] Complete manual browser smoke tests and record evidence in `docs/verification.md`
- [ ] Add final blog and YouTube URLs

**Acceptance criteria:** Repo is understandable and judge-ready, with an auditable spec-to-implementation trail and recorded verification evidence.

---

## Verification Commands

```bash
npm run typecheck
npm run build
npm run dev
```