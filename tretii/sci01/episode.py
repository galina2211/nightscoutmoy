"""«А что, если…?» — научный ролик №1: люди изобрели телепорт.
Ведущий — PROF (фиксированная внешность из characters.py), помощник — MAX."""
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
_spec = importlib.util.spec_from_file_location("ep01_engine", os.path.join(ROOT, "ep01", "episode.py"))
U = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(U)
text, wrap, rrect, outlined, place = U.text, U.wrap, U.rrect, U.outlined, U.place
vignette, grade, overlay, cam_keys, apply_cam = U.vignette, U.grade, U.overlay, U.cam_keys, U.apply_cam
ease, lerp, blink = U.ease, U.lerp, U.blink

W, H, FPS = 1080, 1920, 30
BLACK = (0.04, 0.03, 0.05)
CYAN = (0.30, 0.85, 1.0)
YEL = (1.0, 0.82, 0.15)
RED = (0.90, 0.15, 0.20)
LANG = os.environ.get("EP_LANG", "ru")
SUF = "" if LANG == "uk" else "_" + LANG

LINES = {}
for k, who, txt in json.load(open(os.path.join(HERE, f"lines{SUF}.json"), encoding="utf-8"))["lines"]:
    LINES[k] = dict(who=who, text=" ".join(w for w in txt.split() if not (w.startswith("[") or w.endswith("]"))))
# subtitles: digits instead of spelled-out numbers
SUBS = {
    "p2": "Факт первый: телепорт уже существует! Правда, пока только для частиц света. В 1997-м физики телепортировали "
          "квантовое состояние фотона, а в 2017-м Китай отправил его со спутника на 1400 километров. Курьеры занервничали.",
    "x5": "Ни…",
    "b2": "НИ Х***!",
    "b1": "БЛ***!",
    "p4": "Дальше хуже. В тебе примерно 7 × 10 в 27-й степени атомов. Студенты из Лестера посчитали: передача такого "
          "файла заняла бы в 350 000 раз дольше, чем существует Вселенная.",
    "p5": "А если тело при телепортации превращается в энергию, по формуле Эйнштейна выходит 1500 мегатонн. "
          "30 «Царь-бомб». Так что чихать в телепорте строго запрещено.",
    "p8": "А ты бы шагнул в телепорт? Пиши A — да, или B — нет, в комментариях. А я пока решу, кого из Максов оставить.",
}


def audio_path(k):
    return os.path.join(HERE, "audio" + SUF, f"{k}.mp3")


def has_audio(k):
    f = audio_path(k)
    return os.path.exists(f) and os.path.getsize(f) > 2000


def dur(k):
    if has_audio(k):
        return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0",
                                     audio_path(k)], capture_output=True, text=True).stdout)
    return max(1.0, len(LINES[k]["text"]) / 15 + 0.4)


EVENTS, BEATS, SFX = [], [], []


def ev(k):
    return [e for e in EVENTS if e[0] == k][0]


def build():
    def say(k, at, gap=0.25):
        d = dur(k)
        EVENTS.append((k, at, d))
        return at + d + gap

    def beat(name, a, b):
        BEATS.append(dict(name=name, start=a, end=b))
        return b

    t = say("x0", 0.3, 0.15)
    global T_CLONE
    T_CLONE = t + 0.15
    SFX.append(("zap", t - 0.5))
    SFX.append(("boom2", T_CLONE))
    t = say("x1", T_CLONE + 0.6, 0.2)
    t = say("p0", t, 0.0)
    t = say("b1", t, 0.25)
    t = say("p1", t)
    t = beat("hook", 0, t + 0.2)
    for name, keys in (("fact1", ["p2"]), ("lab2", ["x2"]), ("fact2", ["p3"]), ("fact3", ["p4"]), ("wow", ["x3"]),
                       ("fact4", ["p5"]), ("wow2", ["x5", "b2"]), ("fact5", ["p6"]), ("booth", ["x4", "x6", "p7"])):
        a = t
        SFX.append(("whoosh", t - 0.15))
        if name.startswith("fact"):
            SFX.append(("ding", t + 0.2))
        t = t + 0.35
        for k in keys:
            t = say(k, t, 0.0 if k == "x5" else 0.25)
        t = beat(name, a, t + 0.25)
    SFX.append(("boom2", ev("p5")[1] + ev("p5")[2] * 0.45))
    SFX.append(("zap", beat_start("booth") + 0.4))
    a = t
    SFX.append(("whoosh", t - 0.15))
    beat("choice", a, max(say("p8", t + 0.5) + 3.0, a + 9.0))
    return BEATS[-1]["end"]


def beat_start(n):
    return [b for b in BEATS if b["name"] == n][0]["start"]


T_CLONE = 0.0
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


def line_frac(k, t):
    k_, st, d = ev(k)
    return (t - st) / d


# ================================================================ COMMON UI
def chip(ctx, x, y, s, col, size=46, fg=(1, 1, 1), a=1.0, face="Russo One"):
    U.font(ctx, face, size)
    w = ctx.text_extents(s).x_advance
    rrect(ctx, x - w / 2 - 28, y - size - 6, w + 56, size + 34, 16)
    ctx.set_source_rgba(*col, a)
    ctx.fill_preserve()
    ctx.set_source_rgba(*BLACK, a)
    ctx.set_line_width(6)
    ctx.stroke()
    text(ctx, s, x, y, size, face, fg, alpha=a)


def pop(lt, at, d=0.3):
    return ease((lt - at) / d)


def badge(ctx, lt, at, x, y, s, col, size=44):
    a = pop(lt, at)
    if a <= 0:
        return
    ctx.save()
    ctx.translate(x, y)
    sc = lerp(0.6, 1.0, a) + 0.06 * math.sin(min(1.0, (lt - at) / 0.3) * math.pi)
    ctx.scale(sc, sc)
    chip(ctx, 0, 0, s, col, size, a=a)
    ctx.restore()


