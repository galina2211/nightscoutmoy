"""«Третий подозреваемый» — Серия 4. Седьмое воспоминание (зрители выбрали A — сесть в кресло)."""
import importlib.util
import json
import math
import os
import random
import subprocess
import sys

import cairo
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, ROOT)
from characters import Pose, draw_character, draw_head_only, smooth  # noqa: E402

os.environ.setdefault("EP_LANG", "ru")
_spec = importlib.util.spec_from_file_location("ep03_engine", os.path.join(ROOT, "ep03", "episode.py"))
E3 = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(E3)
E2, U = E3.E2, E3.U
text, wrap, rrect, outlined, place = U.text, U.wrap, U.rrect, U.outlined, U.place
vignette, grade, overlay, cam_keys, apply_cam = U.vignette, U.grade, U.overlay, U.cam_keys, U.apply_cam
ease, lerp, blink = U.ease, U.lerp, U.blink

W, H, FPS = 1080, 1920, 30
BLACK = (0.04, 0.03, 0.05)
RED = (0.86, 0.05, 0.10)
CYAN = (0.35, 0.9, 1.0)
LANG = os.environ.get("EP_LANG", "ru")
SUF = "" if LANG == "uk" else "_" + LANG

LINES = {}
for k, who, txt in json.load(open(os.path.join(HERE, f"lines{SUF}.json"), encoding="utf-8"))["lines"]:
    LINES[k] = dict(who=who, text=" ".join(w for w in txt.split() if not (w.startswith("[") or w.endswith("]"))))


def audio_path(k):
    return os.path.join(HERE, "audio" + SUF, f"{k}.mp3")


def has_audio(k):
    f = audio_path(k)
    return os.path.exists(f) and os.path.getsize(f) > 2000


def dur(k):
    if has_audio(k):
        return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0",
                                     audio_path(k)], capture_output=True, text=True).stdout)
    return max(1.0, len(LINES[k]["text"]) / 14 + 0.4)


EVENTS, BEATS, SFX = [], [], []


def ev(k):
    return [e for e in EVENTS if e[0] == k][0]


def build():
    def say(k, at, gap=0.3):
        d = dur(k)
        EVENTS.append((k, at, d))
        return at + d + gap

    def beat(name, a, b):
        BEATS.append(dict(name=name, start=a, end=b))
        return b

    SFX.append(("boom", 0.1))
    t = beat("recap", 0, max(say("n0", 0.4), 7.6))
    a = t
    SFX.append(("hum", t))
    t = say("v1", t + 0.8)
    t = say("m1", t)
    SFX.append(("lightoff", t))
    t = beat("chair", a, t + 1.2)
    a = t
    SFX.append(("sting", t))
    SFX.append(("thunder", t + 0.3))
    t = beat("bridge", a, say("v2", t + 1.2) + 0.6)
    a = t
    SFX.append(("thunder", t + 0.1))
    t = beat("hands", a, say("m2", t + 1.0) + 0.8)
    a = t
    SFX.append(("sting", t))
    SFX.append(("lightoff", t + 0.2))
    t = say("e1", t + 0.6)
    t = say("v3", t)
    t = beat("burst", a, t + 0.2)
    a = t
    t = beat("wake", a, say("m3", t + 0.4) + 0.3)
    a = t
    t = say("e2", t)
    SFX.append(("sting", t))
    t = say("v4", t)
    t = beat("standoff", a, t + 0.8)
    a = t
    SFX.append(("boom", t))
    beat("choice", a, max(say("n1", t + 0.6) + 3.0, a + 12.0))
    return BEATS[-1]["end"]


TOTAL = build()
_ENV = {}


def envelope(k):
    if k not in _ENV:
        raw = subprocess.run(["ffmpeg", "-v", "error", "-i", audio_path(k), "-ac", "1", "-ar", "8000", "-f", "s16le", "-"],
                             capture_output=True).stdout
        a = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768
        n = len(a) // 80
        rms = np.sqrt((a[: n * 80].reshape(n, 80) ** 2).mean(1))
        _ENV[k] = np.clip((rms / (np.percentile(rms, 95) + 1e-6) - 0.12) * 1.4, 0, 1)
    return _ENV[k]


