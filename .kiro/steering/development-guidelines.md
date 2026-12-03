# Development Guidelines: Dead Internet Museum

## TypeScript
- Keep `tsconfig.json` strict. Avoid `any` in new code.
- Shared types live in `src/exhibit-types.ts` and `src/types.d.ts`.
- Build URLs from `import.meta.env.BASE_URL`, never hard-coded `/`.

## Three.js
- Use instanced meshes for repeated geometry (wall trim, coffer beams, frames).
- Dispose geometries, materials and textures when removing objects.
- Limit raycasts to nearby objects (distance filter) before intersecting.
- Keep shadow-casting lights to a minimum; prefer baked-looking emissive decor.
- Painting textures: max 2048 px on the long edge.

## Exhibits (`public/exhibits/<id>/entry.html`)
- One self-contained HTML file per platform: inline CSS and JS, no external build step.
- Match the original's colours, fonts and window chrome. Period fonts: Tahoma, Verdana, Arial, Times New Roman, Comic Sans.
- Implement at least one real interaction from the original platform.
- Must work inside the viewer modal's iframe and at mobile widths.
- No external tracking scripts and no copyrighted audio.

## Haunted theme
- Background `#07040c` to `#1a1020`, accent orange `#ff7a00`, blood red `#ff3a1a`.
- Exhibit modal text: "About this ghost", "Why it died", "What replaced it".

## Before committing
- `npm run build` passes with no TypeScript errors.
- Walk the museum in `npm run dev`: movement, clicking a painting, Explore, closing the modal, day/night toggle.
- New exhibits are mapped in `customExhibitFolders` in `src/main.ts`.

## Commit messages
`type(scope): summary`, e.g. `feat(exhibit): resurrect Netscape Navigator`, `fix(gallery): painting overlap near east doorway`.
