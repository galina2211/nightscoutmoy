"""«Третий подозреваемый» — Серия 3. Клиника «Лета» (зрители выбрали B — следить за Виктором)."""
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
_spec = importlib.util.spec_from_file_location("ep02_engine", os.path.join(ROOT, "ep02", "episode.py"))
E2 = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(E2)
U = E2.U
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
    t = beat("recap", 0, max(say("n0", 0.4), 7.2))
    a = t
    SFX.append(("steps", t + 0.2))
    t = beat("street", a, say("m1", t + 1.8) + 0.4)
    a = t
    SFX.append(("whoosh", t - 0.15))
    SFX.append(("hum", t))
    t = beat("corridor", a, say("m2", t + 1.0) + 0.5)
    a = t
    SFX.append(("door", t + 0.1))
    SFX.append(("sting", t + 1.6))
    t = beat("room", a, a + 4.4)
    a = t
    t = say("v1", t + 0.2)
    t = say("m3", t)
    t = say("v2", t)
    t = beat("talk", a, t)
    a = t
    SFX.append(("flip", t + 0.2))
    t = beat("form", a, max(say("v3", t + 1.0), a + 5.4) + 0.3)
    a = t
    t = say("m4", t + 0.3)
    SFX.append(("sting", t + 0.1))
    t = say("v4", t + 0.2)
    t = beat("reveal", a, t + 0.8)
    a = t
    SFX.append(("boom", t))
    beat("choice", a, max(say("n1", t + 0.6) + 3.0, a + 11.0))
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


# ================================================================ SETS
def cold_neon(ctx, t, x, y, s, size):
    flick = 1.0 if (int(t * 12) % 31) not in (0, 2) else 0.3
    U.font(ctx, "Russo One", size)
    ext = ctx.text_extents(s)
    for w, a in ((28, 0.12), (14, 0.25), (5, 1.0)):
        ctx.move_to(x - ext.width / 2 - ext.x_bearing, y)
        ctx.text_path(s)
        ctx.set_line_width(w)
        ctx.set_source_rgba(*CYAN, a * flick)
        ctx.stroke()
    text(ctx, s, x, y, size, "Russo One", (0.9, 1.0, 1.0), alpha=flick)


def clinic_street(ctx, t):
    g = cairo.LinearGradient(0, -400, 0, 1350)
    g.add_color_stop_rgb(0, 0.03, 0.05, 0.09)
    g.add_color_stop_rgb(1, 0.08, 0.11, 0.16)
    ctx.rectangle(-700, -600, 2500, 2000)
    ctx.set_source(g)
    ctx.fill()
    # concrete clinic building
    ctx.rectangle(420, -200, 900, 1520)
    outlined(ctx, (0.20, 0.23, 0.26), 8)
    for y in range(-150, 1250, 160):
        ctx.move_to(420, y)
        ctx.line_to(1320, y)
        ctx.set_source_rgba(0, 0, 0, 0.3)
        ctx.set_line_width(3)
        ctx.stroke()
    for (wx, wy) in ((480, 0), (700, 0), (480, 400), (700, 400)):
        ctx.rectangle(wx, wy, 150, 200)
        lit = (wx + wy) % 3 == 0
        outlined(ctx, (0.55, 0.85, 0.95) if lit else (0.06, 0.08, 0.10), 6, alpha=0.9)
        for k in range(6):
            ctx.rectangle(wx + 5, wy + 8 + k * 32, 140, 12)
            ctx.set_source_rgba(0, 0, 0, 0.35)
            ctx.fill()
    cold_neon(ctx, t, 690, 150, "КЛИНИКА «ЛЕТА»", 62)
    # cross
    ctx.rectangle(655, 200, 70, 20)
    ctx.rectangle(680, 175, 20, 70)
    ctx.set_source_rgba(*CYAN, 0.9)
    ctx.fill()
    # door
    rrect(ctx, 900, 640, 260, 680, 6)
    outlined(ctx, (0.12, 0.15, 0.17), 9)
    rrect(ctx, 925, 670, 210, 600, 4)
    outlined(ctx, (0.55, 0.85, 0.95), 6, alpha=0.55)
    ctx.move_to(1030, 670)
    ctx.line_to(1030, 1270)
    ctx.set_source_rgb(*BLACK)
    ctx.set_line_width(6)
    ctx.stroke()
    # plaque
    ctx.rectangle(560, 860, 240, 140)
    outlined(ctx, (0.75, 0.72, 0.6), 5)
    text(ctx, "Восстановление", 680, 915, 30, "Oswald", BLACK)
    text(ctx, "и коррекция", 680, 950, 30, "Oswald", BLACK)
    text(ctx, "памяти", 680, 985, 30, "Oswald", BLACK)
    # pavement
    g = cairo.LinearGradient(0, 1320, 0, 2200)
    g.add_color_stop_rgb(0, 0.09, 0.10, 0.13)
    g.add_color_stop_rgb(1, 0.04, 0.05, 0.07)
    ctx.rectangle(-700, 1320, 2500, 1000)
    ctx.set_source(g)
    ctx.fill()
    ctx.move_to(-700, 1320)
    ctx.line_to(1800, 1320)
    ctx.set_source_rgb(*BLACK)
    ctx.set_line_width(7)
    ctx.stroke()
    for x, colr in ((820, CYAN), (1030, (0.55, 0.85, 0.95)), (300, (1.0, 0.9, 0.6))):
        for k in range(10):
            w = 80 + math.sin(t * 3 + k) * 20
            ctx.rectangle(x - w / 2, 1360 + k * 50, w, 12)
            ctx.set_source_rgba(*colr, 0.18 * (1 - k / 10))
            ctx.fill()
    # parked car silhouette (left)
    smooth(ctx, [(-300, 1800), (-300, 1640), (-200, 1560), (60, 1550), (150, 1640), (190, 1800)])
    outlined(ctx, (0.08, 0.08, 0.10), 7)