def sup(ctx, base, exp, x, y, size, col=(1, 1, 1), stroke=10):
    U.font(ctx, "Russo One", size)
    w1 = ctx.text_extents(base).x_advance
    U.font(ctx, "Russo One", size * 0.55)
    w2 = ctx.text_extents(exp).x_advance
    x0 = x - (w1 + w2) / 2
    text(ctx, base, x0, y, size, "Russo One", col, align="l", stroke=stroke)
    text(ctx, exp, x0 + w1 + 4, y - size * 0.45, size * 0.55, "Russo One", col, align="l", stroke=stroke * 0.7)


def series_tag(ctx):
    chip(ctx, 250, 120, "А ЧТО, ЕСЛИ…?", (0.10, 0.12, 0.20), 40, fg=YEL)


def host_avatar(ctx, t, x=150, y=1300, r=110, expr="smile"):
    ctx.arc(x, y, r + 8, 0, 6.3)
    ctx.set_source_rgb(*BLACK)
    ctx.fill()
    ctx.arc(x, y, r, 0, 6.3)
    ctx.set_source_rgb(*CYAN)
    ctx.fill()
    ctx.save()
    ctx.arc(x, y, r, 0, 6.3)
    ctx.clip()
    ctx.translate(x, y + 30)
    ctx.scale(r / 120, r / 120)
    pz = Pose(expr=expr, mouth=talking("PROF", t), blink=blink(t, 0.7), look=0.3)
    ctx.translate(0, 862)
    draw_character(ctx, "PROF", pz)
    ctx.restore()
    ctx.arc(x, y, r, 0, 6.3)
    ctx.set_source_rgb(*BLACK)
    ctx.set_line_width(7)
    ctx.stroke()


# ================================================================ SETS
def lab_bg(ctx, t):
    g = cairo.LinearGradient(0, -400, 0, 1300)
    g.add_color_stop_rgb(0, 0.62, 0.72, 0.82)
    g.add_color_stop_rgb(1, 0.80, 0.86, 0.92)
    ctx.rectangle(-700, -600, 2500, 1900)
    ctx.set_source(g)
    ctx.fill()
    for y in range(-600, 1300, 110):
        for x in range(-700, 1800, 110):
            ctx.rectangle(x + 3, y + 3, 104, 104)
            ctx.set_source_rgba(1, 1, 1, 0.08)
            ctx.fill()
    # chalkboard with formulas
    rrect(ctx, -60, 180, 520, 380, 10)
    outlined(ctx, (0.14, 0.26, 0.22), 10)
    for i, (s, x, y, sz) in enumerate((("E = mc²", 40, 280, 64), ("|ψ⟩ → |ψ⟩", 40, 370, 52), ("c ≈ 300 000 км/с", 40, 450, 40),
                                       ("?", 380, 520, 80))):
        text(ctx, s, x, y, sz, "DejaVu Sans", (0.92, 0.95, 0.9), align="l", bold=False)
    # shelf with flasks
    ctx.rectangle(-80, 700, 460, 18)
    outlined(ctx, (0.55, 0.40, 0.25), 5)
    for i, (x, colr) in enumerate(((0, (0.3, 0.9, 0.5)), (110, (0.9, 0.3, 0.6)), (220, (0.3, 0.7, 1.0)), (320, YEL))):
        ctx.move_to(x - 25, 700)
        ctx.line_to(x - 45, 690)
        ctx.line_to(x - 10, 600)
        ctx.line_to(x - 10, 560)
        ctx.line_to(x + 10, 560)
        ctx.line_to(x + 10, 600)
        ctx.line_to(x + 45, 690)
        ctx.line_to(x + 25, 700)
        ctx.close_path()
        outlined(ctx, (0.9, 0.95, 1.0), 5, alpha=0.8)
        ctx.move_to(x - 38, 690)
        ctx.line_to(x - 22, 650)
        ctx.line_to(x + 22, 650)
        ctx.line_to(x + 38, 690)
        ctx.close_path()
        ctx.set_source_rgba(*colr, 0.85)
        ctx.fill()
        bub = (t * 0.8 + i * 0.3) % 1
        ctx.arc(x, 650 - bub * 90, 6, 0, 6.3)
        ctx.set_source_rgba(*colr, 1 - bub)
        ctx.fill()
    # floor
    ctx.rectangle(-700, 1300, 2500, 900)
    ctx.set_source_rgb(0.40, 0.45, 0.52)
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


def booth_back(ctx, t, x, y, s=1.0, glow=0.5):
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(s, s)
    g = cairo.RadialGradient(0, -400, 30, 0, -400, 520)
    g.add_color_stop_rgba(0, *CYAN, 0.35 * glow)
    g.add_color_stop_rgba(1, *CYAN, 0)
    ctx.arc(0, -400, 520, 0, 6.3)
    ctx.set_source(g)
    ctx.fill()
    ctx.rectangle(-170, -900, 340, 900)
    ctx.set_source_rgba(0.75, 0.95, 1.0, 0.18)
    ctx.fill()
    ctx.restore()


def booth_front(ctx, t, x, y, s=1.0, glow=0.5):
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(s, s)
    # glass
    ctx.rectangle(-170, -900, 340, 900)
    ctx.set_source_rgba(0.75, 0.95, 1.0, 0.12)
    ctx.fill()
    for k in range(2):
        ctx.move_to(-120 + k * 60, -880)
        ctx.line_to(-90 + k * 60, -880)
        ctx.line_to(-130 + k * 60, -20)
        ctx.line_to(-160 + k * 60, -20)
        ctx.close_path()
        ctx.set_source_rgba(1, 1, 1, 0.18)
        ctx.fill()
    # glowing rings
    for yy in (-650, -400, -150):
        ph = 0.5 + 0.5 * math.sin(t * 5 + yy)
        U.place  # noqa
        ctx.save()
        ctx.translate(0, yy)
        ctx.scale(1, 0.18)
        ctx.arc(0, 0, 175, 0, 6.3)
        ctx.restore()
        ctx.set_source_rgba(*CYAN, 0.3 + 0.6 * glow * ph)
        ctx.set_line_width(8)
        ctx.stroke()
    # frame: base + top
    for yy, hh in ((-940, 70), (-30, 60)):
        rrect(ctx, -200, yy, 400, hh, 22)
        outlined(ctx, (0.85, 0.88, 0.92), 8)
        ctx.rectangle(-150, yy + hh / 2 - 6, 300, 12)
        ctx.set_source_rgba(*CYAN, 0.5 + 0.5 * glow)
        ctx.fill()
    for sx in (-185, 185):
        ctx.rectangle(sx - 12, -880, 24, 860)
        outlined(ctx, (0.70, 0.74, 0.80), 6)
    ctx.restore()


