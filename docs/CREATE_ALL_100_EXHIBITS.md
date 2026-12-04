# Exhibit Creation Notes

This document tracks exhibit-creation guidance at a high level. For current, verified status, use the Kiro specs and repo contents.

## Source of truth
- `.kiro/specs/dead-internet-museum/requirements.md`
- `.kiro/specs/dead-internet-museum/design.md`
- `.kiro/specs/dead-internet-museum/tasks.md`
- `.kiro/specs/dead-internet-museum/implementation.md`
- `public/metadata.json`
- `public/exhibits/`

## Exhibit guidelines
- Each exhibit should be a self-contained `entry.html` (inline CSS/JS, no external CDN).
- Preserve era/platform identity and include at least one meaningful interactive flow.
- Include Back to Museum navigation (`../../index.html?skipIntro=1` for `public/exhibits/<slug>/entry.html`).
- Wire exhibits through `src/main.ts` and keep facts verifiable.