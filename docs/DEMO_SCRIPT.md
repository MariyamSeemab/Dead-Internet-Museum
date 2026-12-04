# Dead Internet Museum
## Kiroween 2026 Demo Script

**Category:** Resurrection
**Target length:** 2 minutes 30 seconds to 2 minutes 50 seconds
**Audience:** Kiroween judges
**Live application:** https://mariyamseemab.github.io/Dead-Internet-Museum/
**Repository:** https://github.com/MariyamSeemab/Dead-Internet-Museum

---

## Recording goal

Show that this is a working application, not a static 3D animation:

1. The visitor enters a haunted 3D museum.
2. The visitor navigates the museum and finds exhibits.
3. A dead platform opens as an interactive recreation.
4. A second type of exhibit, the CRT monitor, has its own interaction.
5. Kiro's specifications, steering, hooks and custom agent are visible in the repository.
6. The project honestly explains that Kiro assisted the workflow while an existing Three.js/gallery foundation was extended.

Do not claim that every original file or every exhibit was generated exclusively by Kiro.

---

# Timed video script

## 0:00–0:15 — Opening hook

### Show
- Start on the haunted-house entrance.
- Keep the title visible: **Dead Internet Museum**.

### Say

> “The early web is full of places that disappeared: Geocities, AIM, Winamp, MySpace and Flash. The Dead Internet Museum brings those platforms back as interactive exhibits inside a haunted 3D gallery.”

> “This project is our Kiroween 2026 entry for the Resurrection category.”

### On-screen text

```text
Dead Internet Museum
Resurrecting the ghosts of the early web
Kiroween 2026 — Resurrection
```

---

## 0:15–0:35 — Enter the museum

### Show
1. Click **Enter If You Dare**.
2. Let the entrance fade into the museum.
3. Briefly look around the Atrium.

### Say

> “The application begins with a haunted-house entrance and then transitions into a walkable WebGL museum. The entrance and museum use separate audio states, and the application also supports a skip-intro URL for faster judging and development.”

### Demonstrate

- Haunted atmosphere.
- Fog and lighting.
- Museum walls and room structure.
- A quick glimpse of the minimap.

---

## 0:35–0:55 — Navigation and museum systems

### Show
1. Click the canvas to lock the pointer.
2. Move with W, A, S or D.
3. Look around with the mouse.
4. Walk near a painting until its plaque appears.
5. Walk through a doorway toward another wing.

### Say

> “The visitor uses familiar first-person controls: WASD or arrow keys to move and the mouse to look. Wall collision keeps the visitor inside the building. The minimap provides orientation, and proximity plaques identify nearby exhibits before they are opened.”

> “On touch-capable devices, the same experience uses move and look joysticks.”

### Demonstrate

- Minimap movement.
- Proximity plaque.
- Doorway and connected rooms.

---

## 0:55–1:25 — Resurrected Geocities exhibit

### Show
1. Find the Geocities painting.
2. Click the painting.
3. Read the Explore prompt briefly.
4. Click **Explore**.
5. Use at least two controls in the Geocities recreation.

### Say

> “This is the central Resurrection mechanic. Clicking a painting opens a context prompt with the platform's active years, era and summary. Explore then opens a standalone recreation.”

> “Geocities is not represented by a screenshot. It is rebuilt as a small HTML, CSS and JavaScript experience with the visual language of personal homepages, including customization and a visitor-counter style interaction.”

### Demonstrate

- Change a page option or text field.
- Trigger the visitor counter or another visible interaction.
- Show the old-web visual style.

### Return

Click **Back to Museum** if available, or return to the museum tab.

---

## 1:25–1:50 — Show variety: AIM or Winamp

### Show
Choose one exhibit that opens quickly and has a visible interaction.

### Option A: AOL Instant Messenger

> “AIM recreates the social side of the early web: a buddy list, status state and simulated chat interaction. The point is to make the old platform usable again, not simply describe it.”

### Option B: Winamp

> “Winamp recreates the compact media-player interface and playlist-style interaction that defined local music playback before streaming became dominant.”

### Demonstrate

- Send a simulated message, change status, or interact with the playlist.
- Spend no more than 20 seconds here.

---

## 1:50–2:10 — Interactive hardware exhibit

### Show
1. Return to the museum.
2. Find the CRT monitor.
3. Click it and choose **Explore**.
4. Play Snake briefly.

### Say

> “The museum also resurrects obsolete hardware interfaces. The CRT monitor opens a playable Snake experience, so the object is an interaction point rather than decorative scenery.”

### Demonstrate

- Move the Snake.
- Show the score or reset interaction.

Optional short addition:

> “The dial-up modem is another interactive object, with its own connection experience.”

---

## 2:10–2:25 — Haunted interaction and atmosphere

### Show
1. Return to the museum.
2. Click the Haunt/Dusk toggle.
3. Click a floating ghost.

### Say

> “The haunted theme is part of the interaction model. Haunt and Dusk modes blend the fog, background, lights and exposure. Floating ghosts are clickable, and the horror sting is synthesized with the Web Audio API rather than relying on an external music file.”