def corridor_bg(ctx, t):
    ctx.rectangle(-700, -600, 2500, 3000)
    ctx.set_source_rgb(0.62, 0.70, 0.70)
    ctx.fill()
    # perspective corridor: walls converge to vanishing point
    vx, vy = 540, 900
    for side in (-1, 1):
        ctx.move_to(540 + side * 900, -600)
        ctx.line_to(vx + side * 140, vy - 260)
        ctx.line_to(vx + side * 140, vy + 200)
        ctx.line_to(540 + side * 900, 2400)
        ctx.close_path()
        ctx.set_source_rgb(0.50, 0.60, 0.58)
        ctx.fill()
    ctx.rectangle(vx - 140, vy - 260, 280, 460)
    ctx.set_source_rgb(0.08, 0.10, 0.10)
    ctx.fill()
    # floor
    ctx.move_to(-700, 2400)
    ctx.line_to(vx - 140, vy + 200)
    ctx.line_to(vx + 140, vy + 200)
    ctx.line_to(1800, 2400)
    ctx.close_path()
    ctx.set_source_rgb(0.30, 0.34, 0.33)
    ctx.fill()
    for k in range(1, 12):
        f = (k / 12) ** 1.8
        y = lerp(vy + 200, 2400, f)
        ctx.move_to(lerp(vx - 140, -700, f), y)
        ctx.line_to(lerp(vx + 140, 1800, f), y)
        ctx.set_source_rgba(0, 0, 0, 0.25)
        ctx.set_line_width(3)
        ctx.stroke()
    # doors along the walls + the one ajar with light (right)
    for side, f, ajar in ((-1, 0.35, False), (1, 0.35, True), (-1, 0.65, False)):
        x = lerp(vx + side * 140, 540 + side * 900, f)
        top = lerp(vy - 220, -300, f)
        bot = lerp(vy + 190, 2200, f)
        w = lerp(40, 260, f) * side
        ctx.move_to(x, top)
        ctx.line_to(x + w * 0.6, top + (bot - top) * 0.04)
        ctx.line_to(x + w * 0.6, bot - (bot - top) * 0.02)
        ctx.line_to(x, bot)
        ctx.close_path()
        outlined(ctx, (0.85, 0.95, 1.0) if ajar else (0.30, 0.38, 0.40), 6)
        if ajar:
            ctx.move_to(x, bot)
            ctx.line_to(x + w * 0.6, bot)
            ctx.line_to(x - 300, bot + 500)
            ctx.line_to(x - 600, bot + 500)
            ctx.close_path()
            ctx.set_source_rgba(0.75, 0.95, 1.0, 0.25)
            ctx.fill()
    # flickering fluorescent tubes
    for k, f in enumerate((0.2, 0.5, 0.8)):
        y = lerp(vy - 250, -500, f)
        hw = lerp(60, 400, f)
        on = 1.0 if not (k == 1 and int(t * 9) % 5 == 0) else 0.2
        ctx.rectangle(540 - hw, y, 2 * hw, lerp(8, 40, f))
        ctx.set_source_rgba(0.9, 1.0, 1.0, on)
        ctx.fill()


