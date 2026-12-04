"""Make the demo video (under 3 minutes) of the live Dead Internet Museum.

    python scripts/make_demo_video.py voice      # narration from Amazon Polly (billable, cached by text hash)
    python scripts/make_demo_video.py record     # drive the live site with Playwright (headed Chromium, for WebGL + pointer lock)
    python scripts/make_demo_video.py mix        # put the voice on the recording -> docs/video/dead-internet-museum-demo.mp4
    python scripts/make_demo_video.py all        # voice, record, mix

Polly generative is $30 per million characters; this narration is about 2,300 characters, about $0.07 per full synthesis.
ffmpeg is the imageio-ffmpeg build in D:\\github work\\video-tools (Playwright's bundled ffmpeg only encodes VP8).
Headed Chromium is used because WebGL and pointer lock need a real window: keep the browser window in front while it records.
"""
import hashlib
import json
import os
import re
import subprocess
import sys
import time

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
OUT = os.path.join(ROOT, "docs", "video")
AUDIO = os.path.join(OUT, "audio")
os.makedirs(AUDIO, exist_ok=True)
FFMPEG = os.environ.get("FFMPEG", r"D:\github work\video-tools\imageio_ffmpeg\binaries\ffmpeg-win-x86_64-v9.0.2.exe")
SITE = "https://mariyamseemab.github.io/Dead-Internet-Museum/"
EX = SITE + "exhibits/"
REPO = "https://github.com/MariyamSeemab/Dead-Internet-Museum"
VOICE, ENGINE = "Matthew", os.environ.get("POLLY_ENGINE", "generative")

# id, narration, caption
SCENES = [
    ("intro",
     "This is the Dead Internet Museum, a Kiroween entry in the Resurrection category. "
     "GeoCities, AIM, Winamp, Napster, Flash. About a hundred platforms the web left behind, rebuilt so you can use them again, "
     "inside a haunted museum that runs in your browser.",
     "Dead Internet Museum: dead internet platforms, rebuilt and playable"),
    ("walk",
     "Enter, if you dare. The museum is a Three.js scene with four connected wings. You walk with W A S D and look with the mouse. "
     "Walls have collision, the minimap shows where you are, and a plaque names the nearest exhibit.",
     "Four wings in Three.js: walk with WASD, look with the mouse"),
    ("mood",
     "One button blends between Haunt Mode and Dusk Mode: the fog, the lights and the exposure all shift. "
     "Ghosts float between the exhibits, with pumpkins, cobwebs and flickering sconces.",
     "Haunt Mode and Dusk Mode blend fog, lights and exposure"),
    ("prompt",
     "Click a painting or a piece of dead hardware, like this Adobe Flash painting, and the museum shows when it lived. "
     "Then Explore opens its resurrection.",
     "Click an exhibit, then Explore to bring it back"),
    ("flash",
     "Every exhibit is one self-contained HTML page that copies the original's look and keeps at least one real interaction. "
     "Flash gets its player back, along with the games that made it famous.",
     "Adobe Flash Player: press play"),
    ("crt",
     "The CRT monitor boots into a green phosphor terminal. Type matrix, and the digital rain pours down the tube.",
     "CRT Monitor: type matrix"),
    ("geocities",
     "GeoCities, with the rainbow dividers, the visitor counter and a guestbook you can actually sign.",
     "GeoCities: sign the guestbook"),
    ("aim",
     "AOL Instant Messenger. Open a buddy from the list, send a message, and your buddy types back.",
     "AIM: chat with a buddy"),
    ("music",
     "Winamp plays its playlist with a moving spectrum. And Napster still searches for songs, with the history of why the lawsuits shut it down.",
     "Winamp and Napster"),
    ("modem",
     "And the fifty six K modem dials up, the sound of the internet, one handshake at a time.",
     "56K Dial-Up Modem: connect to the internet"),
    ("kiro",
     "We built it with Kiro. A spec holds the numbered requirements, the design and the task plan. "
     "Steering files keep every exhibit on theme and its facts checkable. Hooks run the type check on save and review each exhibit page, "
     "and a custom exhibit curator agent researches and builds new platforms.",
     "Built with Kiro: spec, steering, hooks and a custom agent"),
    ("close",
     "The Dead Internet Museum. Because the internet never forgets. Walk it yourself at the link below.",
     "mariyamseemab.github.io/Dead-Internet-Museum"),
]