def talking(who, t):
    for k, st, d in EVENTS:
        if LINES[k]["who"] == who and st <= t < st + d and has_audio(k):
            env = envelope(k)
            i = int((t - st) * 100)
            return float(env[i]) if 0 <= i < len(env) else 0.0
    return 0.0


def speaking_now(t):
    for k, st, d in EVENTS:
        if st <= t < st + d:
            return k, st, d
    return None


# ================================================================ PROPS
CHAIR_X, CHAIR_Y = 540, 1640
MARK_SIT = (540, 1760, 0.95)   # feet position for Mark sitting in the chair


def chair_back(ctx, t):
    ctx.save()
    ctx.translate(CHAIR_X, CHAIR_Y)
    # wires from helmet arm to the floor
    for k in range(5):
        ctx.move_to(-60 + k * 30, -700)
        ctx.curve_to(-220 + k * 20, -560, -320, -200, -380 + k * 25, 140)
        ctx.set_source_rgb(0.1, 0.1, 0.12)
        ctx.set_line_width(5)
        ctx.stroke()
    ctx.move_to(170, -560)
    ctx.curve_to(190, -700, 120, -760, 60, -720)
    ctx.set_source_rgb(*BLACK)
    ctx.set_line_width(14)
    ctx.stroke()
    rrect(ctx, -140, -640, 280, 540, 50)
    outlined(ctx, (0.85, 0.88, 0.90), 8)
    rrect(ctx, -110, -610, 220, 480, 40)
    ctx.set_source_rgb(0.45, 0.10, 0.12)
    ctx.fill()
    ctx.rectangle(-24, -40, 48, 40)
    outlined(ctx, (0.55, 0.58, 0.60), 6)
    rrect(ctx, -140, -10, 280, 30, 10)
    outlined(ctx, (0.55, 0.58, 0.60), 6)
    ctx.restore()


def chair_front(ctx, t, straps=True):
    ctx.save()
    ctx.translate(CHAIR_X, CHAIR_Y)
    for side in (-1, 1):
        rrect(ctx, side * 175 - 32, -300, 64, 200, 20)
        outlined(ctx, (0.85, 0.88, 0.90), 6)
        if straps:
            ctx.rectangle(side * 175 - 38, -250, 76, 24)
            outlined(ctx, (0.25, 0.18, 0.12), 4)
    ctx.restore()


def helmet(ctx, t, glow=1.0, down=1.0):
    x, fy, s = MARK_SIT
    hy = fy - (862 - 200 + 75) * s - (1 - down) * 260
    ctx.save()
    ctx.translate(x, hy)
    ctx.move_to(-110, 40)
    ctx.curve_to(-110, -150, 110, -150, 110, 40)
    ctx.close_path()
    outlined(ctx, (0.80, 0.84, 0.88), 8)
    ctx.rectangle(-118, 30, 236, 26)
    outlined(ctx, (0.55, 0.58, 0.60), 6)
    for k in range(5):
        ctx.arc(-70 + k * 35, -40, 10, 0, 6.3)
        ctx.set_source_rgba(*CYAN, 0.3 + 0.7 * glow * (0.5 + 0.5 * math.sin(t * 9 + k)))
        ctx.fill()
    if glow > 0.5:
        g = cairo.RadialGradient(0, -20, 10, 0, -20, 300)
        g.add_color_stop_rgba(0, *CYAN, 0.35 * glow)
        g.add_color_stop_rgba(1, *CYAN, 0)
        ctx.arc(0, -20, 300, 0, 6.3)
        ctx.set_source(g)
        ctx.fill()
        # sparks / electric arcs
        rnd = random.Random(int(t * 15))
        for _ in range(3):
            ctx.move_to(rnd.uniform(-100, 100), -100)
            for _k in range(4):
                ctx.rel_line_to(rnd.uniform(-40, 40), rnd.uniform(-50, -10))
            ctx.set_source_rgba(0.8, 1, 1, 0.8 * glow)
            ctx.set_line_width(3)
            ctx.stroke()
    ctx.restore()