def scan_particles(ctx, t, x0, y0, x1, y1, n=60, a=1.0):
    rnd = random.Random(4)
    for k in range(n):
        ph = (t * 0.7 + rnd.random()) % 1
        x = lerp(x0, x1, ph) + math.sin(ph * 6 + k) * 30
        y = lerp(y0, y1, ph) + rnd.uniform(-300, 300) * math.sin(ph * math.pi)
        ctx.arc(x, y, rnd.uniform(3, 7), 0, 6.3)
        ctx.set_source_rgba(*CYAN, a * math.sin(ph * math.pi))
        ctx.fill()


# ================================================================ SCENES
def place_clone(ctx, t, x, y, s, pose):
    """Max #2: same locked look, but with a little teleport glitch now and then."""
    g = (t * 0.9) % 2.3 < 0.12
    if not g:
        place(ctx, "MAX", x, y, s, pose)
        return
    ctx.push_group()
    place(ctx, "MAX", x + 14, y, s, pose)
    ctx.pop_group_to_source()
    ctx.paint_with_alpha(0.55)
    ctx.push_group()
    place(ctx, "MAX", x - 10, y, s, pose)
    ctx.pop_group_to_source()
    ctx.paint_with_alpha(0.8)


def scene_hook(ctx, t, b, lt):
    L = b["end"] - b["start"]
    cl = T_CLONE
    two = t >= cl
    m1 = Pose(breath=t, blink=blink(t, 1.3), look=-0.6, expr="smile", mouth=talking("MAX", t), arms="point")
    m2 = Pose(breath=t + 0.4, blink=blink(t, 2.1), look=0.6, expr="shock", mouth=talking("MAX", t))
    prof = Pose(breath=t + 1, blink=blink(t, 0.4), look=0.7, expr="smile", mouth=talking("PROF", t), arms="point")
    if two:
        m1.expr = "shock"
        m1.arms = "down"
        m1.look = -0.6
        prof.arms = "down"
        prof.expr = "shock"
    b1 = ev("b1")
    if t >= b1[1]:
        prof.expr = "angry" if t < b1[1] + b1[2] else "worried"
    p1 = ev("p1")
    x1 = ev("x1")
    keys = [(0, 620, 1150, 1.15), (cl - 0.01, 700, 1150, 1.35), (cl, 620, 1120, 1.0), (x1[1] - 0.2, 620, 1120, 1.0),
            (x1[1] + 0.4, 660, 1080, 1.45), (ev("p0")[1], 660, 1080, 1.45), (ev("p0")[1] + 0.3, 250, 1060, 1.9),
            (p1[1] + 0.6, 250, 1060, 1.9), (p1[1] + 1.2, 540, 1100, 1.0), (L, 540, 1100, 1.0)]
    cam = cam_keys(lt, keys)
    shake = 10 if b1[1] <= t < b1[1] + b1[2] else 0
    ctx.save()
    apply_cam(ctx, *cam, t=t, shake=shake)
    lab_bg(ctx, t)
    glow = 0.6 + (0.4 * (0.5 + 0.5 * math.sin(t * 30)) if cl - 1.0 < t < cl else 0)
    booth_back(ctx, t, 790, 1780, 0.95, glow=glow)
    place(ctx, "MAX", 790, 1740, 0.86, m1)
    booth_front(ctx, t, 790, 1780, 0.95, glow=glow)
    if two:
        place_clone(ctx, t, 495, 1860, 0.86, m2)
    place(ctx, "PROF", 165, 1880, 0.95, prof)
    if cl - 1.0 < t < cl + 0.3:
        scan_particles(ctx, t * 3, 650, 1000, 930, 1700, 80, 1.0)
    ctx.restore()
    vignette(ctx, 0.5)
    # flash at the clone moment
    fa = 1 - ease((t - cl) / 0.5) if t >= cl else 0
    if fa > 0:
        ctx.rectangle(0, 0, W, H)
        ctx.set_source_rgba(0.85, 1, 1, fa)
        ctx.fill()
    series_tag(ctx)
    if t < cl:
        a = pop(lt, 0.2)
        ctx.save()
        ctx.translate(W / 2, 300)
        ctx.rotate(-0.04 + 0.02 * math.sin(t * 8))
        chip(ctx, 0, 0, "ЭКСПЕРИМЕНТ №1: ЧЕЛОВЕК", RED, 50, a=a)
        ctx.restore()
    if two and t < p1[1]:
        a = pop(lt, cl - b["start"] + 0.3)
        text(ctx, "СТОП… ИХ ДВОЕ?!", W / 2, 330, 92, "Russo One", YEL, stroke=12, alpha=a)
    a = ease((t - p1[1] - 1.0) / 0.4)
    if a > 0:
        ctx.save()
        ctx.translate(W / 2, 430)
        sc = lerp(1.3, 1.0, a)
        ctx.scale(sc, sc)
        text(ctx, "ЧТО, ЕСЛИ ЛЮДИ", 0, -60, 84, "Russo One", (1, 1, 1), stroke=12, alpha=a)
        text(ctx, "ИЗОБРЕТУТ", 0, 40, 84, "Russo One", (1, 1, 1), stroke=12, alpha=a)
        text(ctx, "ТЕЛЕПОРТ?", 0, 150, 110, "Russo One", YEL, stroke=14, alpha=a)
        ctx.restore()


