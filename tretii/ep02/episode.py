"""«Третий подозреваемый» — Серия 2. Ужин с мертвецом (зрители выбрали B — Ева)."""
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

# shared drawing utilities from episode 1 (same look across the series)
os.environ.setdefault("EP_LANG", "ru")
_spec = importlib.util.spec_from_file_location("ep01_engine", os.path.join(ROOT, "ep01", "episode.py"))
U = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(U)
text, wrap, rrect, outlined, place = U.text, U.wrap, U.rrect, U.outlined, U.place
vignette, grade, overlay, cam_keys, apply_cam = U.vignette, U.grade, U.overlay, U.cam_keys, U.apply_cam
ease, lerp, blink = U.ease, U.lerp, U.blink

W, H, FPS = 1080, 1920, 30
BLACK = (0.04, 0.03, 0.05)
RED = (0.86, 0.05, 0.10)
LANG = os.environ.get("EP_LANG", "ru")
SUF = "" if LANG == "uk" else "_" + LANG

LINES = {}
_d = json.load(open(os.path.join(HERE, f"lines{SUF}.json"), encoding="utf-8"))
for k, who, txt in _d["lines"]:
    clean = " ".join(w for w in txt.split() if not (w.startswith("[") or w.endswith("]")))
    LINES[k] = dict(who=who, text=clean)


def audio_path(k):
    return os.path.join(HERE, "audio" + SUF, f"{k}.mp3")


def has_audio(k):
    f = audio_path(k)
    return os.path.exists(f) and os.path.getsize(f) > 2000


def dur(k):
    if has_audio(k):
        out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", audio_path(k)],
                             capture_output=True, text=True).stdout
        return float(out)
    return max(1.0, len(LINES[k]["text"]) / 14 + 0.4)


EVENTS, BEATS, SFX = [], [], []


def ev(k):
    return [e for e in EVENTS if e[0] == k][0]


def beat_of(name):
    return [b for b in BEATS if b["name"] == name][0]


def build():
    def say(k, at, gap=0.3):
        d = dur(k)
        EVENTS.append((k, at, d))
        return at + d + gap

    def beat(name, a, b):
        BEATS.append(dict(name=name, start=a, end=b))
        return b

    SFX.append(("boom", 0.1))
    t = say("n0", 0.4)
    t = beat("recap", 0, max(t, 6.8))
    a = t
    SFX.append(("steps", t + 0.2))
    t = say("m1", t + 1.6)
    t = beat("street", a, max(t + 0.4, a + 5.4))
    a = t
    SFX.append(("whoosh", t - 0.15))
    t = say("m2", t + 1.0)
    t = beat("window", a, t + 0.3)
    a = t
    SFX.append(("bell", t + 0.2))
    SFX.append(("sting", t + 2.7))
    t = beat("arrival", a, a + 4.2)
    a = t
    t = say("m3", t + 0.3)
    t = beat("mark_shock", a, t + 0.2)
    a = t
    t = say("v1", t + 0.4)
    t = say("e1", t)
    t = say("v2", t)
    t = beat("talk", a, t)
    a = t
    SFX.append(("sting", t + 0.6))
    t = beat("look", a, a + 3.2)
    a = t
    SFX.append(("buzz", t + 0.1))
    SFX.append(("buzz", t + 1.3))
    t = say("m4", t + 3.6)
    t = beat("sms", a, t + 0.6)
    a = t
    SFX.append(("boom", t))
    t = say("n1", t + 0.6)
    beat("choice", a, max(t + 3.0, a + 11.0))
    return BEATS[-1]["end"]


TOTAL = build()

_ENV = {}


def envelope(k):
    if k in _ENV:
        return _ENV[k]
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", audio_path(k), "-ac", "1", "-ar", "8000", "-f", "s16le", "-"],
                         capture_output=True).stdout
    a = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768
    hop = 80
    n = len(a) // hop
    rms = np.sqrt((a[: n * hop].reshape(n, hop) ** 2).mean(1))
    rms = rms / (np.percentile(rms, 95) + 1e-6)
    _ENV[k] = np.clip((rms - 0.12) * 1.4, 0, 1)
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


# ================================================================ BACKGROUNDS
def rain_layer(ctx, t, x0, x1, y0, y1, n=120, alpha=0.35, seed=1):
    rnd = random.Random(seed)
    ctx.set_line_width(2.5)
    for _ in range(n):
        x = rnd.uniform(x0, x1)
        sp = rnd.uniform(1400, 2100)
        y = y0 + (rnd.uniform(0, y1 - y0) + t * sp) % (y1 - y0)
        ctx.move_to(x, y)
        ctx.line_to(x - 8, y + 42)
        ctx.set_source_rgba(0.75, 0.82, 1.0, alpha)
        ctx.stroke()