def mark_seated(ctx, t, pose, glow=1.0, down=1.0, straps=True):
    chair_back(ctx, t)
    pose.legs = "sit"
    pose.arms = pose.arms if pose.arms != "down" else "table"
    x, y, s = MARK_SIT
    place(ctx, "MARK", x, y, s, pose)
    chair_front(ctx, t, straps)
    helmet(ctx, t, glow, down)


# ---------------------------------------------------------------- MEMORY (bridge)
def bridge_bg(ctx, t, flash=0.0):
    g = cairo.LinearGradient(0, -400, 0, 1300)
    g.add_color_stop_rgb(0, 0.05 + flash, 0.04 + flash, 0.06 + flash)
    g.add_color_stop_rgb(1, 0.18, 0.10, 0.10)
    ctx.rectangle(-700, -600, 2500, 2000)
    ctx.set_source(g)
    ctx.fill()
    # distant city
    rnd = random.Random(11)
    x = -700
    while x < 1800:
        w = rnd.uniform(60, 140)
        h = rnd.uniform(150, 420)
        ctx.rectangle(x, 1000 - h, w, h)
        ctx.set_source_rgb(0.08, 0.05, 0.06)
        ctx.fill()
        for wy in range(int(1000 - h + 20), 990, 34):
            for wx in range(int(x + 10), int(x + w - 10), 22):
                if rnd.random() < 0.25:
                    ctx.rectangle(wx, wy, 8, 12)
                    ctx.set_source_rgba(1, 0.7, 0.4, 0.5)
                    ctx.fill()
        x += w + 8
    # river
    ctx.rectangle(-700, 1000, 2500, 300)
    ctx.set_source_rgb(0.06, 0.05, 0.07)
    ctx.fill()
    for k in range(14):
        y = 1020 + k * 20
        ctx.move_to(-700, y)
        ctx.line_to(1800, y + math.sin(t + k) * 6)
        ctx.set_source_rgba(1, 0.6, 0.4, 0.05)
        ctx.set_line_width(3)
        ctx.stroke()
    # bridge deck + railing (behind characters)
    ctx.rectangle(-700, 1300, 2500, 900)
    ctx.set_source_rgb(0.16, 0.13, 0.13)
    ctx.fill()
    ctx.rectangle(-700, 1200, 2500, 26)
    outlined(ctx, (0.25, 0.22, 0.22), 6)
    for x in range(-700, 1800, 70):
        ctx.rectangle(x, 1226, 14, 80)
        ctx.set_source_rgb(*BLACK)
        ctx.fill()
    ctx.rectangle(-700, 1296, 2500, 14)
    ctx.set_source_rgb(*BLACK)
    ctx.fill()
    # bridge lamps
    for lx in (-100, 1150):
        ctx.rectangle(lx - 10, 600, 20, 700)
        outlined(ctx, (0.12, 0.10, 0.10), 5)
        ctx.arc(lx, 590, 26, 0, 6.3)
        outlined(ctx, (1, 0.85, 0.5), 5)


def red_folder(ctx, x, y, s=1.0, rot=0.0, blood=False):
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(rot)
    ctx.scale(s, s)
    rrect(ctx, -70, -50, 140, 100, 6)
    outlined(ctx, (0.70, 0.08, 0.10), 6)
    ctx.rectangle(-50, -20, 100, 14)
    ctx.set_source_rgb(1, 1, 1)
    ctx.fill()
    if blood:
        ctx.arc(30, 20, 14, 0, 6.3)
        ctx.arc(10, 30, 8, 0, 6.3)
        ctx.set_source_rgb(0.4, 0.0, 0.02)
        ctx.fill()
    ctx.restore()