def scene_fact1(ctx, t, b, lt):
    ctx.set_source_rgb(0.02, 0.03, 0.08)
    ctx.paint()
    rnd = random.Random(9)
    for _ in range(160):
        x, y = rnd.uniform(0, W), rnd.uniform(0, H)
        ctx.arc(x, y, rnd.uniform(1, 3), 0, 6.3)
        ctx.set_source_rgba(1, 1, 1, rnd.uniform(0.3, 1) * (0.7 + 0.3 * math.sin(t * 3 + x)))
        ctx.fill()
    # Earth
    ctx.arc(540, 2700, 1450, 0, 6.3)
    g = cairo.RadialGradient(400, 1500, 100, 540, 2700, 1450)
    g.add_color_stop_rgb(0, 0.25, 0.55, 0.95)
    g.add_color_stop_rgb(1, 0.05, 0.15, 0.40)
    ctx.set_source(g)
    ctx.fill_preserve()
    ctx.set_source_rgb(*BLACK)
    ctx.set_line_width(8)
    ctx.stroke()
    for (x, y, r) in ((300, 1400, 120), (420, 1330, 80), (800, 1420, 140), (950, 1500, 90)):
        ctx.save()
        ctx.translate(x, y)
        ctx.scale(1, 0.45)
        ctx.arc(0, 0, r, 0, 6.3)
        ctx.restore()
        ctx.set_source_rgba(0.25, 0.70, 0.35, 0.9)
        ctx.fill()
    ctx.arc(540, 2700, 1490, math.pi * 1.1, math.pi * 1.9)
    ctx.set_source_rgba(0.5, 0.8, 1, 0.35)
    ctx.set_line_width(30)
    ctx.stroke()
    # ground station
    gx, gy = 260, 1290
    ctx.move_to(gx - 60, gy + 30)
    ctx.line_to(gx + 60, gy + 30)
    ctx.line_to(gx, gy - 30)
    ctx.close_path()
    outlined(ctx, (0.8, 0.8, 0.85), 5)
    ctx.save()
    ctx.translate(gx, gy - 40)
    ctx.rotate(-0.6)
    ctx.arc(0, 0, 55, math.pi, 2 * math.pi)
    ctx.close_path()
    ctx.restore()
    outlined(ctx, (0.92, 0.92, 0.95), 5)
    # satellite
    sx, sy = 770 + math.sin(t * 0.5) * 10, 520
    for side in (-1, 1):
        ctx.rectangle(sx + side * 70 - (130 if side < 0 else 0), sy - 30, 130, 60)
        outlined(ctx, (0.20, 0.30, 0.70), 5)
        for k in range(4):
            ctx.move_to(sx + side * 70 - (130 if side < 0 else 0) + k * 32, sy - 30)
            ctx.rel_line_to(0, 60)
            ctx.set_source_rgba(1, 1, 1, 0.4)
            ctx.set_line_width(2)
            ctx.stroke()
    rrect(ctx, sx - 60, sy - 60, 120, 120, 14)
    outlined(ctx, (0.95, 0.75, 0.25), 6)
    ctx.arc(sx, sy + 70, 22, 0, math.pi)
    outlined(ctx, (0.85, 0.85, 0.9), 4)
    text(ctx, "«Мо-цзы»", sx, sy - 90, 44, "Oswald", (1, 1, 1), stroke=6)
    # quantum link
    a = pop(lt, 0.6)
    ctx.set_dash([18, 14], -t * 60)
    ctx.move_to(gx, gy - 60)
    ctx.line_to(sx, sy + 70)
    ctx.set_source_rgba(*CYAN, 0.8 * a)
    ctx.set_line_width(6)
    ctx.stroke()
    ctx.set_dash([])
    ph = (t * 0.6) % 1
    px, py = lerp(sx, gx, ph), lerp(sy + 70, gy - 60, ph)
    g = cairo.RadialGradient(px, py, 2, px, py, 60)
    g.add_color_stop_rgba(0, 1, 1, 1, a)
    g.add_color_stop_rgba(0.3, *CYAN, 0.8 * a)
    g.add_color_stop_rgba(1, *CYAN, 0)
    ctx.arc(px, py, 60, 0, 6.3)
    ctx.set_source(g)
    ctx.fill()
    series_tag(ctx)
    badge(ctx, lt, 0.3, W / 2, 270, "ФАКТ №1: ТЕЛЕПОРТ УЖЕ ЕСТЬ", (0.15, 0.45, 0.95), 46)
    f = lambda x: (ev("p2")[1] - b["start"]) + x * ev("p2")[2]  # noqa: E731
    badge(ctx, lt, f(0.30), W / 2, 760, "1997 · первый опыт (Инсбрук, Рим)", (0.10, 0.12, 0.20), 40)
    badge(ctx, lt, f(0.66), W / 2, 870, "2017 · со спутника: до 1400 км", (0.10, 0.12, 0.20), 40)
    badge(ctx, lt, f(0.86), W / 2, 980, "Нобелевка 2022 — за эти опыты", (0.85, 0.55, 0.10), 38)
    host_avatar(ctx, t)


def scene_lab2(ctx, t, b, lt):
    maxp = Pose(breath=t, blink=blink(t, 1.3), look=0.6, expr="smile", mouth=talking("MAX", t))
    m2 = Pose(breath=t + 0.4, blink=blink(t, 2.1), look=-0.6, expr="smirk")
    cam = cam_keys(lt, [(0, 560, 1080, 1.5), (b["end"] - b["start"], 560, 1080, 1.65)])
    ctx.save()
    apply_cam(ctx, *cam, t=t)
    lab_bg(ctx, t)
    booth_back(ctx, t, 900, 1780, 0.95)
    booth_front(ctx, t, 900, 1780, 0.95)
    place(ctx, "MAX", 430, 1860, 0.86, maxp)
    place_clone(ctx, t, 690, 1860, 0.86, m2)
    ctx.restore()
    vignette(ctx, 0.5)
    series_tag(ctx)