def neon(ctx, t, x, y, s, size=110):
    flick = 1.0 if (int(t * 12) % 23) not in (0, 1) else 0.25
    for w, a in ((30, 0.12), (16, 0.25), (6, 1.0)):
        U.font(ctx, "Russo One", size)
        ext = ctx.text_extents(s)
        ctx.move_to(x - ext.width / 2 - ext.x_bearing, y)
        ctx.text_path(s)
        ctx.set_line_width(w)
        ctx.set_source_rgba(1.0, 0.25, 0.45, a * flick)
        ctx.stroke()
    text(ctx, s, x, y, size, "Russo One", (1.0, 0.85, 0.9), alpha=flick)


def street_bg(ctx, t):
    g = cairo.LinearGradient(0, -400, 0, 1350)
    g.add_color_stop_rgb(0, 0.04, 0.05, 0.10)
    g.add_color_stop_rgb(1, 0.10, 0.11, 0.18)
    ctx.rectangle(-700, -600, 2500, 2000)
    ctx.set_source(g)
    ctx.fill()
    # brick wall
    for row in range(-12, 34):
        y = row * 40
        off = 40 if row % 2 else 0
        for col in range(-10, 30):
            x = col * 80 + off - 600
            ctx.rectangle(x + 3, y + 3, 74, 34)
            ctx.set_source_rgba(0.35, 0.16, 0.13, 0.35 + 0.1 * ((row * 7 + col * 3) % 3) / 2)
            ctx.fill()
    # restaurant facade (right)
    ctx.rectangle(560, 80, 700, 1240)
    outlined(ctx, (0.14, 0.10, 0.10), 8)
    neon(ctx, t, 860, 230, "ВЕРОНА", 104)
    # window with warm light
    rrect(ctx, 600, 380, 300, 520, 6)
    g = cairo.LinearGradient(0, 380, 0, 900)
    g.add_color_stop_rgb(0, 1.0, 0.72, 0.38)
    g.add_color_stop_rgb(1, 0.75, 0.35, 0.18)
    ctx.set_source(g)
    ctx.fill_preserve()
    ctx.set_source_rgb(*BLACK)
    ctx.set_line_width(12)
    ctx.stroke()
    for k in range(3):  # silhouettes of tables
        ctx.arc(660 + k * 90, 760, 26, 0, 6.3)
        ctx.set_source_rgba(0.3, 0.12, 0.05, 0.6)
        ctx.fill()
    # door
    rrect(ctx, 940, 560, 220, 760, 10)
    outlined(ctx, (0.30, 0.14, 0.10), 9)
    rrect(ctx, 965, 600, 170, 300, 8)
    outlined(ctx, (1.0, 0.70, 0.35), 6)
    ctx.arc(960 + 30, 960, 11, 0, 6.3)
    outlined(ctx, (0.85, 0.7, 0.3), 4)
    # awning
    ctx.move_to(570, 330)
    ctx.line_to(1250, 330)
    ctx.line_to(1280, 400)
    ctx.line_to(540, 400)
    ctx.close_path()
    outlined(ctx, (0.55, 0.06, 0.10), 7)
    for k in range(9):
        ctx.rectangle(560 + k * 80, 330, 40, 70)
        ctx.set_source_rgba(1, 1, 1, 0.12)
        ctx.fill()
    # sidewalk
    g = cairo.LinearGradient(0, 1320, 0, 2200)
    g.add_color_stop_rgb(0, 0.10, 0.10, 0.14)
    g.add_color_stop_rgb(1, 0.05, 0.05, 0.08)
    ctx.rectangle(-700, 1320, 2500, 1000)
    ctx.set_source(g)
    ctx.fill()
    ctx.move_to(-700, 1320)
    ctx.line_to(1800, 1320)
    ctx.set_source_rgb(*BLACK)
    ctx.set_line_width(7)
    ctx.stroke()
    # wet reflections
    for x, colr in ((750, (1.0, 0.65, 0.35)), (860, (1.0, 0.3, 0.5)), (230, (1.0, 0.9, 0.6))):
        for k in range(10):
            y = 1360 + k * 50
            w = 70 + math.sin(t * 3 + k) * 20
            ctx.rectangle(x - w / 2, y, w, 12)
            ctx.set_source_rgba(*colr, 0.20 * (1 - k / 10))
            ctx.fill()