def memory_fx(ctx, t, strength=1.0):
    """sepia-red flashback grade + scratches + frame jitter"""
    grade(ctx, (1.0, 0.55, 0.45), 0.55 * strength)
    rnd = random.Random(int(t * 24))
    for _ in range(5):
        x = rnd.uniform(0, W)
        ctx.move_to(x, 0)
        ctx.line_to(x + rnd.uniform(-20, 20), H)
        ctx.set_source_rgba(1, 0.9, 0.8, 0.10 * strength)
        ctx.set_line_width(rnd.uniform(1, 3))
        ctx.stroke()
    for _ in range(30):
        ctx.arc(rnd.uniform(0, W), rnd.uniform(0, H), rnd.uniform(1, 4), 0, 6.3)
        ctx.set_source_rgba(0, 0, 0, 0.4 * strength)
        ctx.fill()
    # rounded "memory" frame
    g = cairo.RadialGradient(W / 2, H / 2, H * 0.30, W / 2, H / 2, H * 0.62)
    g.add_color_stop_rgba(0, 1, 1, 1, 0)
    g.add_color_stop_rgba(1, 1, 0.95, 0.9, 0.55 * strength)
    ctx.rectangle(0, 0, W, H)
    ctx.set_source(g)
    ctx.fill()


def glitch(ctx, t, amount):
    if amount <= 0:
        return
    rnd = random.Random(int(t * 30))
    for _ in range(int(6 * amount) + 1):
        y = rnd.uniform(0, H)
        h = rnd.uniform(10, 80)
        ctx.rectangle(0, y, W, h)
        ctx.set_source_rgba(*rnd.choice([CYAN, RED, (1, 1, 1)]), 0.25 * amount)
        ctx.fill()


# ================================================================ SCENES
def scene_recap(ctx, t, b, lt):
    ctx.set_source_rgb(0.03, 0.02, 0.04)
    ctx.paint()
    a = ease(lt / 0.4) * (1 - ease((lt - 3.4) / 0.4))
    if a > 0:
        text(ctx, "ВЫ ВЫБРАЛИ", W / 2, 360, 80, "Russo One", (1, 1, 1), stroke=8, alpha=a)
        ctx.push_group()
        E3.choice_card(ctx, W / 2, 960, "A", ["СЕСТЬ", "В КРЕСЛО"], "и вернуть память", (0.80, 0.10, 0.12),
                       max(0.0, math.sin(lt * 4)), "chair", t)
        ctx.pop_group_to_source()
        ctx.paint_with_alpha(a)
    a2 = ease((lt - 3.7) / 0.5)
    if a2 > 0:
        text(ctx, "ТРЕТИЙ", W / 2, 820, 130, "Russo One", (1, 1, 1), stroke=10, alpha=a2)
        text(ctx, "ПОДОЗРЕВАЕМЫЙ", W / 2, 940, 100, "Russo One", RED, stroke=10, alpha=a2)
        text(ctx, "СЕРИЯ 4 · СЕДЬМОЕ ВОСПОМИНАНИЕ", W / 2, 1050, 48, "Oswald", (0.9, 0.9, 0.9), stroke=6, alpha=a2)
    vignette(ctx, 0.8)


def scene_chair(ctx, t, b, lt):
    L = b["end"] - b["start"]
    down = ease(lt / 1.5)
    glow = 0.3 + 0.7 * ease((lt - (L - 1.4)) / 0.6)
    mark = Pose(breath=t, blink=blink(t, 0.3), look=0.6, expr="worried", mouth=talking("MARK", t))
    if t >= ev("m1")[1]:
        mark.expr = "angry"
        mark.look = 0.0
    victor = Pose(breath=t, blink=blink(t, 2.0), look=-0.9, expr="calm", mouth=talking("VICTOR", t), blood=False)
    keys = [(0, 560, 1150, 1.0)]
    for k, st, d in EVENTS:
        if b["start"] <= st < b["end"]:
            tg = (540, 1150, 1.9) if LINES[k]["who"] == "MARK" else (880, 1150, 1.7)
            keys += [(st - b["start"], *tg), (st - b["start"] + d, *tg)]
    keys.append((L, 540, 1100, 2.4))
    cam = cam_keys(lt, keys)
    ctx.save()
    apply_cam(ctx, *cam, t=t, shake=4 * glow if lt > L - 1.2 else 0)
    E3.memory_room(ctx, t)
    mark_seated(ctx, t, mark, glow, down)
    place(ctx, "VICTOR", 900, 1830, 0.92, victor)
    ctx.restore()
    grade(ctx, (0.85, 1.0, 1.0), 0.2)
    vignette(ctx, 0.85)
    if lt > L - 0.5:
        overlay(ctx, (1, 1, 1), ease((lt - (L - 0.5)) / 0.5))