def memory_room(ctx, t, photos_reveal=1.0):
    g = cairo.LinearGradient(0, 0, 0, 1350)
    g.add_color_stop_rgb(0, 0.10, 0.16, 0.18)
    g.add_color_stop_rgb(1, 0.22, 0.30, 0.32)
    ctx.rectangle(-700, -600, 2500, 2000)
    ctx.set_source(g)
    ctx.fill()
    for x in range(-600, 1800, 120):
        ctx.rectangle(x, -600, 2, 1950)
        ctx.set_source_rgba(1, 1, 1, 0.05)
        ctx.fill()
    # wall of 7 photos of Mark with dates (6 crossed)
    dates = ["03.02", "17.04", "29.06", "08.09", "21.11", "14.01", "сегодня"]
    for i in range(7):
        a = ease(photos_reveal * 7 - i)
        if a <= 0:
            continue
        col, row = i % 4, i // 4
        x = 120 + col * 280 + (140 if row else 0)
        y = 140 + row * 330
        ctx.save()
        ctx.translate(x, y)
        ctx.rotate(math.radians([-4, 3, -2, 5, -3, 2, 0][i]))
        ctx.push_group()
        ctx.rectangle(-105, -125, 210, 250)
        outlined(ctx, (0.96, 0.95, 0.9), 5)
        ctx.rectangle(-90, -110, 180, 170)
        ctx.set_source_rgb(0.30, 0.35, 0.40)
        ctx.fill()
        ctx.save()
        ctx.rectangle(-90, -110, 180, 170)
        ctx.clip()
        ctx.translate(0, -15)
        ctx.scale(0.72, 0.72)
        draw_head_only(ctx, "MARK", Pose(expr="neutral" if i < 6 else "shock", look=0))
        ctx.restore()
        text(ctx, dates[i], 0, 105, 40, "Caveat", (0.1, 0.1, 0.35) if i < 6 else RED)
        if i < 6:
            for s in (1, -1):
                ctx.move_to(-80, -100 * s)
                ctx.line_to(80, 50 * s)
            ctx.set_source_rgba(*RED, 0.9)
            ctx.set_line_width(9)
            ctx.stroke()
        else:
            ctx.arc(0, -25, 105, 0, 6.3)
            ctx.set_source_rgb(*RED)
            ctx.set_line_width(7)
            ctx.stroke()
        ctx.pop_group_to_source()
        ctx.paint_with_alpha(a)
        ctx.restore()
    # monitors with brain waves
    for mx in (130, 900):
        rrect(ctx, mx - 110, 800, 220, 170, 10)
        outlined(ctx, (0.12, 0.14, 0.15), 7)
        ctx.rectangle(mx - 95, 815, 190, 140)
        ctx.set_source_rgb(0.02, 0.10, 0.08)
        ctx.fill()
        ctx.move_to(mx - 95, 885)
        for k in range(40):
            x = mx - 95 + k * 190 / 39
            ctx.line_to(x, 885 + math.sin(k * 0.9 + t * 8 + mx) * 25 * math.sin(k * 0.3 + t))
        ctx.set_source_rgb(0.3, 1.0, 0.6)
        ctx.set_line_width(3)
        ctx.stroke()
        ctx.rectangle(mx - 10, 970, 20, 330)
        outlined(ctx, (0.2, 0.22, 0.24), 5)
    # floor
    ctx.rectangle(-700, 1300, 2500, 900)
    ctx.set_source_rgb(0.62, 0.66, 0.66)
    ctx.fill()
    for i in range(-10, 22):
        ctx.move_to(540 + i * 80, 1300)
        ctx.line_to(540 + i * 260, 2300)
        ctx.set_source_rgba(0, 0, 0, 0.12)
        ctx.set_line_width(3)
        ctx.stroke()
    ctx.move_to(-700, 1300)
    ctx.line_to(1800, 1300)
    ctx.set_source_rgb(*BLACK)
    ctx.set_line_width(6)
    ctx.stroke()