def scene_fact2(ctx, t, b, lt):
    L = b["end"] - b["start"]
    ctx.set_source_rgb(0.06, 0.09, 0.15)
    ctx.paint()
    for x in range(0, W, 60):
        ctx.move_to(x, 0)
        ctx.line_to(x, H)
        ctx.set_source_rgba(*CYAN, 0.05)
        ctx.set_line_width(2)
        ctx.stroke()
    prog = ease((lt - 1.2) / (L * 0.55))
    for bx, who_a, glow in ((290, 1 - prog, 0.9), (790, prog, 0.9)):
        booth_back(ctx, t, bx, 1620, 0.62, glow)
        if who_a > 0.02:
            ctx.push_group()
            place(ctx, "MAX", bx, 1590, 0.56, Pose(breath=t, blink=blink(t, 1.3), expr="worried" if bx < 500 else "smile",
                                                    look=0.5 if bx < 500 else -0.5))
            ctx.pop_group_to_source()
            ctx.paint_with_alpha(who_a)
        booth_front(ctx, t, bx, 1620, 0.62, glow)
    if 0.0 < prog < 1.0:
        scan_particles(ctx, t, 290, 1250, 790, 1250, 70)
        # scan line over the original
        y = 1620 - 560 * ((lt * 1.5) % 1)
        ctx.rectangle(180, y, 220, 8)
        ctx.set_source_rgba(1, 0.2, 0.3, 0.8)
        ctx.fill()
    text(ctx, "ОРИГИНАЛ", 290, 1700, 40, "Russo One", (1, 0.5, 0.5), stroke=6)
    text(ctx, "КОПИЯ?", 790, 1700, 40, "Russo One", (0.5, 1, 0.8), stroke=6)
    series_tag(ctx)
    f = lambda x: (ev("p3")[1] - b["start"]) + x * ev("p3")[2]  # noqa: E731
    badge(ctx, lt, 0.3, W / 2, 270, "ФАКТ №2: ЛЕТЯТ НЕ АТОМЫ", (0.15, 0.45, 0.95), 46)
    badge(ctx, lt, f(0.12), W / 2, 390, "передаётся только ИНФОРМАЦИЯ", (0.10, 0.12, 0.20), 40)
    badge(ctx, lt, f(0.45), W / 2, 500, "оригинал РАЗРУШАЕТСЯ", RED, 44)
    badge(ctx, lt, f(0.70), W / 2, 610, "теорема о запрете клонирования, 1982", (0.10, 0.12, 0.20), 36)
    host_avatar(ctx, t, x=150, y=860, r=100)


def scene_fact3(ctx, t, b, lt):
    L = b["end"] - b["start"]
    ctx.set_source_rgb(0.02, 0.05, 0.04)
    ctx.paint()
    rnd = random.Random(2)
    U.font(ctx, "DejaVu Sans Mono", 30)
    for col in range(22):
        x = col * 50 + 10
        sp = rnd.uniform(150, 400)
        off = rnd.uniform(0, H)
        for k in range(14):
            y = (off + t * sp + k * 40) % (H + 200) - 100
            ctx.move_to(x, y)
            ctx.set_source_rgba(0.2, 1, 0.5, 0.06 + 0.12 * (k / 14))
            ctx.show_text("1" if (k * 7 + col) % 3 else "0")
    f = lambda x: (ev("p4")[1] - b["start"]) + x * ev("p4")[2]  # noqa: E731
    series_tag(ctx)
    badge(ctx, lt, 0.3, W / 2, 270, "ФАКТ №3: СЛИШКОМ МНОГО ДАННЫХ", (0.15, 0.45, 0.95), 44)
    a = pop(lt, f(0.05))
    if a > 0:
        sup(ctx, "7 × 10", "27", W / 2, 520, 150 * (0.8 + 0.2 * a), YEL)
        text(ctx, "атомов в твоём теле", W / 2, 600, 48, "Oswald", (1, 1, 1), stroke=6, alpha=a)
    # download bar
    a = pop(lt, f(0.35))
    if a > 0:
        rrect(ctx, 90, 720, 900, 200, 24)
        outlined(ctx, (0.10, 0.12, 0.20), 6, alpha=a)
        text(ctx, "ЗАГРУЗКА МАКСА…", 140, 790, 44, "Russo One", (1, 1, 1), align="l", alpha=a)
        rrect(ctx, 140, 830, 800, 50, 25)
        ctx.set_source_rgba(0.25, 0.28, 0.35, a)
        ctx.fill()
        rrect(ctx, 140, 830, 6 + 4 * math.sin(t * 3), 50, 3)
        ctx.set_source_rgba(0.3, 1, 0.5, a)
        ctx.fill()
        text(ctx, "0,0000000001 %", 940, 790, 40, "Oswald", (0.3, 1, 0.5), align="r", alpha=a)
        ctx.save()
        ctx.arc(1000, 700, 60, 0, 6.3)
        ctx.clip()
        ctx.translate(1000, 740)
        ctx.scale(0.55, 0.55)
        draw_head_only(ctx, "MAX", Pose(expr="worried"))
        ctx.restore()
    badge(ctx, lt, f(0.62), W / 2, 1040, "~ 4 850 000 000 000 000 лет", (0.10, 0.12, 0.20), 42)
    badge(ctx, lt, f(0.80), W / 2, 1150, "~ 350 000 возрастов Вселенной", RED, 44)
    a = pop(lt, f(0.85))
    text(ctx, "оценка: студенты Университета Лестера, 2012", W / 2, 1240, 30, "Oswald", (0.7, 0.8, 0.75), alpha=a,
         bold=False)
    host_avatar(ctx, t)


def scene_wow(ctx, t, b, lt):
    big = b["name"] == "wow2"
    e1 = "shock" if big else "calm"
    maxp = Pose(breath=t, blink=blink(t, 1.3), look=0.0 if big else 0.5, expr=e1, mouth=talking("MAX", t))
    m2 = Pose(breath=t + 0.4, blink=blink(t, 2.1), look=-0.5, expr="shock" if big else "worried",
              mouth=talking("MAX", t) if big else 0)
    ctx.save()
    z = lerp(1.7, 2.0, lt / (b["end"] - b["start"]))
    apply_cam(ctx, 560, 1080, z, t=t, shake=10 if big else 0)
    lab_bg(ctx, t)
    place(ctx, "MAX", 440, 1860, 0.86, maxp)
    place_clone(ctx, t, 690, 1860, 0.86, m2)
    ctx.restore()
    vignette(ctx, 0.6)
    if big:
        ctx.rectangle(0, 0, W, H)
        ctx.set_source_rgba(1, 0.3, 0.1, 0.25 * (1 - ease(lt / 0.6)))
        ctx.fill()