def scene_bridge(ctx, t, b, lt):
    L = b["end"] - b["start"]
    flash = 0.5 if 0.3 < lt < 0.45 else 0.0
    victor = Pose(breath=t, blink=blink(t, 2.0), look=0.9, expr="angry", mouth=talking("VICTOR", t), blood=False,
                  arms="point")
    mark = Pose(breath=t, blink=blink(t, 0.3), look=-0.9, expr="angry")
    eva = Pose(breath=t, blink=blink(t, 1.1), look=-0.6, expr="worried")
    artem = Pose(breath=t, blink=blink(t, 1.7), look=-0.6, expr="shock")
    artem.blood = False
    v2 = ev("v2")
    cam = cam_keys(lt, [(0, 540, 1150, 1.0), (1.2, 540, 1150, 1.0), (v2[1] - b["start"] + 0.4, 300, 1120, 1.6),
                        (L, 300, 1110, 1.8)])
    ctx.save()
    apply_cam(ctx, *cam, t=t)
    bridge_bg(ctx, t, flash)
    place(ctx, "EVA", 940, 1840, 0.84, eva)
    place(ctx, "ARTEM", 720, 1860, 0.86, artem)
    place(ctx, "MARK", 470, 1900, 0.94, mark)
    place(ctx, "VICTOR", 170, 1880, 0.92, victor)
    red_folder(ctx, 50, 1500, 1.0, -0.2)
    E2.rain_layer(ctx, t, -700, 1800, -600, 2200, 220, 0.35)
    ctx.restore()
    memory_fx(ctx, t)
    overlay(ctx, (1, 1, 1), 1 - ease(lt / 0.6))
    a = ease((lt - 0.5) / 0.4) * (1 - ease((lt - 2.6) / 0.4))
    if a > 0:
        text(ctx, "ВОСПОМИНАНИЕ № 7", W / 2, 300, 70, "Russo One", (1, 1, 1), stroke=8, alpha=a)
        text(ctx, "мост, ночь убийства", W / 2, 380, 48, "Caveat", (1, 0.9, 0.8), stroke=5, alpha=a)


def scene_hands(ctx, t, b, lt):
    L = b["end"] - b["start"]
    # lightning, then Mark alone on the bridge, folder on the ground, blood on his hands
    flash = 0.7 if (0.1 < lt < 0.22 or 0.35 < lt < 0.42) else 0.0
    mark = Pose(breath=t, blink=blink(t, 0.3), look=0.0, look_y=1.0, expr="shock", arms="photo",
                mouth=talking("MARK", t))
    cam = cam_keys(lt, [(0, 540, 1150, 1.0), (0.8, 480, 1250, 1.6), (L, 470, 1230, 2.1)])
    ctx.save()
    apply_cam(ctx, *cam, t=t, shake=3)
    bridge_bg(ctx, t, flash)
    place(ctx, "MARK", 470, 1900, 0.96, mark)
    # blood on his hands (hands at the 'photo' pose position)
    x, fy, s = 470, 1900, 0.96
    for hx in (-40, 40):
        ctx.arc(x + hx * s, fy - 560 * s, 20 * s, 0, 6.3)
        ctx.set_source_rgba(0.55, 0.0, 0.03, 0.9)
        ctx.fill()
        for k in range(3):
            ctx.move_to(x + hx * s + (k - 1) * 8, fy - 545 * s)
            ctx.line_to(x + hx * s + (k - 1) * 8, fy - 545 * s + 30 + k * 12 + lt * 15)
            ctx.set_source_rgba(0.55, 0.0, 0.03, 0.9)
            ctx.set_line_width(5)
            ctx.stroke()
    red_folder(ctx, 760, 1780, 1.1, 0.5, blood=True)
    E2.rain_layer(ctx, t, -700, 1800, -600, 2200, 220, 0.35)
    ctx.restore()
    memory_fx(ctx, t)
    overlay(ctx, (1, 1, 1), flash * 0.6)
    glitch(ctx, t, max(0.0, (lt - (L - 0.6)) / 0.6))


