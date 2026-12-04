# Verification Evidence

This document records project verification evidence. It is intentionally factual: command results are recorded when run; browser smoke tests are tracked as pending until executed.

## Project Artifacts & Validation

### In-repo artifacts

- **Kiro workflow artifacts exist**: specs, design, tasks, implementation plan, steering, hooks, custom agent, and prompt templates are committed under `.kiro/`.
- **Validation tooling exists and passes**: `npm run typecheck`, `npm run validate:exhibits`, and `npm run build` passed on 2026-12-04 (see Automated Checks).
- **Batch/helper scripts exist**: `scripts/` includes `create-remaining-exhibits.ps1`, `generate-exhibits-batch.ps1`, `download_images.py`, `copy_images.ps1`, and `validate-exhibits.mjs`.

### Hook evidence

- Hook configurations are in `.kiro/hooks/` (`typecheck-on-save.json`, `manifest-check-on-save.json`, `exhibit-review-on-save.json`); validation results are recorded below.

## Automated Checks

| Date | Check | Command | Result | Notes |
|---|---|---|---|---|
| 2026-12-04 | TypeScript typecheck | `npm run typecheck` | PASS | `tsc --noEmit` completed with no reported errors. |
| 2026-12-04 | Exhibit validation | `npm run validate:exhibits` | PASS (0 errors, 29 warnings) | Warnings were for unreferenced exhibit folders: `4chan-classic`, `9gag-old`, `armor-games`, `blip-tv`, `break-com`, `cheezburger`, `collegehumor`, `cracked`, `crt-monitor`, `dailymotion`, `desktop-pc`, `digg-v4`, `ebaumsworld`, `fark`, `floppy-disk`, `funny-or-die`, `imgur-classic`, `justin-tv`, `know-your-meme`, `kongregate`, `memebase`, `metacafe`, `reddit-old`, `slashdot`, `something-awful`, `stumbleupon-toolbar`, `vimeo-classic`, `wifi-router`, `ytmnd`. |
| 2026-12-04 | Production build | `npm run build` | PASS | Full build chain passed: `tsc --noEmit && npm run validate:exhibits && vite build`. Vite reported a non-blocking >500 kB chunk warning. |
| 2026-12-04 | Placeholder scan (source manifests) | `npm run validate:exhibits` | PASS | Validator now scans `techExhibitMap`/`exhibitMap` in `src/main.ts` for placeholder text and invalid `yearsActive`; "Coming soon" placeholders removed from desktop-pc, wifi-router, and floppy-disk summaries. |

## Manual Smoke Test Checklist

Status: **Pending**. Complete this checklist and attach screenshots/GIFs in `docs/media/`.

| Date | Browser / Device | Flow | Expected | Result | Evidence |
|---|---|---|---|---|---|
| TBD | Desktop Chrome/Edge | Load app, intro appears, click Enter | Intro plays; museum loads; museum music starts after gesture | Pending |  |
| TBD | Desktop Chrome/Edge | Load with `?skipIntro=1` | Intro skipped; museum starts | Pending |  |
| TBD | Desktop | WASD + mouse look + collision | Movement/look work; cannot pass walls/bounds | Pending |  |
| TBD | Touch device/emulation | Joysticks visible and functional | Move/look controls work on touch | Pending |  |
| TBD | Desktop | Minimap/plaque/proximity | Minimap updates; plaque appears within 3m of exhibit | Pending |  |
| TBD | Desktop | Haunt/Dusk toggle | Lighting/fog/exposure blend smoothly | Pending |  |
| TBD | Desktop | Ghost click | Horror sting plays; no conflicting exhibit action | Pending |  |
| TBD | Desktop | Painting click -> Explore -> entry page | Prompt shows metadata; exhibit opens correct `entry.html` | Pending |  |
| TBD | Desktop | Tech object click -> Explore -> entry page | CRT/modem/PC/router/floppy open correct exhibits | Pending |  |
| TBD | Desktop | Missing dedicated exhibit fallback | Auto-exhibit fallback loads when applicable | Pending |  |
| TBD | Desktop/mobile width | Representative exhibit interaction | Exhibit is self-contained, interactive, iframe/mobile-safe | Pending |  |

## Evidence Conventions

- Store screenshots/GIFs in `docs/media/` and reference filenames in the Evidence column.
- Record failures as failures; do not mark pending checks as pass.
- When a smoke test is run, add date, browser version/device, and any defects found.