def memory_chair(ctx, t, x=540, y=1640, s=1.0, glow=1.0):
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(s, s)
    # helmet arm + wires
    ctx.move_to(150, -560)
    ctx.curve_to(160, -720, 40, -760, 0, -700)
    ctx.set_source_rgb(*BLACK)
    ctx.set_line_width(14)
    ctx.stroke()
    for k in range(5):
        ctx.move_to(-60 + k * 30, -660)
        ctx.curve_to(-200 + k * 20, -500, -300, -200, -360 + k * 25, 120)
        ctx.set_source_rgba(0.1, 0.1, 0.12, 1)
        ctx.set_line_width(5)
        ctx.stroke()
    # back rest
    rrect(ctx, -130, -620, 260, 520, 50)
    outlined(ctx, (0.85, 0.88, 0.90), 8)
    rrect(ctx, -100, -590, 200, 460, 40)
    ctx.set_source_rgb(0.45, 0.10, 0.12)
    ctx.fill()
    # seat + base
    rrect(ctx, -170, -130, 340, 90, 30)
    outlined(ctx, (0.45, 0.10, 0.12), 8)
    for side in (-1, 1):
        rrect(ctx, side * 170 - 30, -280, 60, 190, 20)
        outlined(ctx, (0.85, 0.88, 0.90), 6)
        # straps
        ctx.rectangle(side * 170 - 34, -220, 68, 22)
        outlined(ctx, (0.25, 0.18, 0.12), 4)
    ctx.rectangle(-24, -40, 48, 40)
    outlined(ctx, (0.55, 0.58, 0.60), 6)
    rrect(ctx, -120, -10, 240, 30, 10)
    outlined(ctx, (0.55, 0.58, 0.60), 6)
    # helmet
    ctx.move_to(-95, -640)
    ctx.curve_to(-95, -790, 95, -790, 95, -640)
    ctx.close_path()
    outlined(ctx, (0.80, 0.84, 0.88), 8)
    for k in range(5):
        ctx.arc(-60 + k * 30, -690, 9, 0, 6.3)
        ctx.set_source_rgba(*CYAN, 0.4 + 0.6 * glow * (0.5 + 0.5 * math.sin(t * 6 + k)))
        ctx.fill()
    ctx.restore()


def consent_form(ctx, lt):
    rrect(ctx, -420, -620, 840, 1240, 8)
    outlined(ctx, (0.96, 0.95, 0.90), 9)
    ctx.rectangle(-420, -620, 840, 130)
    ctx.set_source_rgb(0.20, 0.35, 0.42)
    ctx.fill()
    text(ctx, "КЛИНИКА «ЛЕТА»", 0, -540, 56, "Russo One", (1, 1, 1))
    text(ctx, "СОГЛАСИЕ НА ПРОЦЕДУРУ № 7", 0, -420, 50, "Oswald", BLACK)
    rows = [("Пациент:", "Марк"), ("Процедура:", "частичное стирание памяти"), ("Инициатор:", "пациент лично"),
            ("Стереть:", None)]
    y = -310
    for lab, val in rows:
        text(ctx, lab, -370, y, 40, "Oswald", (0.3, 0.3, 0.3), align="l", bold=False)
        if val:
            text(ctx, val, -150, y, 44, "Caveat", (0.10, 0.12, 0.40), align="l")
        else:
            for k in range(3):
                ctx.rectangle(-150, y - 38 + k * 60, [500, 430, 470][k], 42)
                ctx.set_source_rgb(*BLACK)
                ctx.fill()
            y += 120
        y += 90
    for k in range(4):
        ctx.rectangle(-370, y + k * 40, 740, 8)
        ctx.set_source_rgba(0, 0, 0, 0.12)
        ctx.fill()
    y += 220
    text(ctx, "Подпись:", -370, y, 40, "Oswald", (0.3, 0.3, 0.3), align="l", bold=False)
    a = ease((lt - 1.4) / 0.8)
    if a > 0:
        ctx.save()
        ctx.rectangle(-170, y - 90, 340 * a, 140)
        ctx.clip()
        text(ctx, "Марк", -20, y, 110, "Caveat", (0.10, 0.12, 0.40))
        ctx.restore()
    # stamp
    s = ease((lt - 2.4) / 0.25)
    if s > 0:
        ctx.save()
        ctx.translate(230, y - 20)
        ctx.rotate(-0.25)
        sc = lerp(2.0, 1.0, s)
        ctx.scale(sc, sc)
        ctx.arc(0, 0, 105, 0, 6.3)
        ctx.set_source_rgba(*RED, 0.85 * s)
        ctx.set_line_width(9)
        ctx.stroke()
        text(ctx, "7-й", 0, -5, 60, "Russo One", RED, alpha=s)
        text(ctx, "РАЗ", 0, 50, 40, "Russo One", RED, alpha=s)
        ctx.restore()


