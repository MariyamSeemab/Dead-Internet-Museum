# Project Context: Dead Internet Museum

This steering file gives Kiro the context for every session in this repo.

## What this project is
A Kiroween 2026 **Resurrection** entry. Dead internet platforms are rebuilt as working browser recreations and displayed in a haunted Three.js museum. Specs live in `.kiro/specs/dead-internet-museum/` (`requirements.md`, `design.md`, `tasks.md`, `implementation.md`).

## Scope rules
- Exhibits are dead or obsolete **internet technologies** only (websites, messengers, players, browsers, plugins, hardware of the dial-up/early-broadband era).
- Do not add statues, sculptures or non-internet artefacts to the museum or the docs.
- Keep the haunted theme: dark palette, fog, ghosts, "The Internet Never Forgets".

## How features are built with Kiro
1. Requirements/design/tasks are maintained in `.kiro/specs/dead-internet-museum/`.
2. Implement against those specs, following `.kiro/steering/development-guidelines.md`.
3. New exhibits follow the exhibit workflow below (or use `.kiro/agents/exhibit-curator.md`).
4. Verify changes with `npm run typecheck`, `npm run build`, and a manual `npm run dev` smoke test.

## Adding a resurrected platform
1. Create `public/exhibits/<id>/entry.html`, self-contained with inline CSS/JS.
2. Recreate the original's look (colours, fonts, window chrome) and at least one core interaction.
3. Map a painting to it in `customExhibitFolders` in `src/main.ts`, and add a full manifest to `exhibitMap` if the auto-generated text is not good enough.
4. Manifest fields: `summary` (what it was), `whyItDied` (specific cause, with dates where known), `whatReplacedIt`.
5. Keep facts accurate: shutdown dates, owners and user counts must be verifiable.

## Key files
- `src/main.ts`: exhibit manifests, mapping, input handling, day/night
- `src/gallery.ts`: scene construction
- `src/controls.ts`: movement, intro, minimap, plaques
- `vite.config.ts`: `base` is `/Dead-Internet-Museum/` for GitHub Pages (or `/` on Vercel via `process.env.VERCEL`)
