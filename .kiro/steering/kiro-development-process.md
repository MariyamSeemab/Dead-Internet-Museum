# Project Context: Dead Internet Museum

This steering file gives Kiro the context for every session in this repo.

## What this project is
A Kiroween 2026 **Resurrection** entry. Dead internet platforms are rebuilt as working browser recreations and displayed in a haunted Three.js museum. The spec is in `.kiro/specs/project-spec.md`.

## Scope rules
- Exhibits are dead or obsolete **internet technologies** only (websites, messengers, players, browsers, plugins, hardware of the dial-up/early-broadband era).
- Do not add statues, sculptures or non-internet artefacts to the museum or the docs.
- Keep the haunted theme: dark palette, fog, ghosts, "The Internet Never Forgets".

## How features are built with Kiro
1. Requirements go in `.kiro/specs/project-spec.md` first (numbered R-items).
2. Kiro implements against those requirements, following `development-guidelines.md`.
3. New exhibits follow the exhibit workflow below.
4. Changes are checked by running `npm run build` (TypeScript + Vite) and walking the museum with `npm run dev`.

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
- `vite.config.ts`: `base` must stay `/dead-internet-museum/` for GitHub Pages