def mushroom(ctx, t, x, y, s, a):
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(s, s)
    rnd = random.Random(1)
    ctx.rectangle(-60, -380, 120, 380)
    ctx.set_source_rgba(0.95, 0.55, 0.20, a)
    ctx.fill()
    for _ in range(26):
        ang = rnd.uniform(0, 2 * math.pi)
        r = rnd.uniform(0, 1)
        cx, cy = math.cos(ang) * 220 * r, -480 + math.sin(ang) * 120 * r
        ctx.arc(cx, cy, rnd.uniform(60, 120), 0, 6.3)
        colr = rnd.choice([(1, 0.85, 0.3), (1, 0.55, 0.2), (0.95, 0.35, 0.15)])
        ctx.set_source_rgba(*colr, a)
        ctx.fill()
    for k in range(8):
        ctx.arc(-300 + k * 85, -10, 70, 0, 6.3)
        ctx.set_source_rgba(0.6, 0.45, 0.35, a * 0.9)
        ctx.fill()
    ctx.restore()


def scene_fact4(ctx, t, b, lt):
    L = b["end"] - b["start"]
    f = lambda x: (ev("p5")[1] - b["start"]) + x * ev("p5")[2]  # noqa: E731
    boom_t = f(0.45)
    flash = max(0.0, 1 - abs(lt - boom_t) / 0.35) if lt > boom_t - 0.1 else 0
    g = cairo.LinearGradient(0, 0, 0, H)
    g.add_color_stop_rgb(0, 0.10, 0.04, 0.12)
    g.add_color_stop_rgb(1, 0.25, 0.10, 0.08)
    ctx.set_source(g)
    ctx.paint()
    ctx.rectangle(0, 1450, W, 470)
    ctx.set_source_rgb(0.15, 0.10, 0.10)
    ctx.fill()
    if lt < boom_t:
        glow = ease((lt - 0.4) / max(0.1, boom_t - 0.6))
        g = cairo.RadialGradient(540, 1100, 10, 540, 1100, 500)
        g.add_color_stop_rgba(0, 1, 0.95, 0.7, 0.9 * glow)
        g.add_color_stop_rgba(1, 1, 0.8, 0.4, 0)
        ctx.arc(540, 1100, 500, 0, 6.3)
        ctx.set_source(g)
        ctx.fill()
        place(ctx, "MAX", 540, 1500, 0.62, Pose(breath=t, expr="shock", blink=blink(t, 1.3)))
        overlay(ctx, (1, 0.95, 0.8), 0.0)
    else:
        mushroom(ctx, t, 540, 1480, lerp(0.6, 1.35, ease((lt - boom_t) / 1.6)), 1.0)
    series_tag(ctx)
    badge(ctx, lt, 0.3, W / 2, 270, "ФАКТ №4: E = mc²", (0.15, 0.45, 0.95), 50)
    badge(ctx, lt, f(0.22), W / 2, 390, "70 кг × (300 000 км/с)²", (0.10, 0.12, 0.20), 42)
    badge(ctx, lt, f(0.50), W / 2, 500, "6,3 квинтиллиона Дж = 1500 Мт", RED, 44)
    a = pop(lt, f(0.75))
    if a > 0:
        chip(ctx, W / 2, 620, "= 30 «ЦАРЬ-БОМБ»", YEL, 52, fg=BLACK, a=a)
        for k in range(30):
            x = 150 + (k % 10) * 87
            y = 700 + (k // 10) * 70
            if pop(lt, f(0.75) + k * 0.03) <= 0:
                continue
            ctx.save()
            ctx.translate(x, y)
            ctx.scale(1, 0.6)
            ctx.arc(0, 0, 26, 0, 6.3)
            ctx.restore()
            outlined(ctx, (0.25, 0.27, 0.30), 4)
            ctx.move_to(-30, -6)
            ctx.line_to(-44, -16)
            ctx.line_to(-44, 16)
            ctx.line_to(-30, 6)
            ctx.close_path()
            outlined(ctx, (0.25, 0.27, 0.30), 3)
    text(ctx, "(если бы телепорт превращал тело в энергию)", W / 2, 960, 38, "Oswald", (1, 0.9, 0.8),
         alpha=pop(lt, f(0.05)), stroke=6)
    overlay(ctx, (1, 0.95, 0.85), flash * 0.9)
    host_avatar(ctx, t, x=150, y=1300)


WORLD = [  # rough continents on a flat map (x, y, rx, ry)
    (230, 560, 120, 90), (290, 700, 70, 110), (560, 520, 70, 60), (580, 690, 90, 120), (760, 530, 170, 90),
    (860, 760, 70, 50), (320, 520, 70, 40)]


def scene_fact5(ctx, t, b, lt):
    f = lambda x: (ev("p6")[1] - b["start"]) + x * ev("p6")[2]  # noqa: E731
    ctx.set_source_rgb(0.08, 0.20, 0.38)
    ctx.paint()
    rrect(ctx, 60, 380, 960, 560, 30)
    outlined(ctx, (0.15, 0.40, 0.70), 8)
    for (x, y, rx, ry) in WORLD:
        ctx.save()
        ctx.translate(x, y)
        ctx.scale(rx, ry)
        ctx.arc(0, 0, 1, 0, 6.3)
        ctx.restore()
        outlined(ctx, (0.35, 0.75, 0.40), 5)
    tokyo, paris = (900, 580), (560, 500)
    for (x, y), nm in ((tokyo, "Токио"), (paris, "Париж")):
        ctx.arc(x, y, 16, 0, 6.3)
        outlined(ctx, RED, 4)
        text(ctx, nm, x, y - 30, 40, "Russo One", (1, 1, 1), stroke=6)
    a = pop(lt, f(0.40), 0.6)
    if a > 0:
        ctx.move_to(*tokyo)
        ctx.curve_to(820, 330, 640, 330, *paris)
        ctx.set_dash([16, 12], -t * 80)
        ctx.set_source_rgba(*CYAN, a)
        ctx.set_line_width(7)
        ctx.stroke()
        ctx.set_dash([])
    series_tag(ctx)
    badge(ctx, lt, 0.3, W / 2, 270, "А ЕСЛИ БЫ ПОЛУЧИЛОСЬ?", YEL, 50)
    # crossed-out transport icons
    a = pop(lt, f(0.12))
    if a > 0:
        for i, kind in enumerate(("car", "plane", "train")):
            x, y = 230 + i * 310, 1080
            ctx.save()
            ctx.translate(x, y)
            ctx.push_group()
            rrect(ctx, -120, -90, 240, 180, 24)
            outlined(ctx, (0.95, 0.95, 0.97), 6)
            if kind == "car":
                rrect(ctx, -80, -10, 160, 50, 14)
                outlined(ctx, (0.9, 0.3, 0.3), 5)
                rrect(ctx, -50, -45, 100, 40, 12)
                outlined(ctx, (0.9, 0.3, 0.3), 5)
                for wx in (-45, 45):
                    ctx.arc(wx, 45, 18, 0, 6.3)
                    outlined(ctx, BLACK, 3)
            elif kind == "plane":
                smooth(ctx, [(-90, 0), (-40, -14), (90, -8), (100, 0), (90, 8), (-40, 14)])
                outlined(ctx, (0.3, 0.5, 0.9), 5)
                ctx.move_to(0, -10)
                ctx.line_to(-30, -70)
                ctx.line_to(10, -70)
                ctx.line_to(30, -10)
                ctx.close_path()
                outlined(ctx, (0.3, 0.5, 0.9), 5)
            else:
                rrect(ctx, -90, -50, 180, 90, 20)
                outlined(ctx, (0.2, 0.7, 0.4), 5)
                for wx in (-60, -10, 40):
                    ctx.rectangle(wx, -35, 34, 30)
                    outlined(ctx, (0.85, 0.95, 1), 3)
            ctx.move_to(-110, -80)
            ctx.line_to(110, 80)
            ctx.set_source_rgb(*RED)
            ctx.set_line_width(14)
            ctx.stroke()
            ctx.pop_group_to_source()
            ctx.paint_with_alpha(a)
            ctx.restore()
    badge(ctx, lt, f(0.48), W / 2, 1290, "обед в Токио — ужин в Париже", (0.10, 0.12, 0.20), 42)
    badge(ctx, lt, f(0.80), W / 2, 1400, "границы теряют смысл", RED, 44)
    host_avatar(ctx, t, x=150, y=1580, r=95)


def scene_booth(ctx, t, b, lt):
    L = b["end"] - b["start"]
    maxp = Pose(breath=t, blink=blink(t, 1.3), look=-0.7, expr="worried", mouth=talking("MAX", t), arms="point")
    m2 = Pose(breath=t + 0.4, blink=blink(t, 2.1), look=0.7, expr="angry", mouth=talking("MAX2", t), arms="cross")
    prof = Pose(breath=t + 1, blink=blink(t, 0.4), look=0.6, expr="calm", mouth=talking("PROF", t))
    if t >= ev("p7")[1]:
        maxp.arms = "down"
        m2.arms = "down"
        maxp.expr = m2.expr = "worried"
    p7 = ev("p7")
    keys = [(0, 640, 1080, 1.3), (ev("x6")[1] - b["start"], 720, 1080, 1.5),
            (p7[1] - b["start"], 300, 1080, 1.6), (p7[1] + p7[2] * 0.6 - b["start"], 540, 1080, 1.0), (L, 540, 1080, 1.0)]
    cam = cam_keys(lt, keys)
    ctx.save()
    apply_cam(ctx, *cam, t=t)
    lab_bg(ctx, t)
    booth_back(ctx, t, 820, 1780, 0.95, glow=1.0)
    place_clone(ctx, t, 820, 1740, 0.86, m2)
    booth_front(ctx, t, 820, 1780, 0.95, glow=1.0)
    place(ctx, "MAX", 520, 1860, 0.86, maxp)
    place(ctx, "PROF", 200, 1880, 0.95, prof)
    ctx.restore()
    vignette(ctx, 0.5)
    series_tag(ctx)
    a = pop(lt, p7[1] + p7[2] * 0.55 - b["start"], 0.4)
    if a > 0:
        text(ctx, "КТО ИЗ НИХ — ТЫ?", W / 2, 430, 86, "Russo One", YEL, stroke=12, alpha=a)


def choice_card(ctx, t, x, y, letter, title, sub, accent, pulse, kind):
    ctx.save()
    ctx.translate(x, y)
    s = 1 + pulse * 0.03
    ctx.scale(s, s)
    rrect(ctx, -230, -330, 460, 760, 26)
    outlined(ctx, (0.08, 0.10, 0.16), 9)
    rrect(ctx, -230, -330, 460, 760, 26)
    ctx.set_source_rgb(*accent)
    ctx.set_line_width(8)
    ctx.stroke()
    ctx.save()
    rrect(ctx, -205, -305, 410, 420, 18)
    ctx.clip()
    g = cairo.LinearGradient(0, -305, 0, 115)
    g.add_color_stop_rgb(0, accent[0] * 0.6, accent[1] * 0.6, accent[2] * 0.6)
    g.add_color_stop_rgb(1, 0.05, 0.06, 0.10)
    ctx.set_source(g)
    ctx.paint()
    if kind == "yes":
        booth_back(ctx, t, 0, 120, 0.42, 1.0)
        place(ctx, "MAX", 0, 100, 0.38, Pose(expr="smile", blink=blink(t, 1.3)))
        booth_front(ctx, t, 0, 120, 0.42, 1.0)
    else:
        ctx.translate(0, 760)
        ctx.scale(1.0, 1.0)
        draw_character(ctx, "MAX", Pose(expr="worried", arms="cross", blink=blink(t, 1.3)))
    ctx.restore()
    rrect(ctx, -205, -305, 410, 420, 18)
    ctx.set_source_rgb(*BLACK)
    ctx.set_line_width(6)
    ctx.stroke()
    ctx.arc(-170, -290, 62, 0, 6.3)
    outlined(ctx, accent, 7)
    text(ctx, letter, -170, -262, 84, "Russo One", (1, 1, 1))
    text(ctx, title, 0, 220, 90, "Russo One", (1, 1, 1))
    text(ctx, sub, 0, 300, 40, "Oswald", (0.85, 0.85, 0.85), bold=False)
    ctx.restore()


def scene_choice(ctx, t, b, lt):
    g = cairo.LinearGradient(0, 0, 0, H)
    g.add_color_stop_rgb(0, 0.06, 0.10, 0.22)
    g.add_color_stop_rgb(1, 0.02, 0.03, 0.08)
    ctx.set_source(g)
    ctx.paint()
    series_tag(ctx)
    text(ctx, "ТЫ БЫ ШАГНУЛ", W / 2, 270, 96, "Russo One", (1, 1, 1), stroke=10)
    text(ctx, "В ТЕЛЕПОРТ?", W / 2, 380, 104, "Russo One", YEL, stroke=10)
    for i, (x, letter, title, sub, acc, kind) in enumerate((
            (290, "A", "ДА", "пирожки важнее", (0.10, 0.65, 0.45), "yes"),
            (790, "B", "НЕТ", "мне хватит одного меня", (0.85, 0.15, 0.20), "no"))):
        a = ease((lt - 0.4 - i * 0.35) / 0.4)
        if a <= 0:
            continue
        ctx.save()
        ctx.translate(0, (1 - a) * 400)
        ctx.push_group()
        choice_card(ctx, t, x, 860, letter, title, sub, acc, max(0.0, math.sin((lt - i * 0.5) * 4)), kind)
        ctx.pop_group_to_source()
        ctx.paint_with_alpha(a)
        ctx.restore()
    a = ease((lt - 1.3) / 0.4)
    ctx.arc(540, 860, 62, 0, 6.3)
    outlined(ctx, (0.95, 0.95, 0.95), 7, alpha=a)
    text(ctx, "VS", 540, 882, 58, "Russo One", BLACK, alpha=a)
    a = ease((lt - 1.8) / 0.4)
    text(ctx, "Пиши  A  или  B", W / 2, 1380, 84, "Russo One", YEL, stroke=10, alpha=a)
    text(ctx, "в комментариях", W / 2, 1470, 70, "Russo One", (1, 1, 1), stroke=9, alpha=a)
    ctx.save()
    ctx.translate(W / 2, 1550 + math.sin(lt * 6) * 8)
    ctx.move_to(-50, 0)
    ctx.line_to(50, 0)
    ctx.line_to(0, 60)
    ctx.close_path()
    outlined(ctx, YEL, 6, alpha=a)
    ctx.restore()
    host_avatar(ctx, t, x=150, y=1700, r=90)
    vignette(ctx, 0.5)


def subtitles(ctx, t, bname):
    sp = speaking_now(t)
    if not sp or bname == "choice":
        return
    k, st, d = sp
    if k in ("b1", "b2"):
        txt = SUBS[k]
        sc = 1.0 + 0.25 * (1 - ease((t - st) / 0.2))
        ctx.save()
        ctx.translate(W / 2, 1500)
        ctx.rotate(-0.06)
        ctx.scale(sc, sc)
        rrect(ctx, -330, -95, 660, 170, 30)
        outlined(ctx, RED, 10)
        text(ctx, txt, 0, 30, 110, "Russo One", (1, 1, 1), stroke=12)
        text(ctx, "*цензура*", 0, -110, 40, "Caveat", (1, 1, 1), stroke=6)
        ctx.restore()
        return
    who = LINES[k]["who"]
    nm, nc = {"PROF": ("ПРОФЕССОР", CYAN), "MAX": ("МАКС", YEL), "MAX2": ("МАКС №2", YEL)}[who]
    txt = SUBS.get(k, LINES[k]["text"])
    # long lines: show the current chunk (~8 words) so it stays readable
    words = txt.split()
    chunks, cur = [], []
    for w in words:
        cur.append(w)
        if len(cur) >= 8 or w.endswith((".", "!", "?")):
            chunks.append(" ".join(cur))
            cur = []
    if cur:
        chunks.append(" ".join(cur))
    lens = np.cumsum([len(c) for c in chunks])
    frac = (t - st) / d * lens[-1]
    ci = int(np.searchsorted(lens, frac, side="right"))
    ci = min(ci, len(chunks) - 1)
    lines = wrap(ctx, chunks[ci], 60, "Oswald", 880)
    a = ease((t - st) / 0.15) * (1 - ease((t - st - d + 0.1) / 0.2))
    y0 = 1560 - (len(lines) - 1) * 74
    text(ctx, nm, W / 2, y0 - 72, 40, "Russo One", nc, stroke=7, alpha=a)
    for i, l in enumerate(lines):
        text(ctx, l, W / 2, y0 + i * 74, 60, "Oswald", (1, 1, 1), stroke=10, alpha=a)


SCENE_FN = {"hook": scene_hook, "fact1": scene_fact1, "lab2": scene_lab2, "fact2": scene_fact2, "fact3": scene_fact3,
            "wow": scene_wow, "wow2": scene_wow, "fact4": scene_fact4, "fact5": scene_fact5, "booth": scene_booth, "choice": scene_choice}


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
    subtitles(ctx, t, b["name"])
    # quick whoosh-wipe transition
    if lt < 0.18 and b["name"] != "hook":
        x = W * (1 - lt / 0.18)
        ctx.rectangle(x - W, 0, W * 0.25, H)
        ctx.set_source_rgba(*CYAN, 0.9)
        ctx.fill()
    surf.flush()
    return surf


if __name__ == "__main__":
    print("TOTAL", TOTAL)
    for b in BEATS:
        print(f'{b["name"]:8s} {b["start"]:6.2f} {b["end"]:6.2f}')
    for tt in map(float, sys.argv[1:]):
        render_frame(int(tt * FPS)).write_to_png(f"/tmp/claude-0/s/050046272714/scratchpad/s_{tt:06.2f}.png")
