# Blog Draft (AWS Builder-style)

## Title
I Turned the Dead Internet Into a Haunted 3D Museum You Can Actually Explore

## Description
What if GeoCities, AIM, Winamp, and dial-up didn’t disappear—they just started haunting a museum? Dead Internet Museum is a browser-based 3D experience where you walk through haunted halls and revive dead platforms as interactive mini-apps.

## Links
- **Published Blog (AWS Builder):** https://builder.aws.com/content/3N0u0qRIkwrF1phygHYpNXBeg6e/i-turned-the-dead-internet-into-a-haunted-3d-museum-you-can-actually-explore
- **Deployed (Live Demo):** https://mariyamseemab.github.io/Dead-Internet-Museum/
- **YouTube (Demo Video):** https://youtu.be/VCe_v_sLLlU?si=3DfRiBYqmqvhU3h5
- **GitHub Repo:** https://github.com/MariyamSeemab/Dead-Internet-Museum

## Body

# I Turned the Dead Internet Into a Haunted 3D Museum You Can Actually Explore

**Remember this?**  
The screech of dial-up. A GeoCities page under construction forever. An AIM buddy list where “BRB” never came back. A Winamp skin that felt cooler than your whole desktop.

The old internet didn’t just “update.” A lot of it **died**.

So for **Kiroween 2026 (Resurrection category)**, I asked a simple question:

> What if we didn’t just remember dead internet platforms… what if we could *walk into* them?

That question became **Dead Internet Museum** — a browser-based 3D haunted museum where dead platforms come back as **interactive exhibits**.

🎮 **Try it now (no install, no API keys):** https://mariyamseemab.github.io/Dead-Internet-Museum/  
▶️ **Watch the demo:** https://youtu.be/VCe_v_sLLlU?si=3DfRiBYqmqvhU3h5

---

## The idea: nostalgia is fun, but interaction is unforgettable

A screenshot can remind you of the past.  
But clicking a fake “Download” button on a LimeWire-style screen? Hearing the vibe of an old player? Posting in a retro feed? That *hits different*.

Dead Internet Museum is built around one rule:

**Don’t just show dead tech. Resurrect it.**

Instead of a static gallery, you get a haunted 3D space full of clickable paintings and retro tech objects. Each one opens a piece of internet history you can actually play with.

---

## What happens when you enter the museum?

### Your 30-second journey
1. **Enter the haunted museum** in your browser.
2. **Walk through 4 rooms** (Atrium, North, East, West).
3. **Click a painting or retro object**.
4. Read a quick exhibit card: *What was it? Why did it die? What replaced it?*
5. Hit **Explore** and jump into an interactive recreation.
6. Click **Back to Museum** and keep exploring.

It feels part museum, part time machine, part haunted arcade.

---

## What makes it grab people

### 🕯️ A 3D haunted world (not just a webpage)
Built with **Three.js + TypeScript + Vite**, the museum has atmosphere: dark rooms, lighting, haunt/dusk mode, ghosts, and ambient audio.

### 🖱️ Real interaction
The exhibits aren’t only descriptions. They’re self-contained **HTML/CSS/JS mini-apps** designed to feel like the original platforms.

### 🧠 Context with the nostalgia
Every exhibit gives you the story behind the tech:
- Years active
- What it did
- Why it died
- What replaced it

### 👻 Ghosts with personality
Walk near a ghost and it whispers dead-tech messages like:

> “I was the last friend online on AIM... BRB never came back.”

Spooky. Silly. Weirdly emotional.

---

## A quick “pick your exhibit” challenge

If you opened the museum right now, which one would you click first?

- **GeoCities** — the chaotic homepage era
- **AIM** — buddy lists and away messages
- **Winamp** — the player that made MP3s feel personal
- **Napster** — the file-sharing revolution
- **Dial-up / Internet Explorer** — the pain and glory of early web life

(There are **100+ exhibit recreations** in the project library, with ongoing upgrades to make them feel more app-like.)