def lamppost(ctx, t, x=230):
    ctx.rectangle(x - 22, 300, 44, 1520)
    outlined(ctx, (0.10, 0.11, 0.13), 8)
    ctx.rectangle(x - 40, 1720, 80, 100)
    outlined(ctx, (0.10, 0.11, 0.13), 8)
    ctx.move_to(x, 300)
    ctx.curve_to(x, 200, x + 120, 200, x + 160, 250)
    ctx.set_source_rgb(*BLACK)
    ctx.set_line_width(16)
    ctx.stroke()
    ctx.move_to(x + 110, 250)
    ctx.line_to(x + 210, 250)
    ctx.line_to(x + 190, 290)
    ctx.line_to(x + 130, 290)
    ctx.close_path()
    outlined(ctx, (0.2, 0.2, 0.22), 6)
    # light cone
    ctx.move_to(x + 130, 290)
    ctx.line_to(x + 190, 290)
    ctx.line_to(x + 520, 1820)
    ctx.line_to(x - 200, 1820)
    ctx.close_path()
    g = cairo.LinearGradient(0, 290, 0, 1820)
    g.add_color_stop_rgba(0, 1, 0.9, 0.6, 0.30)
    g.add_color_stop_rgba(1, 1, 0.9, 0.6, 0.03)
    ctx.set_source(g)
    ctx.fill()