# ================================================================ SCENES
def scene_recap(ctx, t, b, lt):
    ctx.set_source_rgb(0.03, 0.02, 0.04)
    ctx.paint()
    a = ease(lt / 0.4) * (1 - ease((lt - 3.2) / 0.4))
    if a > 0:
        text(ctx, "ВЫ ВЫБРАЛИ", W / 2, 360, 80, "Russo One", (1, 1, 1), stroke=8, alpha=a)
        ctx.push_group()
        E2.choice_card(ctx, W / 2, 960, "B", ["СЛЕДИТЬ", "ЗА ВИКТОРОМ"], "куда он пойдёт?", (0.07, 0.55, 0.42),
                       max(0.0, math.sin(lt * 4)), "victor")
        ctx.pop_group_to_source()
        ctx.paint_with_alpha(a)
    a2 = ease((lt - 3.5) / 0.5)
    if a2 > 0:
        text(ctx, "ТРЕТИЙ", W / 2, 820, 130, "Russo One", (1, 1, 1), stroke=10, alpha=a2)
        text(ctx, "ПОДОЗРЕВАЕМЫЙ", W / 2, 940, 100, "Russo One", RED, stroke=10, alpha=a2)
        text(ctx, "СЕРИЯ 3 · КЛИНИКА «ЛЕТА»", W / 2, 1050, 52, "Oswald", (0.9, 0.9, 0.9), stroke=6, alpha=a2)
    vignette(ctx, 0.8)


def scene_street(ctx, t, b, lt):
    L = b["end"] - b["start"]
    vx = lerp(300, 1030, ease(lt / 4.2))
    victor = Pose(breath=t, blink=blink(t, 2.0), legs="walk" if lt < 4.2 else "stand", walk=lt * 7, look=0.6,
                  expr="calm", blood=False)
    mx = lerp(-300, 120, ease(lt / 3.0))
    mark = Pose(breath=t, blink=blink(t, 0.3), legs="walk" if lt < 3.0 else "stand", walk=lt * 7, look=0.9,
                expr="angry", mouth=talking("MARK", t))
    m1 = ev("m1")
    cam = cam_keys(lt, [(0, 560, 1150, 1.0), (1.6, 640, 900, 1.0), (m1[1] - b["start"], 200, 1120, 1.9),
                        (L, 200, 1110, 2.1)])
    ctx.save()
    apply_cam(ctx, *cam, t=t)
    clinic_street(ctx, t)
    va = 1 - ease((lt - 4.3) / 0.5)
    if va > 0:
        ctx.push_group()
        place(ctx, "VICTOR", vx, 1830, 0.86, victor)
        ctx.pop_group_to_source()
        ctx.paint_with_alpha(va)
    place(ctx, "MARK", mx, 1900, 0.98, mark)
    E2.lamppost(ctx, t, 330)
    E2.rain_layer(ctx, t, -700, 1800, -600, 2200, 260, 0.30)
    ctx.restore()
    grade(ctx, (0.6, 0.75, 1.0), 0.3)
    vignette(ctx, 0.85)