### Demonstrate

- Lighting transition.
- Ghost click and sound.

---

## 2:25–2:50 — Kiro evidence and closing

### Show
Open the GitHub repository or a prepared screen recording of these folders:

```text
.kiro/specs/dead-internet-museum/
.kiro/steering/
.kiro/hooks/
.kiro/agents/exhibit-curator.md
```

Show these files briefly:

- `requirements.md`
- `design.md`
- `tasks.md`
- `typecheck-on-save.json`
- `manifest-check-on-save.json`
- `exhibit-review-on-save.json`
- `exhibit-curator.md`

### Say

> “Kiro was used as an engineering partner for this project. The repository contains the requirements, design, task plan, steering rules, save-time hooks and a custom exhibit-curator agent.”

> “The workflow helped structure the museum architecture, exhibit mapping, validation, cleanup and documentation. The repository also discloses that the project extended an existing Three.js/gallery foundation and used scripted workflows for some repeated exhibit and asset work.”

> “The result is a working digital memorial where obsolete internet platforms can be explored again.”

### End screen

```text
Dead Internet Museum
https://mariyamseemab.github.io/Dead-Internet-Museum/
https://github.com/MariyamSeemab/Dead-Internet-Museum
The Internet Never Forgets.
```

---

# Shorter 90-second version

Use this version if the submission video must be especially concise.

## 0:00–0:12

> “Dead Internet Museum is a haunted 3D museum that resurrects obsolete web platforms as working browser recreations. It is our Kiroween 2026 Resurrection entry.”

Show the haunted entrance and enter the museum.

## 0:12–0:30

> “Visitors use WASD and mouse controls, explore four connected rooms, follow the minimap and discover exhibits through proximity plaques.”

Show movement and a plaque.

## 0:30–0:55

> “Clicking an exhibit shows its history, then Explore opens the old platform as an interactive HTML, CSS and JavaScript experience.”

Show Geocities or AIM and perform one interaction.

## 0:55–1:12

> “The museum also brings back old hardware. The CRT monitor opens a playable Snake game, while the dial-up modem recreates the feeling of connecting to the early web.”

Show CRT Snake.

## 1:12–1:30

> “The atmosphere changes between Haunt and Dusk modes. Clickable ghosts trigger a Web Audio horror sting.”

Show the toggle and ghost.

## 1:30–1:30+

> “Kiro's requirements, design, tasks, steering rules, hooks and custom exhibit agent are committed in the repository. The project documents its existing Three.js foundation and the Kiro-assisted work used to transform it into this Resurrection experience.”

Show `.kiro/` and the repository URL.

---

# Recording checklist

## Before recording

- [ ] Open the live URL in a clean browser window.
- [ ] Confirm the URL uses `/Dead-Internet-Museum/`.
- [ ] Close unrelated tabs and notifications.
- [ ] Test microphone volume.
- [ ] Test browser audio recording.
- [ ] Confirm pop-ups or new tabs are allowed.
- [ ] Clear any accidental hover or prompt state.
- [ ] Prepare the GitHub `.kiro/` folder for the final segment.
- [ ] Use only music and audio you are licensed to use.

## During recording

- [ ] Keep the application visible most of the time.
- [ ] Show real interactions rather than only camera movement.
- [ ] Keep each exhibit demonstration short.
- [ ] Show at least one historical information prompt.
- [ ] Show at least one working exhibit interaction.
- [ ] Show the CRT Snake game.
- [ ] Show Haunt/Dusk mode.
- [ ] Show the Kiro repository artefacts.
- [ ] Avoid claiming that Kiro created every file.

## After recording

- [ ] Keep the video under three minutes.
- [ ] Upload it as Public on YouTube.
- [ ] Use an English title and description.
- [ ] Add the live URL and GitHub URL to the description.
- [ ] Do not use copyrighted background music without permission.
- [ ] Watch the uploaded version once to verify audio, links and timing.
- [ ] Replace the YouTube placeholder in the README and Devpost submission.

---

# Suggested YouTube metadata

## Title

```text
Dead Internet Museum — Kiroween 2026 Resurrection Demo
```

## Description

```text
Dead Internet Museum is a haunted 3D museum that resurrects obsolete internet platforms as interactive browser experiences.

Built with Three.js, TypeScript and Vite, with a Kiro-assisted development workflow documented in the repository.

Live application:
https://mariyamseemab.github.io/Dead-Internet-Museum/

Source code:
https://github.com/MariyamSeemab/Dead-Internet-Museum

Category:
Kiroween 2026 — Resurrection

The repository includes project specifications, steering rules, save-time hooks and a custom exhibit-curator agent. It also discloses the existing Three.js/gallery foundation and the combination of scripted, manual and Kiro-assisted workflows used during development.

#Kiroween2026 #Kiro #ThreeJS #TypeScript #WebGL #InternetHistory #Resurrection
```

## Tags

```text
Kiroween 2026, Kiro, Dead Internet Museum, Three.js, TypeScript, WebGL, internet history, Geocities, AOL Instant Messenger, Winamp, MySpace, Napster, retro web, digital preservation
```