---

## Under the hood (simple, but scalable)

I wanted the project to be easy to expand as more exhibits were added.

### Core app modules
- `src/main.ts` — app bootstrap, metadata loading, exhibit mapping, raycasting, prompt UI, day/night loop
- `src/gallery.ts` — 3D rooms, frames, decor, lights, ghosts, collision/proximity
- `src/controls.ts` — pointer lock, keyboard/mouse/mobile movement, minimap, UI overlays
- `src/frame.ts` + `src/image-fetcher.ts` — frame rendering and image loading/caching

### Static content
- `public/metadata.json` — painting metadata
- `public/images/` — artwork/images
- `public/exhibits/<slug>/entry.html` — interactive exhibit pages
- `public/audio/` — intro/ambience audio

This setup let me keep the 3D museum stable while building exhibits as independent, self-contained experiences.

---

## How Kiro helped me build this (in detail)

This project wasn’t built with “prompt and pray.” I used Kiro as a **spec-driven development workflow** so I could move fast without breaking consistency.

The key was treating Kiro artifacts as part of the codebase (`.kiro/` is committed in the repo), not as throwaway chat history.

### 1) Specs: turning a spooky idea into buildable requirements

Before scaling exhibits, I used spec artifacts in `.kiro/specs/dead-internet-museum/`:

- **`requirements.md`** — defined what “done” means (3D museum, clickable exhibits, context cards, resurrection/interactivity, haunted theme, exhibit integrity)
- **`design.md`** — locked architecture decisions (module boundaries like `main/gallery/controls/frame`, exhibit flow, mapping approach)
- **`tasks.md`** — broke work into trackable tasks with status and requirement links
- **`implementation.md`** — phased implementation + verification checklist

**Why this helped:** when you’re building both a 3D world and a growing library of exhibits, specs prevent “random feature drift.” I could ask Kiro to implement against a requirement/task instead of re-explaining the whole project every time.

### 2) Steering: project rules Kiro could follow consistently

I added steering docs in `.kiro/steering/` to make Kiro’s output match the project:

- **`development-guidelines.md`**  
  Rules for TypeScript strictness, Three.js performance/disposal habits, exhibit authoring standards (self-contained HTML/CSS/JS, real interaction, iframe/mobile-safe), and haunted visual direction.
- **`kiro-development-process.md`**  
  Scope control (dead internet tech only), spec-first workflow, and the “how to add an exhibit” process.

**Why this helped:** this reduced rework. Kiro wasn’t just generating code—it was generating code *in this project’s style and constraints*.

### 3) Hooks: automated quality checks while building

I configured Kiro hooks in `.kiro/hooks/` to catch issues early during development.

#### Hook A: `typecheck-on-save.json` (command hook)
- **Trigger:** `PostFileSave`
- **Matches:** `src/**/*.ts`
- **Action:** runs `npm run typecheck` (timeout 120s)

**What it caught:** TypeScript regressions right after edits in the museum/core code.

#### Hook B: `exhibit-review-on-save.json` (agent hook)
- **Trigger:** `PostFileSave`
- **Matches:** `public/exhibits/**/*.html`
- **Action:** agent review against `.kiro/steering/development-guidelines.md`

**What it checked (automatically, on save):**
- Exhibit is self-contained (inline CSS/JS, no external scripts)
- UI feels era-accurate (colors/fonts/window chrome)
- There is at least one **real core interaction** (not just dead buttons)
- Works inside an iframe and at mobile widths
- No copyrighted audio
- Exhibit is mapped in `src/main.ts` (`customExhibitFolders` / `techExhibitMap`)
- Manifest facts look accurate (years, why it died, replacement)

**Why this helped:** this was huge for quality. It pushed every exhibit toward “actually usable mini-app,” not just a pretty static page.