def scene_corridor(ctx, t, b, lt):
    L = b["end"] - b["start"]
    mark = Pose(breath=t, blink=blink(t, 0.3), legs="walk" if lt < L - 1.0 else "stand", walk=lt * 5, look=0.8,
                expr="worried", mouth=talking("MARK", t))
    s = lerp(0.55, 0.95, ease(lt / (L - 0.8)))
    flick = 0.0 if int(t * 9) % 7 else 0.45
    cam = cam_keys(lt, [(0, 540, 1000, 1.0), (L, 540, 1060, 1.15)])
    ctx.save()
    apply_cam(ctx, *cam, t=t)
    corridor_bg(ctx, t)
    place(ctx, "MARK", 440, lerp(1400, 1950, ease(lt / (L - 0.8))), s, mark)
    ctx.restore()
    grade(ctx, (0.8, 1.0, 0.95), 0.25)
    overlay(ctx, (0, 0, 0), flick)
    vignette(ctx, 0.9)


def scene_room(ctx, t, b, lt):
    L = b["end"] - b["start"]
    reveal = ease((lt - 0.6) / 2.2)
    cam = cam_keys(lt, [(0, 540, 420, 1.9), (2.4, 560, 520, 1.6), (L, 540, 1000, 1.0)])
    ctx.save()
    apply_cam(ctx, *cam, t=t)
    memory_room(ctx, t, reveal)
    memory_chair(ctx, t)
    victor = Pose(breath=t, blink=blink(t, 2.0), look=0.0, expr="calm", arms="cross", blood=False)
    place(ctx, "VICTOR", 860, 1830, 0.92, victor)
    ctx.restore()
    grade(ctx, (0.85, 1.0, 1.0), 0.2)
    vignette(ctx, 0.85)
    a = ease((lt - 1.8) / 0.3) * (1 - ease((lt - L + 0.4) / 0.3))
    if a > 0:
        text(ctx, "7 ФОТО. 7 ДАТ.", W / 2, 1580, 92, "Russo One", (1, 1, 1), stroke=10, alpha=a)
        text(ctx, "И НА ВСЕХ — МАРК", W / 2, 1680, 64, "Russo One", RED, stroke=9, alpha=a)


def scene_talk(ctx, t, b, lt):
    victor = Pose(breath=t, blink=blink(t, 2.0), look=-0.8, expr="calm", arms="cross", mouth=talking("VICTOR", t),
                  blood=False)
    mark = Pose(breath=t, blink=blink(t, 0.3), look=0.8, expr="angry", mouth=talking("MARK", t), arms="pocket")
    if t >= ev("v2")[1]:
        mark.expr = "shock"
        mark.arms = "down"
        victor.expr = "smirk"
    keys = [(0, 540, 1150, 1.0)]
    for k, st, d in EVENTS:
        if b["start"] <= st < b["end"]:
            tg = (250, 1120, 1.7) if LINES[k]["who"] == "MARK" else (840, 1150, 1.7)
            keys += [(st - b["start"], *tg), (st - b["start"] + d, *tg)]
    cam = cam_keys(lt, keys)
    ctx.save()
    apply_cam(ctx, *cam, t=t)
    memory_room(ctx, t)
    memory_chair(ctx, t)
    place(ctx, "VICTOR", 860, 1830, 0.92, victor)
    place(ctx, "MARK", 230, 1900, 0.98, mark)
    ctx.restore()
    grade(ctx, (0.85, 1.0, 1.0), 0.2)
    vignette(ctx, 0.85)


def scene_form(ctx, t, b, lt):
    ctx.set_source_rgb(0.05, 0.07, 0.08)
    ctx.paint()
    g = cairo.RadialGradient(W / 2, H / 2, 100, W / 2, H / 2, 1000)
    g.add_color_stop_rgba(0, 0.6, 0.9, 1.0, 0.18)
    g.add_color_stop_rgba(1, 0, 0, 0, 0)
    ctx.set_source(g)
    ctx.paint()
    ctx.save()
    ctx.translate(W / 2, 900)
    z = lerp(0.9, 1.0, ease(lt / 1.0)) * lerp(1.0, 1.12, lt / (b["end"] - b["start"]))
    ctx.rotate(lerp(-0.1, -0.02, ease(lt / 1.0)))
    ctx.scale(z, z)
    consent_form(ctx, lt)
    ctx.restore()
    vignette(ctx, 0.85)