def scene_burst(ctx, t, b, lt):
    L = b["end"] - b["start"]
    mark = Pose(breath=t, blink=1.0, expr="worried", tilt=6)
    eva = Pose(breath=t, blink=blink(t, 1.1), look=0.7, expr="angry", mouth=talking("EVA", t))
    victor = Pose(breath=t, blink=blink(t, 2.0), look=-0.8, expr="angry", mouth=talking("VICTOR", t), blood=False)
    ex = lerp(-300, 180, ease(lt / 0.8))
    walking = lt < 0.8
    eva.legs = "walk" if walking else "stand"
    eva.walk = lt * 9
    spark = 1.0 if int(t * 12) % 3 == 0 and lt < 2.0 else 0.0
    keys = [(0, 540, 1150, 1.0)]
    for k, st, d in EVENTS:
        if b["start"] <= st < b["end"]:
            tg = (200, 1130, 1.6) if LINES[k]["who"] == "EVA" else (880, 1140, 1.6)
            keys += [(st - b["start"], *tg), (st - b["start"] + d, *tg)]
    cam = cam_keys(lt, keys)
    ctx.save()
    apply_cam(ctx, *cam, t=t, shake=5 if lt < 1.5 else 1)
    E3.memory_room(ctx, t)
    mark_seated(ctx, t, mark, glow=spark, down=1.0)
    place(ctx, "VICTOR", 900, 1830, 0.92, victor)
    place(ctx, "EVA", ex, 1850, 0.9, eva)
    # torn cables in Eva's hand
    if lt > 0.8:
        ctx.move_to(ex + 100, 1850 - 380)
        ctx.curve_to(ex + 280, 1500, 360, 1500, 300, 1650)
        ctx.set_source_rgb(*BLACK)
        ctx.set_line_width(8)
        ctx.stroke()
    ctx.restore()
    grade(ctx, (0.85, 1.0, 1.0), 0.2)
    overlay(ctx, (0, 0, 0), 0.55 if int(t * 10) % 4 == 0 and lt < 2.5 else 0.0)
    overlay(ctx, (0.8, 1, 1), spark * 0.25)
    vignette(ctx, 0.85)
    glitch(ctx, t, 1 - ease(lt / 0.6))


def scene_wake(ctx, t, b, lt):
    L = b["end"] - b["start"]
    mark = Pose(breath=t * 2.5, blink=blink(t, 0.3), look=0.0, expr="shock", mouth=talking("MARK", t))
    cam = cam_keys(lt, [(0, 540, 1120, 2.2), (L, 540, 1100, 2.7)])
    ctx.save()
    apply_cam(ctx, *cam, t=t, shake=3)
    E3.memory_room(ctx, t)
    mark_seated(ctx, t, mark, glow=0.0, down=0.0, straps=False)
    ctx.restore()
    grade(ctx, (0.85, 1.0, 1.0), 0.2)
    vignette(ctx, 0.9)
    # memory flashes on top
    if int(t * 6) % 5 == 0:
        ctx.save()
        ctx.push_group()
        ctx.translate(0, 0)
        bridge_bg(ctx, t)
        memory_fx(ctx, t)
        ctx.pop_group_to_source()
        ctx.paint_with_alpha(0.35)
        ctx.restore()


def scene_standoff(ctx, t, b, lt):
    L = b["end"] - b["start"]
    mark = Pose(breath=t * 2, blink=blink(t, 0.3), look=0.0, expr="worried", legs="stand")
    eva = Pose(breath=t, blink=blink(t, 1.1), look=0.8, expr="worried", mouth=talking("EVA", t), arms="point")
    victor = Pose(breath=t, blink=blink(t, 2.0), look=-0.8, expr="calm", mouth=talking("VICTOR", t), blood=False,
                  arms="cross")
    v4 = ev("v4")
    if t >= v4[1]:
        mark.look = 0.8
        victor.expr = "smirk"
    keys = [(0, 540, 1150, 1.0)]
    for k, st, d in EVENTS:
        if b["start"] <= st < b["end"]:
            tg = (180, 1130, 1.7) if LINES[k]["who"] == "EVA" else (880, 1140, 1.7)
            keys += [(st - b["start"], *tg), (st - b["start"] + d, *tg)]
    keys.append((L, 540, 1100, 1.6))
    cam = cam_keys(lt, keys)
    ctx.save()
    apply_cam(ctx, *cam, t=t)
    E3.memory_room(ctx, t)
    E3.memory_chair(ctx, t, 760, 1640, 0.8, glow=0.2)
    place(ctx, "EVA", 180, 1850, 0.9, eva)
    place(ctx, "MARK", 520, 1900, 0.98, mark)
    place(ctx, "VICTOR", 900, 1830, 0.92, victor)
    ctx.restore()
    grade(ctx, (0.85, 1.0, 1.0), 0.2)
    vignette(ctx, 0.85)