def audio_path(text):
    return os.path.join(AUDIO, hashlib.sha256((ENGINE + VOICE + text).encode()).hexdigest()[:16] + ".mp3")


def duration(path):
    r = subprocess.run([FFMPEG, "-hide_banner", "-i", path], capture_output=True, text=True)
    m = re.search(r"Duration: (\d+):(\d+):([\d.]+)", r.stderr)
    return int(m.group(1)) * 3600 + int(m.group(2)) * 60 + float(m.group(3))


def voice():
    import boto3
    polly = boto3.client("polly", region_name="us-east-1")
    chars = 0
    for sid, text, _ in SCENES:
        p = audio_path(text)
        if os.path.exists(p):
            continue
        r = polly.synthesize_speech(Text=text, OutputFormat="mp3", VoiceId=VOICE, Engine=ENGINE, TextType="text")
        with open(p, "wb") as f:
            f.write(r["AudioStream"].read())
        chars += len(text)
    total = sum(duration(audio_path(t)) for _, t, _ in SCENES)
    print(f"synthesized {chars} new characters ({sum(len(t) for _, t, _ in SCENES)} total) with {ENGINE} {VOICE}; narration {total:.1f} s")
    for sid, text, _ in SCENES:
        print(f"  {sid:<10} {duration(audio_path(text)):5.1f} s")


