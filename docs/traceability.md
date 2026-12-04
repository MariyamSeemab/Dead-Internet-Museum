# Spec-to-Implementation Traceability

This matrix maps Dead Internet Museum requirements to design, tasks, implementation files, and verification evidence. It is the project-internal traceability trail; it does not rely on Git history.

## Baseline

- Repository baseline snapshot: `88e88e0 Initial Dead Internet Museum project` (single commit in this workspace).
- Traceability below reflects the current repository state and the spec/task artifacts in `.kiro/specs/dead-internet-museum/`.

## Requirement Matrix

| Req | Requirement | Design | Task(s) | Primary implementation / artifacts | Verification | Status | Evidence |
|---|---|---|---|---|---|---|---|
| 1.1 | Haunted intro scene with music on load | `design.md` §Components/controls | `tasks.md` 1.1, 1.3 | `src/controls.ts`, `public/backgrounds/haunted-house-3d.html`, `public/audio/*` | Manual browser smoke test (pending); code review of intro overlay/audio handoff | Implemented, browser evidence pending | `tasks.md` 1.1/1.3, `implementation.md` §2 |
| 1.2 | Enter starts museum and switches to museum music | `design.md` §Controls | `tasks.md` 1.1, 1.3 | `src/controls.ts` | Manual browser smoke test (pending) | Implemented, browser evidence pending | `tasks.md` 1.1/1.3 |
| 1.3 | `?skipIntro=1` skips intro | `design.md` §Controls | `tasks.md` 1.2 | `src/controls.ts` | Manual browser smoke test (pending) | Implemented, browser evidence pending | `tasks.md` 1.2 |
| 2.1 | Four connected rooms | `design.md` §Gallery | `tasks.md` 2.1 | `src/gallery.ts` | Manual browser smoke test (pending) | Implemented, browser evidence pending | `tasks.md` 2.1 |
| 2.2 | Pointer-lock WASD/mouse movement | `design.md` §Controls | `tasks.md` 2.2 | `src/controls.ts` | Manual browser smoke test (pending) | Implemented, browser evidence pending | `tasks.md` 2.2 |
| 2.3 | Collision/bounds prevent leaving museum | `design.md` §Controls/Error handling | `tasks.md` 2.3 | `src/controls.ts`, `src/gallery.ts`, `src/types.d.ts` | Manual browser smoke test (pending) | Implemented, browser evidence pending | `tasks.md` 2.3 |
| 2.4 | Touch-only joysticks | `design.md` §Controls | `tasks.md` 2.4 | `src/controls.ts` | Manual touch/emulation smoke test (pending) | Implemented, browser evidence pending | `tasks.md` 2.4 |
| 2.5 | Minimap with rooms, player, exhibits | `design.md` §Controls | `tasks.md` 2.5 | `src/controls.ts`, `src/gallery.ts` | Manual browser smoke test (pending) | Implemented, browser evidence pending | `tasks.md` 2.5 |
| 2.6 | Proximity plaque within 3m | `design.md` §Controls | `tasks.md` 2.6 | `src/controls.ts`, `src/gallery.ts` | Manual browser smoke test (pending) | Implemented, browser evidence pending | `tasks.md` 2.6 |
| 3.1 | Haunt/Dusk toggle | `design.md` §App shell/Kiro automation context | `tasks.md` 3.1 | `src/main.ts`, `src/gallery.ts` | Manual browser smoke test (pending) | Implemented, browser evidence pending | `tasks.md` 3.1 |
| 3.2 | Smooth palette/fog/light/exposure blend | `design.md` §App shell | `tasks.md` 3.1 | `src/main.ts`, `src/gallery.ts` | Manual browser smoke test (pending) | Implemented, browser evidence pending | `tasks.md` 3.1 |
| 3.3 | Haunted decor/animated effects | `design.md` §Gallery | `tasks.md` 3.2 | `src/gallery.ts`, `src/main.ts` | Manual browser smoke test (pending) | Implemented, browser evidence pending | `tasks.md` 3.2 |
| 3.4 | Ghost click plays horror sting | `design.md` §App shell | `tasks.md` 3.3 | `src/main.ts` | Manual browser smoke test (pending) | Implemented, browser evidence pending | `tasks.md` 3.3 |
| 4.1 | Hang metadata paintings with safe placement | `design.md` §Gallery | `tasks.md` 4.1 | `src/gallery.ts`, `src/frame.ts`, `public/metadata.json` | Manual browser smoke test (pending); code review | Implemented, browser evidence pending | `tasks.md` 4.1 |
| 4.2 | 5 tech objects displayed | `design.md` §Gallery | `tasks.md` 4.2 | `src/gallery.ts` | Manual browser smoke test (pending) | Implemented, browser evidence pending | `tasks.md` 4.2 |
| 4.3 | Lazy-load images within 15m, placeholder before | `design.md` §App shell/Gallery; `tasks.md` details | `tasks.md` 4.3 | `src/frame.ts`, `src/image-fetcher.ts` | Manual browser smoke test (pending) | Implemented, browser evidence pending | `tasks.md` 4.3 |
| 4.4 | Internet-technology-only exhibits (no statues) | `requirements.md` 4.4 | `tasks.md` 4.4 | `src/gallery.ts`, `src/controls.ts`, `src/main.ts`, `public/exhibits/*` | Code search / repository inspection; manual visual check pending | Implemented per task verification | `tasks.md` 4.4 |
| 5.1 | Click shows Explore prompt with metadata | `design.md` §App shell | `tasks.md` 5.1 | `src/main.ts` | Manual browser smoke test (pending) | Implemented, browser evidence pending | `tasks.md` 5.1 |
| 5.2 | Explore opens exhibit `entry.html` | `design.md` §App shell/Exhibit pages | `tasks.md` 5.2 | `src/main.ts`, `src/exhibit-viewer.ts`, `public/exhibits/**/entry.html` | Manual browser smoke test (pending) | Implemented, browser evidence pending | `tasks.md` 5.2 |
| 5.3 | Self-contained `entry.html` reproduces look and has core interaction | `design.md` §Exhibit pages; `steering/development-guidelines.md` | `tasks.md` 5.3 | `public/exhibits/**/entry.html`, `.kiro/steering/development-guidelines.md` | Exhibit review hook configured; manual spot checks pending | Implemented/ongoing quality rule | `tasks.md` 5.3, `.kiro/hooks/exhibit-review-on-save.json` |
| 5.4 | CRT monitor includes playable Snake | `requirements.md` 5.4 | `tasks.md` 4.2/5.3 | `src/gallery.ts`, `public/exhibits/crt-monitor/*` or mapped CRT exhibit | Manual browser smoke test (pending) | Implemented, browser evidence pending | `tasks.md` 4.2, 5.3 |
| 5.5 | Missing dedicated folder falls back to auto-exhibit | `design.md` §Painting resolution | `tasks.md` 5.4 | `src/main.ts`, `public/exhibits/auto-exhibit.html` | Manual/logic verification pending | Implemented, browser evidence pending | `tasks.md` 5.4 |
| 5.6 | First-hit click performs only that exhibit action | `design.md` §App shell | `tasks.md` 5.5 | `src/main.ts` | Manual browser smoke test (pending) | Implemented, browser evidence pending | `tasks.md` 5.5 |
| 6.1 | Manifest contains required fields | `design.md` §Data model | `tasks.md` 6.1 | `src/main.ts`, `src/exhibit-types.ts` | Code inspection; validator covers standalone manifest fields partially | Implemented for covered manifests | `tasks.md` 6.1 |
| 6.2 | Hand-written manifest `id` equals painting exhibit folder | `design.md` §Painting resolution | `tasks.md` 6.2 | `src/main.ts`, `public/exhibits/dial-up-modem/*`, `public/exhibits/livejournal/*` | Code inspection; `npm run typecheck` | Implemented for covered mappings | `tasks.md` 6.2 |
| 6.3 | `yearsActive` valid and <= 2026 | `design.md` §Integrity check | `tasks.md` 6.3, 7.1 | `src/main.ts`, standalone `manifest.json` files, `scripts/validate-exhibits.mjs` | `npm run validate:exhibits` | Implemented/enforced in validator scope (standalone manifests + source-defined `techExhibitMap`/`exhibitMap`) | `tasks.md` 6.3, 7.1; CLI run 2026-12-04 |
| 6.4 | No placeholder text such as "Coming soon" | `design.md` §Integrity check | `tasks.md` 6.3, 7.1 | `src/main.ts`, standalone `manifest.json` files, `scripts/validate-exhibits.mjs` | `npm run validate:exhibits` | Implemented/enforced in validator scope (standalone manifests + source-defined `techExhibitMap`/`exhibitMap`) | `tasks.md` 6.3; CLI run 2026-12-04 |
| 7.1 | `npm run validate:exhibits` exists | `design.md` §Integrity check | `tasks.md` 7.1, 7.2 | `scripts/validate-exhibits.mjs`, `package.json` | `npm run validate:exhibits` | Implemented | `package.json`, CLI run 2026-12-04 |
| 7.2 | Explicitly mapped paintings resolve and fail if `entry.html` missing | `design.md` §Integrity check | `tasks.md` 7.1 | `scripts/validate-exhibits.mjs`, `src/main.ts`, `public/metadata.json` | `npm run validate:exhibits` | Implemented | `tasks.md` 7.1, CLI run 2026-12-04 |
| 7.3 | Unmapped paintings use auto-exhibit fallback; validator warns | `design.md` §Integrity check | `tasks.md` 7.1 | `scripts/validate-exhibits.mjs`, `src/main.ts`, `public/exhibits/auto-exhibit.html` | `npm run validate:exhibits` | Implemented | `tasks.md` 7.1 |
| 7.4 | Validator fails for invalid `yearsActive`/placeholder in standalone manifests and source-defined manifests | `design.md` §Integrity check | `tasks.md` 7.1, 6.3 | `scripts/validate-exhibits.mjs`, `public/exhibits/**/manifest.json`, `src/main.ts` | `npm run validate:exhibits` | Implemented | `tasks.md` 7.1, 6.3; CLI run 2026-12-04 |
| 7.5 | Validator warns on unreferenced exhibit folders | `design.md` §Integrity check | `tasks.md` 7.1 | `scripts/validate-exhibits.mjs`, `public/exhibits/*` | `npm run validate:exhibits` | Implemented | CLI run 2026-12-04 reports 29 warnings |
| 7.6 | Validator exits 0 on success / 1 on failure | `design.md` §Integrity check | `tasks.md` 7.1, 7.2 | `scripts/validate-exhibits.mjs`, `package.json` | `npm run validate:exhibits` | Implemented | CLI run 2026-12-04 exited successfully |
| 8.1 | `npx tsc --noEmit` reports 0 errors | `design.md` §Build pipeline | `tasks.md` 8.1 | `tsconfig.json`, `package.json`, `src/**/*.ts` | `npm run typecheck` | Pass | CLI run 2026-12-04 |
| 8.2 | `npm run build` runs typecheck + validate + vite build, stopping on first failure | `design.md` §Build pipeline | `tasks.md` 8.2 | `package.json` | `npm run build` | Pass | CLI run 2026-12-04; Vite chunk-size warning only |
| 8.3 | GitHub Pages base/deploy workflow configured | `design.md` §Build pipeline | `tasks.md` 8.3 | `vite.config.ts`, `.github/workflows/deploy.yml`, `package.json` | Config inspection; deployment not rerun in this pass | Implemented | `tasks.md` 8.3 |
| 9.1 | TS save hook runs typecheck | `design.md` §Kiro automation | `tasks.md` 9.1 | `.kiro/hooks/typecheck-on-save.json`, `package.json` | Hook config inspection | Configured | `.kiro/hooks/typecheck-on-save.json` |
| 9.2 | `src/main.ts` / `metadata.json` save hook checks Req 6 | `design.md` §Kiro automation | `tasks.md` 9.2 | `.kiro/hooks/manifest-check-on-save.json` | Hook config inspection | Configured | `.kiro/hooks/manifest-check-on-save.json` |
| 9.3 | Exhibit HTML save hook reviews exhibit rules | `design.md` §Kiro automation | `tasks.md` 9.3 | `.kiro/hooks/exhibit-review-on-save.json`, `.kiro/steering/development-guidelines.md` | Hook config inspection | Configured | `.kiro/hooks/exhibit-review-on-save.json` |
| 9.4 | Custom Kiro agent for exhibit authoring exists | `design.md` §Kiro automation | `tasks.md` 9.4 | `.kiro/agents/exhibit-curator.md` | File inspection | Present | `.kiro/agents/exhibit-curator.md` |

## Known Gaps / Honest Limits

- **VCS chronology**: the workspace contains one baseline commit; this matrix provides artifact traceability, not historical commit sequencing.
- **Browser smoke evidence**: many UI requirements are implemented per task records but still need dated manual browser verification evidence in `docs/verification.md`.
- **Validator scope**: `scripts/validate-exhibits.mjs` validates standalone exhibit manifests, source-defined `techExhibitMap`/`exhibitMap` in `src/main.ts`, and explicit mapping/entry checks as documented; it is not a full semantic validator for every manifest field.
- **Kiro workflow artifacts**: hook/agent configs and prompt templates are present in `.kiro/` for typechecking, manifest checks, exhibit review, and exhibit authoring.
- **Batch/script generation**: `scripts/` includes batch/helper scripts (e.g., `create-remaining-exhibits.ps1`, `generate-exhibits-batch.ps1`, `download_images.py`, `copy_images.ps1`) used alongside Kiro workflows for exhibit/asset generation and management.