def scene_reveal(ctx, t, b, lt):
    L = b["end"] - b["start"]
    mark = Pose(breath=t, blink=blink(t, 0.3), look=0.6, expr="shock", mouth=talking("MARK", t))
    victor = Pose(breath=t, blink=blink(t, 2.0), look=-1.0, expr="smirk", arms="cross", mouth=talking("VICTOR", t),
                  blood=False)
    v4 = ev("v4")
    keys = [(0, 250, 1120, 2.0), (v4[1] - b["start"], 250, 1110, 2.2), (v4[1] - b["start"] + 0.4, 840, 1130, 2.4),
            (L, 845, 1120, 2.9)]
    cam = cam_keys(lt, keys)
    ctx.save()
    apply_cam(ctx, *cam, t=t, shake=2)
    memory_room(ctx, t)
    memory_chair(ctx, t, glow=1.5)
    place(ctx, "VICTOR", 860, 1830, 0.92, victor)
    place(ctx, "MARK", 230, 1900, 0.98, mark)
    ctx.restore()
    grade(ctx, (0.85, 1.0, 1.0), 0.2)
    vignette(ctx, 0.9)


def choice_card(ctx, x, y, letter, title, sub, accent, pulse, kind, t):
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
    if kind == "chair":
        memory_chair(ctx, t, 0, 110, 0.5)
    else:
        ctx.save()
        ctx.translate(0, 860)
        ctx.scale(1.15, 1.15)
        draw_character(ctx, "ARTEM", Pose(expr="worried", look=-0.3, arms="cuffed"))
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
            (290, "A", ["СЕСТЬ", "В КРЕСЛО"], "и вернуть память", (0.80, 0.10, 0.12), "chair"),
            (790, "B", ["БЕЖАТЬ", "К АРТЁМУ"], "услышать его версию", (0.07, 0.55, 0.42), "artem"))):
        a = ease((lt - 0.4 - i * 0.35) / 0.4)
        if a <= 0:
            continue
        ctx.save()
        ctx.translate(0, (1 - a) * 400)
        ctx.push_group()
        choice_card(ctx, x, 840, letter, title, sub, acc, max(0.0, math.sin((lt - i * 0.5) * 4)), kind, t)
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
    text(ctx, "Твой выбор определит серию 4", W / 2, 1660, 46, "Oswald", (0.85, 0.85, 0.85), alpha=a)
    vignette(ctx, 0.7)


def subtitles(ctx, t):
    sp = speaking_now(t)
    if not sp:
        return
    k, st, d = sp
    who = LINES[k]["who"]
    if who == "NARR":
        return
    nm, nc = {"MARK": ("МАРК", (0.95, 0.75, 0.35)), "VICTOR": ("ВИКТОР", (0.95, 0.95, 0.95))}[who]
    lines = wrap(ctx, LINES[k]["text"], 58, "Oswald", 880)
    a = ease((t - st) / 0.15) * (1 - ease((t - st - d + 0.1) / 0.2))
    y0 = 1540 - (len(lines) - 1) * 72
    if BEATS and any(b["name"] == "form" and b["start"] <= t < b["end"] for b in BEATS):
        y0 = 1720 - (len(lines) - 1) * 72
    text(ctx, nm, W / 2, y0 - 70, 40, "Russo One", nc, stroke=7, alpha=a)
    for i, l in enumerate(lines):
        text(ctx, l, W / 2, y0 + i * 72, 58, "Oswald", (1, 1, 1), stroke=9, alpha=a)


SCENE_FN = {"recap": scene_recap, "street": scene_street, "corridor": scene_corridor, "room": scene_room,
            "talk": scene_talk, "form": scene_form, "reveal": scene_reveal, "choice": scene_choice}
FADES = {"street", "corridor", "room", "choice"}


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
        render_frame(int(tt * FPS)).write_to_png(f"/tmp/claude-0/s/050046272714/scratchpad/h_{tt:06.2f}.png")