# ------------------------------------------------------------------------------------------------ recording
def record(dry=False):
    from playwright.sync_api import sync_playwright

    durs = {sid: (duration(audio_path(t)) if os.path.exists(audio_path(t)) else 6.0) for sid, t, _ in SCENES}
    marks, cuts, errors = {}, [], []
    shots = os.path.join(OUT, "dry")
    os.makedirs(shots, exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch(headless=False, args=[
            "--autoplay-policy=no-user-gesture-required", "--window-size=1296,860",
            # keep rendering if another window covers this one
            "--disable-features=CalculateNativeWinOcclusion", "--disable-backgrounding-occluded-windows",
            "--disable-renderer-backgrounding", "--disable-background-timer-throttling"])
        kw = {} if dry else {"record_video_dir": os.path.join(OUT, "raw"), "record_video_size": {"width": 1280, "height": 720}}
        ctx = b.new_context(viewport={"width": 1280, "height": 720}, **kw)
        page = ctx.new_page()
        page.on("pageerror", lambda e: errors.append(str(e)[:200]))
        page.on("dialog", lambda d: d.accept())
        t0 = time.time()
        mouse = [640.0, 360.0]

        def snap(name):
            if dry:
                page.screenshot(path=os.path.join(shots, name + ".png"))

        def caption(text):
            page.evaluate("""(t) => {
                let c = document.getElementById('demo-caption');
                if (!c) {
                    c = document.createElement('div'); c.id = 'demo-caption'; const s = c.style;
                    s.position = 'fixed'; s.left = '50%'; s.top = '14px'; s.transform = 'translateX(-50%)'; s.zIndex = '2147483647';
                    s.background = 'rgba(7,4,12,0.88)'; s.color = '#fff'; s.padding = '9px 20px'; s.borderRadius = '10px';
                    s.font = '600 19px Verdana, Tahoma, sans-serif'; s.border = '1px solid #ff7a00'; s.maxWidth = '820px';
                    s.textAlign = 'center'; s.pointerEvents = 'none'; s.boxShadow = '0 0 18px rgba(255,122,0,0.35)';
                    document.documentElement.appendChild(c);
                }
                c.textContent = t;
            }""", text)

        def look(dx, dy=0.0, secs=1.0, steps=30):
            for _ in range(steps):
                mouse[0] += dx / steps
                mouse[1] += dy / steps
                page.mouse.move(mouse[0], mouse[1])
                time.sleep(secs / steps)

        def walk(key, secs):
            page.keyboard.down(key)
            time.sleep(secs)
            page.keyboard.up(key)
            time.sleep(0.5)

        def scroll(total, secs, steps=24):
            page.mouse.move(640, 420)
            for _ in range(steps):
                page.mouse.wheel(0, total / steps)
                time.sleep(secs / steps)

        def go(url, sel):
            page.goto(url)
            page.wait_for_selector(sel, state="attached", timeout=60000)
            time.sleep(0.8)
            if not page.locator(sel).first.is_visible():
                page.screenshot(path=os.path.join(shots, "hidden_" + re.sub(r"\W", "", sel) + ".png"))

        def hold(start, sid):
            left = start + durs[sid] + 0.7 - time.time()
            if left > 0:
                time.sleep(left)

        # ---- intro (haunted house) is the first thing the site shows
        page.goto(SITE)
        page.wait_for_selector("#enter-gallery-btn", timeout=60000)
        time.sleep(2.5)
        for sid, _, cap in SCENES:
            start = time.time()
            if sid == "close":
                a = time.time() - t0
                page.goto(SITE + "?skipIntro=1")
                page.wait_for_selector("#scene")
                # the scene takes 20-30 s to build while recording; cut until the canvas is no longer blank
                # (a black frame is a ~6 KB PNG, a rendered gallery is 150 KB+)
                for _ in range(90):
                    if len(page.screenshot()) > 150000:
                        break
                    time.sleep(1)
                time.sleep(2)
                cuts.append((a, time.time() - t0 - 0.3))
                start = time.time()
            marks[sid] = start - t0
            caption(cap)
            if sid == "intro":
                page.mouse.move(400, 300)
                for i in range(40):
                    page.mouse.move(400 + i * 12, 300 + (i % 20) * 3)
                    time.sleep(0.12)
                snap("intro")
            elif sid == "walk":
                # Under pointer lock Chrome keeps clientX/Y at the lock point, so every later canvas click
                # raycasts there. Playwright's Escape does not release the lock; exitPointerLock() does.
                page.mouse.move(640, 560)
                page.click("#enter-gallery-btn")
                time.sleep(2.0)
                # re-lock at screen centre so later clicks raycast through the crosshair. Chrome refuses a
                # lock request made too soon after an exit, so retry until the lock is held.
                page.evaluate("document.exitPointerLock()")
                page.mouse.move(640, 360)
                mouse[:] = [640.0, 360.0]
                for _ in range(10):
                    page.bring_to_front()     # pointer lock needs the window to have OS focus
                    time.sleep(1.0)
                    page.mouse.click(640, 360)
                    time.sleep(0.4)
                    if page.evaluate("document.pointerLockElement === document.getElementById('scene')"):
                        break
                else:
                    raise RuntimeError("pointer lock not acquired")
                snap("walk0")
                look(-470, 0, 3.0)        # turn left 67 deg, along the gallery wall
                snap("walk1")
                walk("w", 0.7)
                walk("s", 0.7)
                look(-470, 0, 3.0)        # face the open room with the router
                snap("walk2")
            elif sid == "mood":
                # DOM click() keeps the pointer lock (a real click would land on the locked canvas).
                # No pitch moves here: lost mouse events left the view tilted in one take.
                page.get_by_role("button", name="Haunt Mode").evaluate("b => b.click()")
                time.sleep(3.0)
                snap("mood_dusk")
                look(120, 0, 1.5)
                look(-120, 0, 1.5)
            elif sid == "prompt":
                look(-40, 0, 0.6)         # line up the Adobe Flash painting
                walk("w", 1.5)
                snap("prompt0")
                # walking distance and the floating ghosts vary run to run: sweep the crosshair, click when it
                # turns to a pointer, keep the prompt only if it is the Adobe Flash painting
                opened = False
                sweep = [(0, 0)]
                for dy in (0, -35, 70):
                    sweep += [(-120, dy)] + [(30, 0)] * 8 + [(-120, 0)]
                for dx, dy in sweep:
                    look(dx, dy, 0.3, 8)
                    look(1, 0, 0.2, 2)
                    time.sleep(0.25)
                    if page.evaluate("document.getElementById('scene').style.cursor") != "pointer":
                        continue
                    page.mouse.click(mouse[0], mouse[1])
                    try:
                        page.wait_for_selector("#explore-prompt-open", state="visible", timeout=2000)
                    except Exception:
                        continue
                    if "Flash" in page.inner_text("#explore-prompt-title"):
                        opened = True
                        break
                    page.locator("#explore-prompt-close").evaluate("b => b.click()")
                    time.sleep(0.3)
                if not opened:
                    page.screenshot(path=os.path.join(shots, "fail.png"))
                    raise RuntimeError("could not open the Adobe Flash prompt; re-run record")
                time.sleep(max(2.5, durs[sid] - 3.5))
                snap("prompt1")
                page.locator("#explore-prompt-open").evaluate("b => b.click()")
            elif sid == "flash":
                fr = page.frame_locator("iframe")      # the museum opens exhibits in its viewer modal
                fr.locator("#bigPlay").wait_for(timeout=30000)
                page.evaluate("document.exitPointerLock()")
                caption(cap)
                time.sleep(1.5)
                fr.locator("#bigPlay").click()
                time.sleep(4)
                snap("flash0")
                fr.locator("body").hover()
                scroll(420, 2.5)
                time.sleep(1)
                snap("flash")
            elif sid == "crt":
                go(EX + "crt-monitor/entry.html", "#cmdInput")
                caption(cap)
                time.sleep(1.5)
                page.click("#cmdInput")
                page.keyboard.type("matrix", delay=160)
                time.sleep(0.4)
                page.keyboard.press("Enter")
                time.sleep(max(5, durs[sid] - 3))
                snap("crt")
            elif sid == "geocities":
                go(EX + "geocities-homepage/entry.html", "#name")
                caption(cap)
                time.sleep(1.2)
                page.click("button.btn:has-text('Sign Guestbook')")
                time.sleep(0.8)
                page.locator("#name").scroll_into_view_if_needed()
                page.locator("#name").type("Kiroween visitor", delay=40)
                page.locator("#message").type("Your site is so kewl!! The internet never forgets :)", delay=25)
                page.click("text=Sign It!")
                time.sleep(0.8)
                scroll(320, 1.5, 10)          # show the new guestbook entry
                time.sleep(1)
                snap("geocities")
            elif sid == "aim":
                go(EX + "aim-messenger/entry.html", ".buddy")
                caption(cap)
                time.sleep(1.2)
                page.click(".buddy:has-text('SarahCool94')")
                time.sleep(1.5)
                page.locator("#imInput").type("omg yes!! brb, mom needs the phone line", delay=35)
                page.click(".im-button.primary")
                time.sleep(3.5)
                snap("aim")
            elif sid == "music":
                go(EX + "winamp-player/entry.html", "#play-btn")
                caption(cap)
                time.sleep(1)
                page.click("#play-btn")
                time.sleep(max(4.5, durs[sid] / 2 - 1))
                snap("winamp")
                go(EX + "napster/entry.html", "#searchBox")
                caption(cap)
                page.click(".cat-btn:has-text('Rock')")
                time.sleep(1)
                page.click(".dl-btn >> nth=0")
                time.sleep(2)
                snap("napster")
            elif sid == "modem":
                go(EX + "dial-up-modem/entry.html", "#connectBtn")
                caption(cap)
                time.sleep(1)
                page.click("#connectBtn")
                time.sleep(5)
                snap("modem")
            elif sid == "kiro":
                go(REPO + "/blob/main/.kiro/specs/dead-internet-museum/requirements.md", "article")
                caption(cap)
                time.sleep(1.5)
                scroll(1400, 8, 30)
                go(REPO + "/tree/main/.kiro/hooks", "text=typecheck-on-save.json")
                caption(cap)
                time.sleep(3)
                go(REPO + "/blob/main/.kiro/agents/exhibit-curator.md", "article")
                caption(cap)
                time.sleep(1)
                scroll(500, 4, 12)
                snap("kiro")
            elif sid == "close":
                mouse[:] = [640.0, 360.0]
                page.mouse.move(640, 360)
                page.mouse.click(640, 360)
                time.sleep(0.5)
                look(-700, 0, 4.0)
                snap("close")
            hold(start, sid)
        marks["_end"] = time.time() - t0
        page.close()
        video = None if dry else page.video.path()
        ctx.close()
        b.close()
    info = {"video": video, "marks": marks, "cuts": cuts, "page_errors": errors}
    if not dry:
        json.dump(info, open(os.path.join(OUT, "marks.json"), "w"), indent=1)
    print("recorded", video, {k: round(v, 1) for k, v in marks.items()}, "cuts", cuts, "errors", errors or "none")


def mix():
    info = json.load(open(os.path.join(OUT, "marks.json")))
    marks, video, cuts = info["marks"], info["video"], info["cuts"]
    trim = max(0.0, marks[SCENES[0][0]] - 0.4)
    end = marks["_end"]
    # keep segments on the raw timeline: [trim, end] minus cuts
    keep, s = [], trim
    for a, b in sorted(cuts):
        keep.append((s, a))
        s = b
    keep.append((s, end))

    def out_t(t):  # raw time -> output time
        o = 0.0
        for a, b in keep:
            if t >= b:
                o += b - a
            elif t >= a:
                return o + t - a
        return o

    cmd = [FFMPEG, "-y", "-hide_banner", "-loglevel", "error", "-i", video]
    for _, text, _ in SCENES:
        cmd += ["-i", audio_path(text)]
    filt = [f"[0:v]trim=start={a:.3f}:end={b:.3f},setpts=PTS-STARTPTS[v{i}]" for i, (a, b) in enumerate(keep)]
    filt.append("".join(f"[v{i}]" for i in range(len(keep))) + f"concat=n={len(keep)}:v=1:a=0[vout]")
    labels = []
    for i, (sid, _, _) in enumerate(SCENES, start=1):
        ms = int((out_t(marks[sid]) + 0.25) * 1000)
        filt.append(f"[{i}:a]adelay={ms}|{ms}[a{i}]")
        labels.append(f"[a{i}]")
    filt.append("".join(labels) + f"amix=inputs={len(SCENES)}:normalize=0[aout]")
    total = sum(b - a for a, b in keep)
    out = os.path.join(OUT, "dead-internet-museum-demo.mp4")
    cmd += ["-filter_complex", ";".join(filt), "-map", "[vout]", "-map", "[aout]", "-c:v", "libx264", "-crf", "20", "-preset", "medium",
            "-pix_fmt", "yuv420p", "-r", "25", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", "-t", f"{total:.2f}", out]
    subprocess.run(cmd, check=True)
    times = {sid: round(out_t(marks[sid]), 1) for sid, _, _ in SCENES}
    json.dump(times, open(os.path.join(OUT, "scene-times.json"), "w"), indent=1)
    print(f"wrote {out}: {duration(out):.1f} s, {os.path.getsize(out) / 1e6:.1f} MB; scene starts {times}")


if __name__ == "__main__":
    cmd = sys.argv[1]
    if cmd == "all":
        voice(); record(); mix()
    elif cmd == "dry":
        record(dry=True)
    else:
        {"voice": voice, "record": record, "mix": mix}[cmd]()
