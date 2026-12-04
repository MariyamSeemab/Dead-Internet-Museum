# Prompt Templates

Reusable prompt templates for working in Kiro on Dead Internet Museum.

---

## Core Flow Prompts

### Debug exhibit open flow
```text
Audit the exhibit flow.
Check src/main.ts, public/metadata.json, and public/exhibits/*/entry.html.
Fix incorrect mappings, broken paths, and Back to Museum links so each painting/tech object opens the correct exhibit and returns to index.html?skipIntro=1.
Run npm run typecheck and npm run build after changes.
```

### Debug a broken exhibit
```text
Inspect public/exhibits/<slug>/entry.html and identify why it is not working.
Fix JS errors, broken asset/path references, and non-functional UI.
Keep it self-contained (inline CSS/JS/SVG/canvas), preserve theme, and verify in browser.
```

### Build/runtime regression check
```text
Run npm run typecheck and npm run build.
If there are errors, fix root causes with minimal changes and re-run until both pass.
Report what failed, what changed, and final status.
```

---

## Exhibit Upgrade Prompts

### Upgrade a single exhibit
```text
Upgrade public/exhibits/<slug>/entry.html from static/memorial to an interactive app-like experience.
Preserve the original platform/theme.
Add at least 2-3 meaningful working flows (buttons, inputs, tabs, state, navigation).
No external CDN/scripts/fonts/images. Keep/add Back to Museum link.
```

### Batch upgrade (15 agents)
```text
Inventory all public/exhibits/*/entry.html files and split them into 15 balanced batches.
Launch 15 background general subagents in parallel. Each agent may edit only its assigned files.
Require: read existing file, preserve theme/era, make fully interactive (2–3+ real flows), self-contained, responsive, keep Back to Museum link.
Collect per-batch summaries when agents complete, then run npm run typecheck and npm run build.
```

### Batch subagent template
```text
Upgrade these Dead Internet Museum exhibits to be fully interactive app-like experiences (not memorial pages).

Workspace: C:\Users\Rosary\Desktop\Dead Internet Museum
Only edit these files:
- public/exhibits/<slug-1>/entry.html
- public/exhibits/<slug-2>/entry.html

Requirements:
- Read each existing file first; preserve the exhibit’s theme/identity/era.
- Add at least 2-3 meaningful working flows (buttons, inputs, tabs, state, navigation). No dead UI.
- Self-contained: no external CDN/scripts/fonts/images. Use inline CSS/JS, emoji/SVG/canvas/data URIs.
- Keep or add this back link before </body>:
  <div data-back-to-museum style="position:fixed;top:12px;left:12px;z-index:99999"><a href="../../index.html?skipIntro=1" onclick="event.preventDefault();window.location.href='../../index.html?skipIntro=1';" style="display:inline-flex;align-items:center;gap:8px;padding:10px 14px;border-radius:999px;background:rgba(10,12,16,.82);color:#fff;text-decoration:none;font:600 13px/1 Arial,sans-serif;border:1px solid rgba(255,255,255,.25);backdrop-filter:blur(6px);box-shadow:0 4px 16px rgba(0,0,0,.35)">← Back to Museum</a></div>
- Responsive enough for desktop/mobile widths.
- Do not modify other files. Return a concise per-exhibit summary of interactive features added.
```

### Exhibit-curator agent prompt
```text
Use the exhibit-curator agent to resurrect <Platform Name>.
Research verifiable facts (active years, owner, shutdown cause/date, replacement, sources).
Create public/exhibits/<slug>/entry.html as a self-contained interactive recreation with at least one real core interaction.
Wire it in src/main.ts (customExhibitFolders + exhibitMap/manifest as needed).
Run npm run typecheck and report files changed, painting key, interaction, facts/sources.
```

---

## Documentation Prompts

### Update README
```text
Update README.md to be clear and judge-ready.
Include setup, controls, architecture, deployment, troubleshooting, a prominent .kiro section, blog/YouTube placeholders, and relevant hashtags.
```

### Kiro artifact documentation
```text
Keep .kiro artifacts up to date: specs, steering, hooks, agents, implementation plan, and prompt templates.
Document changes clearly in commit messages and README when relevant.
```

### Final verification
```text
Run npm run typecheck and npm run build.
Do a quick smoke test: enter museum, move, click exhibits, interact, use Back to Museum, toggle Haunt/Dusk.
Summarize pass/fail and remaining gaps.
```