#### Hook C: `manifest-check-on-save.json` (agent hook)
- **Trigger:** `PostFileSave`
- **Matches:** `src/main.ts` or `public/metadata.json`
- **Action:** agent integrity check against Requirement 6

**What it checked:**
- Every painting resolves to an exhibit folder
- Manifest `id` matches folder name
- `yearsActive` dates are valid (`start <= end <= 2026`)
- No placeholder text like “Coming soon”
- Referenced `public/exhibits/<folder>/entry.html` exists

**Why this helped:** with lots of files, mapping bugs are inevitable. This hook turned a painful manual audit into a repeatable check.

### 4) Custom agent: `exhibit-curator` (my favorite Kiro workflow)

I created a custom Kiro agent in `.kiro/agents/exhibit-curator.md` specifically for resurrecting dead platforms.

#### What I gave it
A platform name (for example, “Netscape Navigator”).

#### What it was instructed to do (actual workflow)
1. **Read the project rules/specs first**  
   (`development-guidelines.md`, `kiro-development-process.md`, and Requirements 5 & 6)
2. **Research verifiable facts**  
   Active years, owner, cause/date of death, replacement (and record sources)
3. **Check existing state**  
   Derive folder id, check existing exhibit/mapping, avoid accidental overwrite
4. **Build the exhibit**  
   Create a single self-contained `public/exhibits/<id>/entry.html` with inline CSS/JS, era-accurate UI, and at least one real interaction
5. **Wire it into the museum**  
   Add mapping + manifest entry in `src/main.ts` (with `import.meta.env.BASE_URL` path, facts, sources)
6. **Verify**  
   Run `npm run typecheck` (and validate exhibits if available), then report what changed

**Why this helped:** this turned exhibit creation into a repeatable pipeline. Instead of reinventing the process for every platform, I could reuse the same high-quality workflow.

### 5) Prompts, notes, and traceability: making the work auditable

Kiro also helped beyond code generation by making the process easier to explain and defend:

- **`.kiro/prompts/prompt-templates.md`** — reusable prompts for exhibit fixes, batch upgrades, and docs
- **`.kiro/notes/devlog.md`** — process notes
- **`docs/traceability.md`** — maps requirements -> design -> tasks -> implementation -> verification
- **`docs/verification.md`** — records command results and smoke-test checklist/evidence

**Why this helped:** for a hackathon submission, this is gold. It shows not just *what* was built, but *how* it was planned, guided, validated, and iterated.

### The real impact: Kiro became my build system for consistency

The biggest win wasn’t “writing code faster.” It was this:

- **Specs** gave direction
- **Steering** gave consistency
- **Hooks** gave guardrails
- **Custom agent** gave repeatability
- **Traceability/verification docs** gave proof

That combination is what made it possible to build a haunted 3D museum *and* keep scaling interactive exhibits without the project turning into chaos.

---

## The hardest part

### Making nostalgia feel real
The hardest challenge wasn’t rendering a room in 3D. It was making each exhibit feel **alive**.

A good resurrection needs:
- the right look (era-accurate UI)
- the right behavior (real interactions)
- the right context (why it mattered, why it disappeared)

That balance is what turns “cool demo” into “I need to show this to someone.”

---

## What’s next

- Deeper “app-like” interactions across more exhibits
- More manual smoke-test evidence and gameplay GIFs
- Performance/polish passes for smoother exploration
- Richer historical storytelling in exhibit prompts

---

## Step inside before the ghosts log off

If you’ve ever missed the weird, messy, creative internet we lost, this is for you.

- **Live Demo:** https://mariyamseemab.github.io/Dead-Internet-Museum/
- **YouTube Walkthrough:** https://youtu.be/VCe_v_sLLlU?si=3DfRiBYqmqvhU3h5
- **GitHub:** https://github.com/MariyamSeemab/Dead-Internet-Museum

**Come for the nostalgia. Stay because the ghosts have stories.**

## Suggested Tags
- threejs
- typescript
- web-development
- game-development
- kiro