def choice_card(ctx, x, y, letter, title, sub, accent, pulse, who):
    ctx.save()
    ctx.translate(x, y)
    s = 1 + pulse * 0.03
    ctx.scale(s, s)
    rrect(ctx, -230, -330, 460, 760, 26)
    outlined(ctx, (0.08, 0.08, 0.10), 9)
    rrect(ctx, -230, -330, 460, 760, 26)
    ctx.set_source_rgb(*accent)
    ctx.set_line_width(8)
    ctx.stroke()
    ctx.save()
    rrect(ctx, -205, -305, 410, 420, 18)
    ctx.clip()
    g = cairo.LinearGradient(0, -305, 0, 115)
    g.add_color_stop_rgb(0, accent[0] * 0.6, accent[1] * 0.6, accent[2] * 0.6)
    g.add_color_stop_rgb(1, 0.05, 0.05, 0.07)
    ctx.set_source(g)
    ctx.paint()
    ctx.translate(0, 860)
    ctx.scale(1.15, 1.15)
    if who == "EVA":
        draw_character(ctx, "EVA", Pose(expr="worried", look=0.3))
    else:
        draw_character(ctx, "VICTOR", Pose(expr="smirk", look=-0.3, blood=False))
    ctx.restore()
    rrect(ctx, -205, -305, 410, 420, 18)
    ctx.set_source_rgb(*BLACK)
    ctx.set_line_width(6)
    ctx.stroke()
    ctx.arc(-170, -290, 62, 0, 6.3)
    outlined(ctx, accent, 7)
    text(ctx, letter, -170, -262, 84, "Russo One", (1, 1, 1))
    for i, ln in enumerate(title):
        text(ctx, ln, 0, 200 + i * 66, 60, "Russo One", (1, 1, 1))
    text(ctx, sub, 0, 200 + len(title) * 66 + 20, 38, "Oswald", (0.85, 0.85, 0.85), bold=False)
    ctx.restore()


def scene_choice(ctx, t, b, lt):
    g = cairo.LinearGradient(0, 0, 0, H)
    g.add_color_stop_rgb(0, 0.12, 0.02, 0.03)
    g.add_color_stop_rgb(1, 0.02, 0.02, 0.04)
    ctx.set_source(g)
    ctx.paint()
    for y in range(0, H, 6):
        ctx.rectangle(0, y, W, 2)
        ctx.set_source_rgba(0, 0, 0, 0.18)
        ctx.fill()
    text(ctx, "КОМУ ВЕРИТЬ", W / 2, 230, 104, "Russo One", (1, 1, 1), stroke=10)
    text(ctx, "МАРКУ?", W / 2, 340, 104, "Russo One", RED, stroke=10)
    for i, (x, letter, title, sub, acc, who) in enumerate((
            (290, "A", ["БЕЖАТЬ", "С ЕВОЙ"], "она спасает его?", (0.07, 0.55, 0.42), "EVA"),
            (790, "B", ["ОСТАТЬСЯ", "С ВИКТОРОМ"], "досмотреть память", (0.80, 0.10, 0.12), "VICTOR"))):
        a = ease((lt - 0.4 - i * 0.35) / 0.4)
        if a <= 0:
            continue
        ctx.save()
        ctx.translate(0, (1 - a) * 400)
        ctx.push_group()
        choice_card(ctx, x, 840, letter, title, sub, acc, max(0.0, math.sin((lt - i * 0.5) * 4)), who)
        ctx.pop_group_to_source()
        ctx.paint_with_alpha(a)
        ctx.restore()
    a = ease((lt - 1.3) / 0.4)
    ctx.arc(540, 840, 62, 0, 6.3)
    outlined(ctx, (0.95, 0.95, 0.95), 7, alpha=a)
    text(ctx, "VS", 540, 862, 58, "Russo One", BLACK, alpha=a)
    a = ease((lt - 1.8) / 0.4)
    text(ctx, "Пиши  A  или  B", W / 2, 1360, 84, "Russo One", (1, 0.85, 0.15), stroke=10, alpha=a)
    text(ctx, "в комментариях", W / 2, 1450, 70, "Russo One", (1, 1, 1), stroke=9, alpha=a)
    ctx.save()
    ctx.translate(W / 2, 1530 + math.sin(lt * 6) * 8)
    ctx.move_to(-50, 0)
    ctx.line_to(50, 0)
    ctx.line_to(0, 60)
    ctx.close_path()
    outlined(ctx, (1, 0.85, 0.15), 6, alpha=a)
    ctx.restore()
    a = ease((lt - 3.0) / 0.4)
    text(ctx, "Твой выбор определит серию 5", W / 2, 1660, 46, "Oswald", (0.85, 0.85, 0.85), alpha=a)
    vignette(ctx, 0.7)