def restaurant_inside(ctx, t, candle=True):
    g = cairo.LinearGradient(0, 0, 0, 1400)
    g.add_color_stop_rgb(0, 0.30, 0.10, 0.08)
    g.add_color_stop_rgb(1, 0.50, 0.20, 0.12)
    ctx.rectangle(-700, -600, 2500, 2100)
    ctx.set_source(g)
    ctx.fill()
    # damask dots
    for y in range(-500, 1300, 90):
        for x in range(-600, 1800, 90):
            ctx.arc(x + (45 if (y // 90) % 2 else 0), y, 9, 0, 6.3)
            ctx.set_source_rgba(1, 0.8, 0.5, 0.06)
            ctx.fill()
    # paintings
    for x, y in ((120, 420), (900, 420)):
        ctx.rectangle(x - 110, y - 140, 220, 280)
        outlined(ctx, (0.75, 0.55, 0.20), 9)
        ctx.rectangle(x - 85, y - 115, 170, 230)
        ctx.set_source_rgb(0.16, 0.20, 0.15)
        ctx.fill()
        ctx.arc(x, y - 10, 45, 0, 6.3)
        ctx.set_source_rgba(0.9, 0.8, 0.6, 0.5)
        ctx.fill()
    # pendant lights
    for x in (300, 780):
        ctx.move_to(x, -600)
        ctx.line_to(x, 140)
        ctx.set_source_rgb(*BLACK)
        ctx.set_line_width(5)
        ctx.stroke()
        ctx.move_to(x - 70, 210)
        ctx.curve_to(x - 60, 120, x + 60, 120, x + 70, 210)
        ctx.close_path()
        outlined(ctx, (0.75, 0.55, 0.20), 6)
        g = cairo.RadialGradient(x, 220, 10, x, 220, 420)
        g.add_color_stop_rgba(0, 1, 0.85, 0.5, 0.45)
        g.add_color_stop_rgba(1, 1, 0.85, 0.5, 0)
        ctx.arc(x, 220, 420, 0, 6.3)
        ctx.set_source(g)
        ctx.fill()
    # floor
    ctx.rectangle(-700, 1300, 2500, 900)
    ctx.set_source_rgb(0.22, 0.10, 0.06)
    ctx.fill()
    for i in range(-10, 22):
        ctx.move_to(540 + i * 70, 1300)
        ctx.line_to(540 + i * 240, 2300)
        ctx.set_source_rgba(0, 0, 0, 0.3)
        ctx.set_line_width(3)
        ctx.stroke()
    ctx.move_to(-700, 1300)
    ctx.line_to(1800, 1300)
    ctx.set_source_rgb(*BLACK)
    ctx.set_line_width(6)
    ctx.stroke()
    # chairs behind seats
    for x in (300, 780):
        ctx.rectangle(x - 120, 1040, 240, 400)
        outlined(ctx, (0.35, 0.16, 0.08), 7)
        ctx.rectangle(x - 95, 1065, 190, 300)
        ctx.set_source_rgb(0.55, 0.08, 0.10)
        ctx.fill()


def dinner_table(ctx, t, glasses=2, victor_glass_up=0.0):
    y = 1450
    # glasses + candle + bottle on top
    ctx.rectangle(500, y - 170, 50, 150)
    outlined(ctx, (0.10, 0.25, 0.12), 6)
    ctx.rectangle(512, y - 230, 26, 70)
    outlined(ctx, (0.10, 0.25, 0.12), 5)
    ctx.rectangle(580, y - 90, 26, 80)
    outlined(ctx, (0.96, 0.94, 0.85), 5)
    fl = 1 + 0.15 * math.sin(t * 17) + 0.1 * math.sin(t * 29)
    ctx.save()
    ctx.translate(593, y - 100)
    ctx.scale(1, fl)
    smooth(ctx, [(0, -50), (14, -14), (0, 0), (-14, -14)])
    ctx.restore()
    outlined(ctx, (1.0, 0.8, 0.2), 4)
    g = cairo.RadialGradient(593, y - 120, 5, 593, y - 120, 260)
    g.add_color_stop_rgba(0, 1, 0.8, 0.4, 0.5)
    g.add_color_stop_rgba(1, 1, 0.8, 0.4, 0)
    ctx.arc(593, y - 120, 260, 0, 6.3)
    ctx.set_source(g)
    ctx.fill()
    for i, x in enumerate((380, 700)):
        if i >= glasses:
            continue
        lift = victor_glass_up * 55 if i == 1 else 0
        gx = x + (80 if lift else 0) * victor_glass_up
        gy = y - 20 - lift
        ctx.move_to(gx - 32, gy - 120)
        ctx.curve_to(gx - 32, gy - 60, gx + 32, gy - 60, gx + 32, gy - 120)
        ctx.close_path()
        outlined(ctx, (0.85, 0.92, 1.0), 5, alpha=0.8)
        ctx.move_to(gx - 27, gy - 100)
        ctx.curve_to(gx - 24, gy - 66, gx + 24, gy - 66, gx + 27, gy - 100)
        ctx.close_path()
        ctx.set_source_rgb(0.5, 0.02, 0.08)
        ctx.fill()
        ctx.move_to(gx, gy - 75)
        ctx.line_to(gx, gy)
        ctx.move_to(gx - 22, gy)
        ctx.line_to(gx + 22, gy)
        ctx.set_source_rgb(*BLACK)
        ctx.set_line_width(5)
        ctx.stroke()
    # tablecloth
    ctx.move_to(130, y)
    ctx.line_to(950, y)
    ctx.line_to(990, y + 50)
    ctx.line_to(990, y + 260)
    ctx.curve_to(700, y + 290, 380, y + 290, 90, y + 260)
    ctx.line_to(90, y + 50)
    ctx.close_path()
    outlined(ctx, (0.95, 0.93, 0.88), 7)
    ctx.move_to(90, y + 50)
    ctx.line_to(990, y + 50)
    ctx.set_source_rgba(0, 0, 0, 0.25)
    ctx.set_line_width(4)
    ctx.stroke()


def window_frame(ctx, t, inner=(40, 260, 1040, 1720)):
    x0, y0, x1, y1 = inner
    # glass tint + rain on the glass
    ctx.rectangle(x0, y0, x1 - x0, y1 - y0)
    ctx.set_source_rgba(0.35, 0.45, 0.70, 0.16)
    ctx.fill()
    rnd = random.Random(5)
    for _ in range(40):
        x = rnd.uniform(x0, x0 + (x1 - x0))
        y = y0 + (rnd.uniform(0, 1) * (y1 - y0) + t * rnd.uniform(40, 140)) % (y1 - y0)
        ctx.move_to(x, y)
        ctx.line_to(x + 2, y + rnd.uniform(20, 60))
        ctx.set_source_rgba(1, 1, 1, 0.25)
        ctx.set_line_width(4)
        ctx.stroke()
    # reflection streaks
    for k in range(2):
        ctx.move_to(x0 + 120 + k * 300, y0)
        ctx.line_to(x0 + 260 + k * 300, y0)
        ctx.line_to(x0 + 60 + k * 300, y1)
        ctx.line_to(x0 - 80 + k * 300, y1)
        ctx.close_path()
        ctx.set_source_rgba(1, 1, 1, 0.05)
        ctx.fill()
    # outer wall with the window cut out
    ctx.rectangle(-700, -600, 2500, 3000)
    ctx.rectangle(x1, y0, -(x1 - x0), y1 - y0)
    ctx.set_fill_rule(cairo.FILL_RULE_EVEN_ODD)
    ctx.set_source_rgb(0.10, 0.07, 0.08)
    ctx.fill()
    ctx.set_fill_rule(cairo.FILL_RULE_WINDING)
    ctx.rectangle(x0, y0, x1 - x0, y1 - y0)
    ctx.set_source_rgb(*BLACK)
    ctx.set_line_width(24)
    ctx.stroke()
    ctx.rectangle(x0 - 30, y1, x1 - x0 + 60, 40)
    outlined(ctx, (0.25, 0.18, 0.16), 7)
    neon(ctx, t, (x0 + x1) / 2, y0 - 70, "ВЕРОНА", 110)


# ================================================================ SCENES
def scene_recap(ctx, t, b, lt):
    ctx.set_source_rgb(0.03, 0.02, 0.04)
    ctx.paint()
    a = ease(lt / 0.4) * (1 - ease((lt - 3.0) / 0.4))
    if a > 0:
        text(ctx, "ВЫ ВЫБРАЛИ", W / 2, 360, 80, "Russo One", (1, 1, 1), stroke=8, alpha=a)
        ctx.push_group()
        U.suspect_card(ctx, "EVA", W / 2, 960, "B", "ЕВА", ["Удалённые сообщения", "Странное поведение"],
                       (0.07, 0.55, 0.42), max(0.0, math.sin(lt * 4)))
        ctx.pop_group_to_source()
        ctx.paint_with_alpha(a)
        # stamp
        s = ease((lt - 0.9) / 0.25)
        if s > 0:
            ctx.save()
            ctx.translate(W / 2, 1520)
            ctx.rotate(-0.12)
            sc = lerp(2.2, 1.0, s)
            ctx.scale(sc, sc)
            rrect(ctx, -260, -70, 520, 110, 12)
            ctx.set_source_rgba(*RED, a * s)
            ctx.set_line_width(10)
            ctx.stroke()
            text(ctx, "ПОД НАБЛЮДЕНИЕМ", 0, 8, 54, "Russo One", RED, alpha=a * s)
            ctx.restore()
    a2 = ease((lt - 3.3) / 0.5)
    if a2 > 0:
        text(ctx, "ТРЕТИЙ", W / 2, 820, 130, "Russo One", (1, 1, 1), stroke=10, alpha=a2)
        text(ctx, "ПОДОЗРЕВАЕМЫЙ", W / 2, 940, 100, "Russo One", RED, stroke=10, alpha=a2)
        text(ctx, "СЕРИЯ 2 · УЖИН С МЕРТВЕЦОМ", W / 2, 1050, 50, "Oswald", (0.9, 0.9, 0.9), stroke=6, alpha=a2)
    vignette(ctx, 0.8)


def scene_street(ctx, t, b, lt):
    L = b["end"] - b["start"]
    ex = lerp(1180, 1010, ease(lt / 3.6))
    ewalk = lt < 3.6
    eva = Pose(breath=t, blink=blink(t, 1.1), look=0.6, legs="walk" if ewalk else "stand", walk=lt * 7, expr="calm")
    mark = Pose(breath=t, blink=blink(t, 0.3), look=0.9, expr="angry", mouth=talking("MARK", t))
    cam = cam_keys(lt, [(0, 640, 1150, 1.0), (1.4, 640, 1150, 1.0), (ev("m1")[1] - b["start"], 250, 1110, 1.9),
                        (L, 250, 1100, 2.1)])
    ctx.save()
    apply_cam(ctx, *cam, t=t)
    street_bg(ctx, t)
    if lt < L - 0.2:
        a = 1 - ease((lt - 4.0) / 0.5)  # Eva goes in through the door
        if a > 0:
            ctx.push_group()
            place(ctx, "EVA", ex, 1830, 0.86, eva)
            ctx.pop_group_to_source()
            ctx.paint_with_alpha(a)
    place(ctx, "MARK", 120, 1900, 0.98, mark)
    lamppost(ctx, t, 300)
    rain_layer(ctx, t, -700, 1800, -600, 2200, 260, 0.30)
    ctx.restore()
    grade(ctx, (0.6, 0.65, 1.0), 0.3)
    vignette(ctx, 0.85)


def inside_view(ctx, t, eva, victor=None, vx=780, victor_sit=True, mark=None, glass_up=0.0):
    restaurant_inside(ctx, t)
    place(ctx, "EVA", 300, 1790, 0.95, eva)
    if victor is not None:
        place(ctx, "VICTOR", vx, 1790 if victor_sit else 1950, 0.95, victor)
    dinner_table(ctx, t, victor_glass_up=glass_up)


def scene_window(ctx, t, b, lt):
    L = b["end"] - b["start"]
    eva = Pose(breath=t, blink=blink(t, 1.1), legs="sit", arms="table", expr="calm", look=0.3)
    if 1.5 < lt < 2.6:
        eva.look = 1.0
        eva.look_y = 0.4  # checks the watch / door
    mark = Pose(breath=t, blink=blink(t, 0.3), look=0.8, expr="worried", mouth=talking("MARK", t))
    cam = cam_keys(lt, [(0, 540, 1150, 1.0), (L, 520, 1200, 1.12)])
    ctx.save()
    apply_cam(ctx, *cam, t=t)
    inside_view(ctx, t, eva)
    window_frame(ctx, t)
    place(ctx, "MARK", 40, 2300, 1.35, mark)
    rain_layer(ctx, t, -700, 1800, -600, 2600, 160, 0.25, seed=3)
    ctx.restore()
    grade(ctx, (1.0, 0.85, 0.75), 0.2)
    vignette(ctx, 0.85)


def scene_arrival(ctx, t, b, lt):
    L = b["end"] - b["start"]
    eva = Pose(breath=t, blink=blink(t, 1.1), legs="sit", arms="table", expr="smile", look=1.0)
    walking = lt < 2.0
    vx = lerp(1250, 800, ease(lt / 2.0))
    victor = Pose(breath=t, blink=blink(t, 2.0), legs="walk" if walking else "stand", walk=lt * 7, expr="neutral",
                  look=-0.8, blood=False)
    if lt > 2.4:
        victor.look = 0
        victor.expr = "smirk"
    cam = cam_keys(lt, [(0, 540, 1150, 1.0), (2.0, 600, 1100, 1.05), (2.6, 800, 1080, 2.6), (L, 800, 1070, 2.9)])
    ctx.save()
    apply_cam(ctx, *cam, t=t, shake=4 if lt > 2.7 else 0)
    restaurant_inside(ctx, t)
    place(ctx, "EVA", 300, 1790, 0.95, eva)
    place(ctx, "VICTOR", vx, 1950, 0.95, victor)
    dinner_table(ctx, t)
    ctx.restore()
    grade(ctx, (1.0, 0.85, 0.75), 0.2)
    vignette(ctx, 0.85)
    a = ease((lt - 2.8) / 0.3)
    if a > 0:
        text(ctx, "ВИКТОР?!", W / 2, 1560, 120, "Russo One", RED, stroke=12, alpha=a)
        text(ctx, "(тот, кого убили в 1 серии)", W / 2, 1640, 44, "Oswald", (1, 1, 1), stroke=6, alpha=a)


def scene_mark_shock(ctx, t, b, lt):
    L = b["end"] - b["start"]
    mark = Pose(breath=t, blink=blink(t, 0.3), look=0.7, expr="shock", mouth=talking("MARK", t))
    cam = cam_keys(lt, [(0, 260, 1240, 1.8), (L, 250, 1200, 2.3)])
    ctx.save()
    apply_cam(ctx, *cam, t=t, shake=3)
    street_bg(ctx, t)
    place(ctx, "MARK", 250, 1900, 0.98, mark)
    rain_layer(ctx, t, -700, 1800, -600, 2200, 200, 0.35)
    ctx.restore()
    grade(ctx, (0.6, 0.65, 1.0), 0.3)
    # warm window light on his face
    g = cairo.RadialGradient(W, 700, 50, W, 700, 900)
    g.add_color_stop_rgba(0, 1, 0.6, 0.3, 0.25)
    g.add_color_stop_rgba(1, 1, 0.6, 0.3, 0)
    ctx.set_source(g)
    ctx.paint()
    vignette(ctx, 0.85)


def scene_talk(ctx, t, b, lt, look=False):
    L = b["end"] - b["start"]
    eva = Pose(breath=t, blink=blink(t, 1.1), legs="sit", arms="table", expr="calm", look=0.8,
               mouth=talking("EVA", t))
    victor = Pose(breath=t + 0.5, blink=blink(t, 2.0), legs="sit", arms="table", expr="calm", look=-0.8,
                  mouth=talking("VICTOR", t), blood=False)
    if t >= ev("e1")[1]:
        eva.expr = "smirk"
    keys = [(0, 540, 1150, 1.0)]
    for k, st, d in EVENTS:
        if b["start"] <= st < b["end"]:
            tg = (330, 1160, 1.7) if LINES[k]["who"] == "EVA" else (770, 1160, 1.7)
            keys += [(st - b["start"], *tg), (st - b["start"] + d, *tg)]
    glass = 0.0
    shake = 0
    if look:
        victor.look = 0.0
        victor.look_y = 0.0
        victor.expr = "smile"
        victor.tilt = -4
        eva.expr = "smirk"
        eva.look = 0.0
        glass = ease((lt - 0.5) / 0.6)
        keys = [(0, 700, 1150, 1.4), (0.6, 790, 1080, 2.6), (L, 790, 1060, 3.1)]
        shake = 2 if lt > 0.6 else 0
    cam = cam_keys(lt, keys)
    ctx.save()
    apply_cam(ctx, *cam, t=t, shake=shake)
    inside_view(ctx, t, eva, victor, glass_up=glass)
    ctx.restore()
    grade(ctx, (1.0, 0.85, 0.75), 0.2)
    vignette(ctx, 0.85)
    if look:
        a = ease((lt - 0.7) / 0.3)
        text(ctx, "ОН СМОТРИТ ПРЯМО НА МАРКА", W / 2, 1600, 58, "Russo One", (1, 1, 1), stroke=9, alpha=a)


def scene_sms(ctx, t, b, lt):
    ctx.set_source_rgb(0.02, 0.03, 0.05)
    ctx.paint()
    vib = math.sin(t * 90) * 7 if (lt < 0.6 or 1.2 < lt < 1.8) else 0
    ctx.save()
    ctx.translate(W / 2 + vib, 1000)
    z = lerp(0.95, 1.05, ease(lt / (b["end"] - b["start"])))
    ctx.scale(z, z)
    ctx.rectangle(-600, 380, 520, 700)
    outlined(ctx, (0.74, 0.60, 0.40), 10)
    smooth(ctx, [(-330, 330), (-200, 260), (-150, 420), (-250, 560), (-380, 520)])
    outlined(ctx, (0.93, 0.76, 0.62), 9)
    rrect(ctx, -300, -560, 600, 1120, 70)
    outlined(ctx, (0.08, 0.08, 0.10), 14)
    rrect(ctx, -270, -530, 540, 1060, 50)
    ctx.set_source_rgb(0.06, 0.07, 0.09)
    ctx.fill()
    text(ctx, "Неизвестный номер", 0, -440, 44, "Oswald", (1, 1, 1))
    text(ctx, "сейчас", 0, -390, 30, "Oswald", (0.6, 0.6, 0.65), bold=False)
    msg = ["Не заходи внутрь.", "Ты уже делал это.", "Шесть раз.", "", "— М."]
    a = ease((lt - 0.4) / 0.3)
    if a > 0:
        rrect(ctx, -240, -330, 480, 420, 30)
        ctx.set_source_rgba(0.20, 0.22, 0.27, a)
        ctx.fill()
        total = sum(len(m) for m in msg)
        shown = int(total * max(0.0, min(1.0, (lt - 0.5) / 2.2)))
        y = -250
        for m in msg:
            part = m[:max(0, shown)]
            shown -= len(m)
            if part:
                text(ctx, part, -210, y, 46, "Oswald", (1, 1, 1) if m != "— М." else (1, 0.8, 0.3), align="l", alpha=a)
            y += 70
    ctx.restore()
    a = ease((lt - 2.8) / 0.3)
    if a > 0:
        ctx.save()
        ctx.translate(W / 2, 330)
        ctx.rotate(-0.04)
        rrect(ctx, -380, -60, 760, 100, 14)
        ctx.set_source_rgba(*RED, a)
        ctx.fill()
        text(ctx, "ОН ПИШЕТ САМ СЕБЕ?", 0, 14, 60, "Russo One", (1, 1, 1), alpha=a)
        ctx.restore()
    vignette(ctx, 0.8)


def choice_card(ctx, x, y, letter, title, sub, accent, pulse, kind):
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
    if kind == "door":
        rrect(ctx, -100, -200, 200, 330, 10)
        outlined(ctx, (0.30, 0.14, 0.10), 8)
        rrect(ctx, -75, -175, 150, 130, 8)
        outlined(ctx, (1.0, 0.70, 0.35), 6)
        ctx.arc(-60, -10, 10, 0, 6.3)
        outlined(ctx, (0.85, 0.7, 0.3), 4)
        text(ctx, "ВЕРОНА", 0, -235, 46, "Russo One", (1.0, 0.6, 0.75))
    else:
        ctx.save()
        ctx.translate(0, 860)
        ctx.scale(1.15, 1.15)
        draw_character(ctx, "VICTOR", Pose(expr="smirk", look=0.4, blood=False))
        ctx.restore()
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
    text(ctx, "ЧТО ДЕЛАТЬ", W / 2, 230, 104, "Russo One", (1, 1, 1), stroke=10)
    text(ctx, "МАРКУ?", W / 2, 340, 104, "Russo One", RED, stroke=10)
    for i, (x, letter, title, sub, acc, kind) in enumerate((
            (290, "A", ["ЗАЙТИ", "ВНУТРЬ"], "и узнать правду", (0.80, 0.10, 0.12), "door"),
            (790, "B", ["СЛЕДИТЬ", "ЗА ВИКТОРОМ"], "куда он пойдёт?", (0.07, 0.55, 0.42), "victor"))):
        a = ease((lt - 0.4 - i * 0.35) / 0.4)
        if a <= 0:
            continue
        ctx.save()
        ctx.translate(0, (1 - a) * 400)
        ctx.push_group()
        choice_card(ctx, x, 840, letter, title, sub, acc, max(0.0, math.sin((lt - i * 0.5) * 4)), kind)
        ctx.pop_group_to_source()
        ctx.paint_with_alpha(a)
        ctx.restore()
    a = ease((lt - 1.3) / 0.4)
    ctx.arc(540, 840, 62, 0, 6.3)
    outlined(ctx, (0.95, 0.95, 0.95), 7, alpha=a)
    text(ctx, "VS", 540, 862, 58, "Russo One", BLACK, alpha=a)
    a = ease((lt - 1.8) / 0.4)
    bob = math.sin(lt * 6) * 8
    text(ctx, "Пиши  A  или  B", W / 2, 1360, 84, "Russo One", (1, 0.85, 0.15), stroke=10, alpha=a)
    text(ctx, "в комментариях", W / 2, 1450, 70, "Russo One", (1, 1, 1), stroke=9, alpha=a)
    ctx.save()
    ctx.translate(W / 2, 1530 + bob)
    ctx.move_to(-50, 0)
    ctx.line_to(50, 0)
    ctx.line_to(0, 60)
    ctx.close_path()
    outlined(ctx, (1, 0.85, 0.15), 6, alpha=a)
    ctx.restore()
    a = ease((lt - 3.0) / 0.4)
    text(ctx, "Твой выбор определит серию 3", W / 2, 1660, 46, "Oswald", (0.85, 0.85, 0.85), alpha=a)
    vignette(ctx, 0.7)


def subtitles(ctx, t):
    sp = speaking_now(t)
    if not sp:
        return
    k, st, d = sp
    who = LINES[k]["who"]
    if who == "NARR":
        return
    names = {"MARK": ("МАРК", (0.95, 0.75, 0.35)), "VICTOR": ("ВИКТОР", (0.95, 0.95, 0.95)),
             "EVA": ("ЕВА", (0.35, 0.95, 0.70))}
    nm, nc = names[who]
    lines = wrap(ctx, LINES[k]["text"], 58, "Oswald", 880)
    a = ease((t - st) / 0.15) * (1 - ease((t - st - d + 0.1) / 0.2))
    y0 = 1540 - (len(lines) - 1) * 72
    text(ctx, nm, W / 2, y0 - 70, 40, "Russo One", nc, stroke=7, alpha=a)
    for i, l in enumerate(lines):
        text(ctx, l, W / 2, y0 + i * 72, 58, "Oswald", (1, 1, 1), stroke=9, alpha=a)


SCENE_FN = {"recap": scene_recap, "street": scene_street, "window": scene_window, "arrival": scene_arrival,
            "mark_shock": scene_mark_shock, "talk": scene_talk,
            "look": lambda c, t, b, lt: scene_talk(c, t, b, lt, look=True),
            "sms": scene_sms, "choice": scene_choice}
FADES = {"street", "sms", "choice"}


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
        print(f'{b["name"]:12s} {b["start"]:6.2f} {b["end"]:6.2f}')
    for tt in map(float, sys.argv[1:]):
        render_frame(int(tt * FPS)).write_to_png(f"/tmp/claude-0/s/050046272714/scratchpad/g_{tt:06.2f}.png")