def subtitles(ctx, t):
    sp = speaking_now(t)
    if not sp:
        return
    k, st, d = sp
    who = LINES[k]["who"]
    if who == "NARR":
        return
    nm, nc = {"MARK": ("МАРК", (0.95, 0.75, 0.35)), "VICTOR": ("ВИКТОР", (0.95, 0.95, 0.95)),
              "EVA": ("ЕВА", (0.35, 0.95, 0.70))}[who]
    if k in ("v2", "m2"):
        nm += " (воспоминание)"
    lines = wrap(ctx, LINES[k]["text"], 58, "Oswald", 880)
    a = ease((t - st) / 0.15) * (1 - ease((t - st - d + 0.1) / 0.2))
    y0 = 1540 - (len(lines) - 1) * 72
    text(ctx, nm, W / 2, y0 - 70, 40, "Russo One", nc, stroke=7, alpha=a)
    for i, l in enumerate(lines):
        text(ctx, l, W / 2, y0 + i * 72, 58, "Oswald", (1, 1, 1), stroke=9, alpha=a)


SCENE_FN = {"recap": scene_recap, "chair": scene_chair, "bridge": scene_bridge, "hands": scene_hands,
            "burst": scene_burst, "wake": scene_wake, "standoff": scene_standoff, "choice": scene_choice}
FADES = {"chair", "choice"}


def render_frame(i, surf=None):
    t = i / FPS
    if surf is None:
        surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H)
    ctx = cairo.Context(surf)
    ctx.set_source_rgb(0, 0, 0)
    ctx.paint()
    b = next((bb for bb in BEATS if bb["start"] <= t < bb["end"]), BEATS[-1])
    lt = t - b["start"]
    ctx.save()
    SCENE_FN[b["name"]](ctx, t, b, lt)
    ctx.restore()
    subtitles(ctx, t)
    if b["name"] in FADES and lt < 0.25:
        overlay(ctx, (0, 0, 0), 1 - lt / 0.25)
    nb = [bb for bb in BEATS if bb["start"] >= b["end"] - 1e-6]
    if nb and nb[0]["name"] in FADES and b["end"] - t < 0.2:
        overlay(ctx, (0, 0, 0), 1 - (b["end"] - t) / 0.2)
    for name, st in SFX:
        if name == "sting" and 0 <= t - st < 0.25:
            overlay(ctx, RED, 0.25 * (1 - (t - st) / 0.25))
    surf.flush()
    return surf


if __name__ == "__main__":
    print("TOTAL", TOTAL)
    for b in BEATS:
        print(f'{b["name"]:10s} {b["start"]:6.2f} {b["end"]:6.2f}')
    for tt in map(float, sys.argv[1:]):
        render_frame(int(tt * FPS)).write_to_png(f"/tmp/claude-0/s/050046272714/scratchpad/k_{tt:06.2f}.png")
