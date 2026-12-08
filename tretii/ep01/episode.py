"""«Третій підозрюваний» — Серія 1. Дзвінок від мертвого.
Timeline + scene drawing. Used by render.py (video) and mix.py (audio)."""
import json
import math
import os
import random
import subprocess
import sys

import cairo
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))
from characters import Pose, draw_character, draw_head_only, smooth  # noqa: E402

W, H, FPS = 1080, 1920, 30
BLACK = (0.04, 0.03, 0.05)
RED = (0.86, 0.05, 0.10)

# ------------------------------------------------------------------ LINES
LANG = os.environ.get("EP_LANG", "uk")
SUF = "" if LANG == "uk" else "_" + LANG
TR = {}
if LANG == "ru":
    TR = {
        "ТИ ВЖЕ": "ТЫ УЖЕ", "РОЗСЛІДУВАВ": "РАССЛЕДОВАЛ", "ЦЕ ВБИВСТВО": "ЭТО УБИЙСТВО",
        "ТРЕТІЙ": "ТРЕТИЙ", "ПІДОЗРЮВАНИЙ": "ПОДОЗРЕВАЕМЫЙ", "СЕРІЯ 1 · ДЗВІНОК ВІД МЕРТВОГО": "СЕРИЯ 1 · ЗВОНОК ОТ МЕРТВЕЦА",
        "Вхідний дзвінок": "Входящий звонок", "Віктор": "Виктор", "мобільний": "мобильный",
        "Відхилити": "Отклонить", "Прийняти": "Принять", "НОМЕР ЗАГИБЛОГО": "НОМЕР ПОГИБШЕГО",
        "За день до вбивства погрожував братові": "За день до убийства угрожал брату",
        "На його одязі — кров загиблого": "На его одежде — кровь погибшего",
        "Не пам'ятає останніх 6 годин": "Не помнит последних 6 часов",
        "Видалила все листування з ним": "Удалила всю переписку с ним",
        "Остання, хто заходив у квартиру": "Последняя, кто заходил в квартиру",
        "Каже: він сам попросив її прийти": "Говорит: он сам попросил её прийти",
        "АРТЕМ": "АРТЁМ", "ЄВА": "ЕВА", "брат загиблого": "брат погибшего", "дівчина загиблого": "девушка погибшего",
        "ПЕРШИЙ ПІДОЗРЮВАНИЙ": "ПЕРВЫЙ ПОДОЗРЕВАЕМЫЙ", "ДРУГА ПІДОЗРЮВАНА": "ВТОРАЯ ПОДОЗРЕВАЕМАЯ",
        "ми вчотирьох": "мы вчетвером", "ЦЕ… Я?": "ЭТО… Я?", "ХТО": "КТО", "ВБИВЦЯ?": "УБИЙЦА?",
        "ХТО ВБИВЦЯ?": "КТО УБИЙЦА?", "Кров на одязі": "Кровь на одежде", "Провал у пам'яті": "Провал в памяти",
        "Видалені повідомлення": "Удалённые сообщения", "Дивна поведінка": "Странное поведение",
        "Пиши  A  або  B": "Пиши  A  или  B", "у коментарях": "в комментариях",
        "Твій вибір визначить наступну серію": "Твой выбор определит следующую серию",
        "КРИМІНАЛІСТ": "КРИМИНАЛИСТ", "ГОЛОС У ТЕЛЕФОНІ": "ГОЛОС В ТЕЛЕФОНЕ",
    }


def L(s):
    return TR.get(s, s)


LINES = {}
_d = json.load(open(os.path.join(HERE, f"lines{SUF}.json"), encoding="utf-8"))
for k, who, txt in _d["lines"]:
    clean = " ".join(w for w in txt.split() if not (w.startswith("[") or w.endswith("]")))
    LINES[k] = dict(who=who, text=clean)
FALLBACK = {"e2": 5.2, "m8": 4.2, "n3": 1.6, "n4": 10.0}
if LANG != "uk":  # no recorded voice yet: estimate from text length
    FALLBACK = {k: max(1.0, len(v["text"]) / 14.0 + 0.4) for k, v in LINES.items()}
    FALLBACK["e2"] = FALLBACK["e2"] + 1.6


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
    return FALLBACK[k]


# ---------------------------------------------------------------- TIMELINE
EVENTS = []   # (key, start, duration)
BEATS = []    # dict(name, start, end)
SFX = []      # (name, time)


def build():
    EVENTS.clear(); BEATS.clear(); SFX.clear()
    t = 0.0

    def say(k, at, gap=0.3):
        d = dur(k)
        EVENTS.append((k, at, d))
        return at + d + gap

    def beat(name, a, b):
        BEATS.append(dict(name=name, start=a, end=b))

    # 1. Cold open: wall writing + body + title
    SFX.append(("thunder", 0.2))
    n = say("n0", 0.6)
    beat("open", 0.0, max(6.2, n))
    t = BEATS[-1]["end"]
    # 2. Mark enters
    SFX.append(("door", t + 0.1))
    beat("enter", t, t + 3.0)
    t += 3.0
    # 3. Dialogue at the crime scene
    a = t
    t = say("m1", t + 0.2)
    t = say("c1", t)
    t = say("m2", t)
    t = say("c2", t)
    beat("scene_talk", a, t + 0.2)
    t += 0.2
    # 4. Phone rings (insert of the screen)
    SFX.append(("ring", t))
    beat("phone_insert", t, t + 2.8)
    t += 2.8
    a = t
    SFX.append(("pickup", t + 0.2))
    t = say("v1", t + 0.6, gap=0.2)
    SFX.append(("hangup", t))
    t = say("m3", t + 0.4)
    SFX.append(("sting", t))
    beat("call", a, t + 0.8)
    t += 0.8
    # 5. Artem interrogation
    SFX.append(("whoosh", t - 0.15))
    a = t
    t = say("n1", t + 0.5, gap=0.5)
    t = say("m4", t)
    t = say("a1", t)
    t = say("m5", t)
    t = say("a2", t)
    SFX.append(("sting", t))
    beat("artem", a, t + 1.3)
    t += 1.3
    # 6. Eva interrogation
    SFX.append(("whoosh", t - 0.15))
    a = t
    t = say("n2", t + 0.5, gap=0.5)
    t = say("m6", t)
    t = say("e1", t)
    t = say("m7", t)
    t = say("e2", t + 0.2)
    SFX.append(("sting", t - 0.2))
    beat("eva", a, t + 0.8)
    t += 0.8
    # 7. Office: drawer, photo, note, lights out
    SFX.append(("whoosh", t - 0.15))
    beat("office_walk", t, t + 2.6)
    t += 2.6
    SFX.append(("drawer", t + 0.3))
    beat("drawer", t, t + 2.0)
    t += 2.0
    SFX.append(("sting", t + 0.1))
    beat("photo", t, t + 4.6)
    t += 4.6
    SFX.append(("flip", t))
    beat("flip", t, t + 0.8)
    t += 0.8
    a = t
    if has_audio("m8"):
        t = say("m8", t + 0.4, gap=0.6)
        t = max(t, a + 4.6)
    else:
        EVENTS.append(("m8", t + 0.3, 4.0))
        t += 4.8
    beat("note", a, t)
    beat("face", t, t + 1.6)
    t += 1.6
    SFX.append(("lightoff", t))
    beat("dark", t, t + 1.6)
    t += 1.6
    # 8. Choice
    a = t
    say("n3", t + 0.2)
    SFX.append(("boom", t))
    beat("who", a, a + 2.2)
    t = a + 2.2
    a = t
    e = say("n4", t + 0.3)
    beat("choice", a, max(e + 1.5, a + 10.5))
    SFX.append(("boom", a))
    return BEATS[-1]["end"]


TOTAL = build()


# --------------------------------------------------------------- LIP SYNC
_ENV = {}


def envelope(k):
    if k in _ENV:
        return _ENV[k]
    if not has_audio(k):
        # fake chatter for silent lines
        rng = np.random.RandomState(abs(hash(k)) % 1000)
        env = np.clip(0.5 + 0.5 * np.sin(np.arange(1000) * 0.9) * rng.rand(1000), 0, 1)
        _ENV[k] = env
        return env
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", audio_path(k), "-ac", "1", "-ar", "8000", "-f", "s16le", "-"],
                         capture_output=True).stdout
    a = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768
    hop = 80  # 100 Hz
    n = len(a) // hop
    rms = np.sqrt((a[: n * hop].reshape(n, hop) ** 2).mean(1))
    rms = rms / (np.percentile(rms, 95) + 1e-6)
    env = np.clip((rms - 0.12) * 1.4, 0, 1)
    _ENV[k] = env
    return env


def talking(who, t):
    """mouth openness for a character at time t"""
    for k, st, d in EVENTS:
        if LINES[k]["who"] == who and st <= t < st + d:
            env = envelope(k)
            i = int((t - st) * 100)
            if 0 <= i < len(env):
                return float(env[i])
            return 0.0
    return 0.0


def speaking_now(t):
    for k, st, d in EVENTS:
        if st <= t < st + d:
            return k, st, d
    return None


def blink(t, off):
    x = (t + off) % 3.9
    return 1.0 if x < 0.11 else 0.0


# ----------------------------------------------------------------- UTILS
def ease(x):
    x = max(0.0, min(1.0, x))
    return x * x * (3 - 2 * x)


def lerp(a, b, x):
    return a + (b - a) * x


def cam_keys(t, keys):
    """keys: list of (time, cx, cy, zoom). Smooth interpolation."""
    if t <= keys[0][0]:
        return keys[0][1:]
    for i in range(len(keys) - 1):
        a, b = keys[i], keys[i + 1]
        if a[0] <= t <= b[0]:
            x = ease((t - a[0]) / max(1e-6, b[0] - a[0]))
            return tuple(lerp(a[j], b[j], x) for j in (1, 2, 3))
    return keys[-1][1:]


def apply_cam(ctx, cx, cy, z, shake=0.0, t=0.0):
    sx = math.sin(t * 23.1) * shake + math.sin(t * 7.3) * shake * 0.6
    sy = math.cos(t * 19.7) * shake + math.sin(t * 5.1) * shake * 0.6
    ctx.translate(W / 2 + sx, H / 2 + sy)
    ctx.scale(z, z)
    ctx.translate(-cx, -cy)


def font(ctx, name, size, bold=True):
    ctx.select_font_face(name, cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD if bold else cairo.FONT_WEIGHT_NORMAL)
    ctx.set_font_size(size)


def text(ctx, s, x, y, size, face="Oswald", col=(1, 1, 1), align="c", stroke=0, scol=BLACK, alpha=1.0, bold=True):
    s = L(s)
    font(ctx, face, size, bold)
    ext = ctx.text_extents(s)
    if align == "c":
        x0 = x - ext.width / 2 - ext.x_bearing
    elif align == "r":
        x0 = x - ext.width - ext.x_bearing
    else:
        x0 = x
    ctx.move_to(x0, y)
    ctx.text_path(s)
    if stroke:
        ctx.set_source_rgba(*scol, alpha)
        ctx.set_line_width(stroke)
        ctx.set_line_join(cairo.LINE_JOIN_ROUND)
        ctx.stroke_preserve()
    ctx.set_source_rgba(*col, alpha)
    ctx.fill()
    return ext.width


def wrap(ctx, s, size, face, maxw):
    font(ctx, face, size)
    words, lines, cur = s.split(), [], ""
    for w in words:
        test = (cur + " " + w).strip()
        if ctx.text_extents(test).x_advance > maxw and cur:
            lines.append(cur)
            cur = w
        else:
            cur = test
    if cur:
        lines.append(cur)
    return lines


def rrect(ctx, x, y, w, h, r):
    ctx.new_sub_path()
    ctx.arc(x + w - r, y + r, r, -math.pi / 2, 0)
    ctx.arc(x + w - r, y + h - r, r, 0, math.pi / 2)
    ctx.arc(x + r, y + h - r, r, math.pi / 2, math.pi)
    ctx.arc(x + r, y + r, r, math.pi, 1.5 * math.pi)
    ctx.close_path()


def outlined(ctx, fill, lw=6, alpha=1.0):
    ctx.set_source_rgba(*fill, alpha)
    ctx.fill_preserve()
    ctx.set_source_rgb(*BLACK)
    ctx.set_line_width(lw)
    ctx.set_line_join(cairo.LINE_JOIN_ROUND)
    ctx.stroke()


def place(ctx, who, x, y, s, pose):
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(s, s)
    draw_character(ctx, who, pose)
    ctx.restore()


def vignette(ctx, strength=0.85, col=(0, 0, 0)):
    g = cairo.RadialGradient(W / 2, H / 2, H * 0.28, W / 2, H / 2, H * 0.75)
    g.add_color_stop_rgba(0, *col, 0)
    g.add_color_stop_rgba(1, *col, strength)
    ctx.rectangle(0, 0, W, H)
    ctx.set_source(g)
    ctx.fill()


def grade(ctx, col, alpha):
    ctx.save()
    ctx.set_operator(cairo.OPERATOR_MULTIPLY)
    ctx.rectangle(0, 0, W, H)
    ctx.set_source_rgba(*col, alpha)
    ctx.fill()
    ctx.restore()


def overlay(ctx, col, alpha):
    if alpha <= 0:
        return
    ctx.rectangle(0, 0, W, H)
    ctx.set_source_rgba(*col, alpha)
    ctx.fill()


# ================================================================ SCENES
# ---------------------------------------------------------------- APARTMENT
def wall_writing(ctx, t, reveal=1.0):
    lines = ["ТИ ВЖЕ", "РОЗСЛІДУВАВ", "ЦЕ ВБИВСТВО"]
    ys = [430, 560, 690]
    for i, (s, y) in enumerate(zip(lines, ys)):
        a = max(0.0, min(1.0, reveal * 3 - i))
        if a <= 0:
            continue
        ctx.save()
        ctx.translate(540, y)
        ctx.rotate(math.radians([-3, 2, -2][i]))
        text(ctx, s, 0, 0, ([120, 118, 112] if LANG == "uk" else [112, 98, 98])[i], "Caveat", (0.70, 0.02, 0.05), alpha=a)
        # drips
        rnd = random.Random(i)
        for k in range(7):
            x = rnd.uniform(-330, 330)
            L = rnd.uniform(20, 90) * a
            ctx.move_to(x, 8)
            ctx.line_to(x, 8 + L)
            ctx.set_source_rgba(0.62, 0.02, 0.05, a)
            ctx.set_line_width(rnd.uniform(4, 8))
            ctx.set_line_cap(cairo.LINE_CAP_ROUND)
            ctx.stroke()
            ctx.arc(x, 8 + L, 5, 0, 6.3)
            ctx.fill()
        ctx.restore()


def apt_bg(ctx, t, door_open=0.0, lightning=0.0, victim_phone=0.0):
    # wall
    g = cairo.LinearGradient(0, 0, 0, 1250)
    g.add_color_stop_rgb(0, 0.10, 0.12, 0.19)
    g.add_color_stop_rgb(1, 0.17, 0.19, 0.28)
    ctx.rectangle(-600, -300, 2300, 1550)
    ctx.set_source(g)
    ctx.fill()
    # wallpaper stripes
    for x in range(-600, 1700, 70):
        ctx.rectangle(x, -300, 22, 1550)
        ctx.set_source_rgba(1, 1, 1, 0.025)
        ctx.fill()
    # skirting
    ctx.rectangle(-600, 1215, 2300, 40)
    outlined(ctx, (0.09, 0.09, 0.12), 5)
    # floor
    g = cairo.LinearGradient(0, 1250, 0, 2000)
    g.add_color_stop_rgb(0, 0.13, 0.10, 0.10)
    g.add_color_stop_rgb(1, 0.22, 0.16, 0.13)
    ctx.rectangle(-600, 1255, 2300, 900)
    ctx.set_source(g)
    ctx.fill()
    for i in range(-8, 20):
        ctx.move_to(540 + i * 40, 1255)
        ctx.line_to(540 + i * 150, 2200)
        ctx.set_source_rgba(0, 0, 0, 0.35)
        ctx.set_line_width(3)
        ctx.stroke()
    # window (right) with rain
    ctx.save()
    rrect(ctx, 820, 150, 330, 560, 8)
    outlined(ctx, (0.07, 0.09, 0.16), 10)
    rrect(ctx, 840, 170, 290, 520, 4)
    ctx.clip()
    g = cairo.LinearGradient(0, 170, 0, 690)
    g.add_color_stop_rgb(0, 0.10 + lightning * 0.7, 0.16 + lightning * 0.7, 0.32 + lightning * 0.6)
    g.add_color_stop_rgb(1, 0.05, 0.07, 0.14)
    ctx.paint()
    ctx.set_source(g)
    ctx.paint()
    # moon
    ctx.arc(1050, 260, 46, 0, 6.3)
    ctx.set_source_rgba(0.85, 0.9, 1.0, 0.8)
    ctx.fill()
    # city silhouettes
    rnd = random.Random(3)
    x = 830
    while x < 1150:
        w = rnd.uniform(40, 80)
        h = rnd.uniform(120, 300)
        ctx.rectangle(x, 690 - h, w, h)
        ctx.set_source_rgb(0.03, 0.04, 0.08)
        ctx.fill()
        for wy in range(int(690 - h + 15), 680, 30):
            for wx in range(int(x + 8), int(x + w - 8), 18):
                if rnd.random() < 0.3:
                    ctx.rectangle(wx, wy, 7, 10)
                    ctx.set_source_rgba(1, 0.85, 0.4, 0.6)
                    ctx.fill()
        x += w + 4
    # rain streaks
    rnd = random.Random(7)
    for k in range(70):
        x0 = rnd.uniform(830, 1150)
        sp = rnd.uniform(900, 1500)
        y0 = (rnd.uniform(0, 700) + t * sp) % 600 + 150
        ctx.move_to(x0, y0)
        ctx.line_to(x0 - 6, y0 + 30)
        ctx.set_source_rgba(0.7, 0.8, 1, 0.35)
        ctx.set_line_width(2)
        ctx.stroke()
    ctx.restore()
    ctx.move_to(985, 150)
    ctx.line_to(985, 710)
    ctx.move_to(820, 430)
    ctx.line_to(1150, 430)
    ctx.set_source_rgb(*BLACK)
    ctx.set_line_width(10)
    ctx.stroke()
    # window light on floor
    ctx.save()
    ctx.move_to(840, 1255)
    ctx.line_to(1130, 1255)
    ctx.line_to(1300, 1650)
    ctx.line_to(700, 1650)
    ctx.close_path()
    ctx.set_source_rgba(0.5, 0.6, 1.0, 0.07 + lightning * 0.3)
    ctx.fill()
    ctx.restore()
    # door (left)
    ctx.rectangle(-70, 560, 300, 680)
    outlined(ctx, (0.05, 0.05, 0.07), 10)
    if door_open > 0:
        # corridor light
        ctx.rectangle(-60, 570, 280, 660)
        ctx.set_source_rgba(1.0, 0.85, 0.55, 0.9 * door_open)
        ctx.fill()
        ctx.move_to(-60, 1240)
        ctx.line_to(220, 1240)
        ctx.line_to(560, 2000)
        ctx.line_to(-400, 2000)
        ctx.close_path()
        ctx.set_source_rgba(1.0, 0.85, 0.55, 0.20 * door_open)
        ctx.fill()
    # door leaf (swings: narrower when open)
    lw = 280 * (1 - 0.8 * door_open)
    ctx.move_to(-60, 570)
    ctx.line_to(-60 + lw, 570 - 30 * door_open)
    ctx.line_to(-60 + lw, 1240 + 40 * door_open)
    ctx.line_to(-60, 1230)
    ctx.close_path()
    outlined(ctx, (0.30, 0.20, 0.14), 7)
    ctx.arc(-60 + lw - 30, 900, 12, 0, 6.3)
    outlined(ctx, (0.8, 0.7, 0.3), 4)
    # overturned chair
    ctx.save()
    ctx.translate(700, 1330)
    ctx.rotate(1.3)
    ctx.rectangle(-60, -10, 140, 24)
    outlined(ctx, (0.35, 0.22, 0.14), 6)
    ctx.rectangle(-60, -150, 24, 150)
    outlined(ctx, (0.35, 0.22, 0.14), 6)
    for lx in (-50, 60):
        ctx.rectangle(lx, 14, 16, 110)
        outlined(ctx, (0.30, 0.19, 0.12), 5)
    ctx.restore()
    # standing lamp knocked
    ctx.save()
    ctx.translate(560, 1240)
    ctx.move_to(0, 0)
    ctx.line_to(-180, -560)
    ctx.set_source_rgb(*BLACK)
    ctx.set_line_width(12)
    ctx.stroke()
    ctx.move_to(-230, -640)
    ctx.line_to(-120, -680)
    ctx.line_to(-110, -540)
    ctx.line_to(-200, -520)
    ctx.close_path()
    outlined(ctx, (0.55, 0.45, 0.30), 6)
    ctx.restore()
    wall_writing(ctx, t)


def body_on_floor(ctx, t, phone_glow=0.0):
    # blood pool
    ctx.save()
    ctx.translate(430, 1520)
    ctx.scale(1.0, 0.32)
    smooth(ctx, [(-260, -60), (-100, -140), (120, -120), (260, -40), (200, 80), (0, 120), (-220, 90)])
    ctx.restore()
    ctx.set_source_rgba(0.40, 0.01, 0.03, 0.95)
    ctx.fill()
    ctx.save()
    ctx.translate(880, 1510)
    ctx.rotate(-math.pi / 2)
    ctx.scale(0.72, 0.72)
    p = Pose(expr="dead", arms="down")
    draw_character(ctx, "VICTOR", p)
    ctx.restore()
    # evidence markers
    for i, (x, y) in enumerate([(240, 1640), (640, 1660), (990, 1600)]):
        ctx.move_to(x - 26, y)
        ctx.line_to(x, y - 50)
        ctx.line_to(x + 26, y)
        ctx.close_path()
        outlined(ctx, (1.0, 0.82, 0.1), 5)
        text(ctx, str(i + 1), x, y - 8, 30, "Oswald", BLACK)
    # victim's phone on the floor
    x, y = 280, 1700
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(-0.4)
    rrect(ctx, -40, -22, 80, 44, 8)
    outlined(ctx, (0.08, 0.08, 0.1), 5)
    if phone_glow > 0:
        rrect(ctx, -34, -17, 68, 34, 5)
        ctx.set_source_rgba(0.3, 1.0, 0.5, phone_glow)
        ctx.fill()
        ctx.restore()
        g = cairo.RadialGradient(x, y, 10, x, y, 160)
        g.add_color_stop_rgba(0, 0.3, 1.0, 0.5, 0.45 * phone_glow)
        g.add_color_stop_rgba(1, 0.3, 1.0, 0.5, 0)
        ctx.arc(x, y, 160, 0, 6.3)
        ctx.set_source(g)
        ctx.fill()
    else:
        ctx.restore()


def scene_apartment(ctx, t, b, lt):
    name = b["name"]
    lightning = 0.0
    for lt0 in (0.2, 3.6, 24.0, 28.6):
        d = t - lt0
        if 0 <= d < 0.5:
            lightning = max(lightning, (1 - d / 0.5) * (0.6 + 0.4 * math.sin(d * 60)))
    door = 0.0
    mark_x, walk = 280, 0.0
    mark_pose = Pose(breath=t, blink=blink(t, 0.3), look=0.5)
    cop_pose = Pose(breath=t + 1, blink=blink(t, 1.7), look=-0.6, mouth=talking("COP", t))
    phone_glow = 0.0
    shake = 0.0
    if name == "open":
        cam = cam_keys(lt, [(0, 540, 560, 1.75), (2.8, 540, 600, 1.55), (5.0, 560, 1250, 1.05), (b["end"] - b["start"], 540, 1200, 1.0)])
        mark_x = -400
    elif name == "enter":
        door = ease(lt / 0.8)
        mark_x = lerp(-180, 280, ease((lt - 0.6) / 2.0))
        walk = lt * 7 if 0.6 < lt < 2.6 else 0.0
        mark_pose.legs = "walk" if walk else "stand"
        mark_pose.walk = walk
        cam = cam_keys(lt, [(0, 540, 1200, 1.0), (3.0, 500, 1200, 1.05)])
    elif name == "scene_talk":
        door = 1.0
        # camera follows the speaker
        sp = speaking_now(t)
        target = (360, 1080, 1.35)
        if sp and LINES[sp[0]]["who"] == "COP":
            target = (760, 1080, 1.35)
        keys = [(0, 500, 1200, 1.05)]
        for k, st, d in EVENTS:
            if b["start"] <= st < b["end"]:
                who = LINES[k]["who"]
                tg = (380, 1150, 1.45) if who == "MARK" else (780, 1150, 1.45)
                keys.append((st - b["start"], *tg))
                keys.append((st - b["start"] + d, *tg))
        cam = cam_keys(lt, keys)
        mark_pose.mouth = talking("MARK", t)
        if sp and sp[0] == "m2":
            mark_pose.look = 0.0
            mark_pose.look_y = 1
    elif name == "call":
        door = 1.0
        phone_glow = 0.6 + 0.4 * math.sin(t * 10) if lt < (b["end"] - b["start"]) - 3.6 else 0.0
        mark_pose.arms = "phone"
        mark_pose.hold = "phone"
        mark_pose.expr = "worried"
        mark_pose.look = -0.3
        mark_pose.mouth = talking("MARK", t)
        v = [e for e in EVENTS if e[0] == "v1"][0]
        m3 = [e for e in EVENTS if e[0] == "m3"][0]
        if t > v[1] + v[2] * 0.55:
            mark_pose.expr = "shock"
        if t > m3[1]:
            mark_pose.expr = "shock"
            shake = 6
        L = b["end"] - b["start"]
        cam = cam_keys(lt, [(0, 380, 1250, 1.1), (1.0, 380, 1150, 1.4), (v[1] + v[2] - b["start"], 330, 1110, 2.4), (L, 320, 1100, 2.8)])
    else:
        cam = (540, 1200, 1.0)
    ctx.save()
    apply_cam(ctx, *cam, shake=shake, t=t)
    apt_bg(ctx, t, door_open=door, lightning=lightning)
    body_on_floor(ctx, t, phone_glow)
    place(ctx, "COP", 850, 1800, 0.86, cop_pose)
    if mark_x > -350:
        place(ctx, "MARK", mark_x, 1860, 0.98, mark_pose)
    ctx.restore()
    grade(ctx, (0.55, 0.62, 0.95), 0.35)
    overlay(ctx, (0.8, 0.85, 1.0), lightning * 0.35)
    vignette(ctx, 0.9)
    if name == "open":
        title_card(ctx, lt)


def title_card(ctx, lt):
    a = ease(lt / 0.6) * (1 - ease((lt - 5.2) / 0.6))
    if a <= 0:
        return
    flick = 1.0 if (int(lt * 15) % 13) != 0 else 0.4
    y = 1380
    ctx.rectangle(0, y - 150, W, 260)
    ctx.set_source_rgba(0, 0, 0, 0.55 * a)
    ctx.fill()
    text(ctx, "ТРЕТІЙ", W / 2, y - 40, 110, "Russo One", (1, 1, 1), stroke=10, alpha=a * flick)
    text(ctx, "ПІДОЗРЮВАНИЙ", W / 2, y + 60, 96, "Russo One", RED, stroke=10, alpha=a * flick)
    text(ctx, "СЕРІЯ 1 · ДЗВІНОК ВІД МЕРТВОГО", W / 2, y + 140, 44, "Oswald", (0.9, 0.9, 0.9), stroke=6, alpha=a)


# ---------------------------------------------------------------- PHONE INSERT
def scene_phone(ctx, t, b, lt):
    ctx.set_source_rgb(0.02, 0.03, 0.05)
    ctx.paint()
    vib = math.sin(t * 90) * 7 if (lt % 1.2) < 0.8 else 0
    ctx.save()
    ctx.translate(W / 2 + vib, 1000)
    z = lerp(0.92, 1.04, ease(lt / 2.8))
    ctx.scale(z, z)
    # hand (Mark's coat sleeve + skin)
    ctx.rectangle(-600, 380, 520, 700)
    outlined(ctx, (0.74, 0.60, 0.40), 10)
    smooth(ctx, [(-330, 330), (-200, 260), (-150, 420), (-250, 560), (-380, 520)])
    outlined(ctx, (0.93, 0.76, 0.62), 9)
    # phone
    rrect(ctx, -300, -560, 600, 1120, 70)
    outlined(ctx, (0.08, 0.08, 0.10), 14)
    rrect(ctx, -270, -530, 540, 1060, 50)
    g = cairo.LinearGradient(0, -530, 0, 530)
    g.add_color_stop_rgb(0, 0.10, 0.18, 0.16)
    g.add_color_stop_rgb(1, 0.02, 0.05, 0.05)
    ctx.set_source(g)
    ctx.fill()
    text(ctx, "Вхідний дзвінок", 0, -390, 40, "Oswald", (0.8, 0.9, 0.85), bold=False)
    # pulsing rings
    for k in range(3):
        ph = (lt * 0.9 + k / 3) % 1
        ctx.arc(0, -150, 110 + ph * 140, 0, 6.3)
        ctx.set_source_rgba(0.3, 1.0, 0.55, 0.5 * (1 - ph))
        ctx.set_line_width(6)
        ctx.stroke()
    ctx.arc(0, -150, 110, 0, 6.3)
    outlined(ctx, (0.85, 0.85, 0.82), 8)
    ctx.save()
    ctx.arc(0, -150, 106, 0, 6.3)
    ctx.clip()
    ctx.translate(0, -125)
    ctx.scale(0.95, 0.95)
    draw_head_only(ctx, "VICTOR", Pose(expr="smile"))
    ctx.restore()
    text(ctx, "Віктор", 0, 60, 86, "Oswald", (1, 1, 1))
    text(ctx, "мобільний", 0, 120, 38, "Oswald", (0.7, 0.8, 0.75), bold=False)
    for x, colr, lab in ((-150, (0.9, 0.15, 0.15), "Відхилити"), (150, (0.15, 0.8, 0.35), "Прийняти")):
        yy = 340 + (math.sin(lt * 8) * 8 if x > 0 else 0)
        ctx.arc(x, yy, 70, 0, 6.3)
        outlined(ctx, colr, 8)
        text(ctx, lab, x, yy + 120, 30, "Oswald", (0.85, 0.85, 0.85), bold=False)
    ctx.restore()
    # red tag
    a = ease((lt - 0.5) / 0.4)
    ctx.save()
    ctx.translate(W / 2, 330)
    ctx.rotate(-0.04)
    rrect(ctx, -330, -60, 660, 100, 14)
    ctx.set_source_rgba(*RED, a)
    ctx.fill_preserve()
    ctx.set_source_rgba(0, 0, 0, a)
    ctx.set_line_width(7)
    ctx.stroke()
    text(ctx, "НОМЕР ЗАГИБЛОГО", 0, 14, 62, "Russo One", (1, 1, 1), alpha=a)
    ctx.restore()
    vignette(ctx, 0.8)


# ---------------------------------------------------------------- INTERROGATION
def interro_bg(ctx, t, tint=(0.30, 0.35, 0.32)):
    g = cairo.LinearGradient(0, 0, 0, 1300)
    g.add_color_stop_rgb(0, tint[0] * 0.6, tint[1] * 0.6, tint[2] * 0.6)
    g.add_color_stop_rgb(1, *tint)
    ctx.rectangle(-600, -400, 2300, 1700)
    ctx.set_source(g)
    ctx.fill()
    # wall panels
    for x in range(-600, 1700, 180):
        ctx.move_to(x, -400)
        ctx.line_to(x, 1300)
        ctx.set_source_rgba(0, 0, 0, 0.18)
        ctx.set_line_width(4)
        ctx.stroke()
    # one-way mirror
    rrect(ctx, 560, 300, 520, 520, 6)
    outlined(ctx, (0.08, 0.10, 0.12), 12)
    for k in range(3):
        ctx.move_to(620 + k * 120, 320)
        ctx.line_to(560 + k * 120, 800)
        ctx.line_to(600 + k * 120, 800)
        ctx.line_to(660 + k * 120, 320)
        ctx.close_path()
        ctx.set_source_rgba(1, 1, 1, 0.05)
        ctx.fill()
    # silhouette behind the mirror (someone watching...)
    ctx.arc(930, 560, 46, 0, 6.3)
    ctx.set_source_rgba(0, 0, 0, 0.35)
    ctx.fill()
    ctx.move_to(850, 820)
    ctx.curve_to(860, 640, 1000, 640, 1010, 820)
    ctx.fill()
    # clock
    ctx.arc(200, 300, 70, 0, 6.3)
    outlined(ctx, (0.92, 0.92, 0.88), 9)
    for k in range(12):
        a = k * math.pi / 6
        ctx.move_to(200 + math.cos(a) * 52, 300 + math.sin(a) * 52)
        ctx.line_to(200 + math.cos(a) * 60, 300 + math.sin(a) * 60)
        ctx.set_source_rgb(*BLACK)
        ctx.set_line_width(4)
        ctx.stroke()
    # clock hands stuck at 3:00 (time of death...) with a twitching second hand
    for a, L, w in ((-math.pi / 2, 40, 7), (0, 30, 9)):
        ctx.move_to(200, 300)
        ctx.line_to(200 + math.cos(a) * L, 300 + math.sin(a) * L)
        ctx.set_line_width(w)
        ctx.stroke()
    a = -math.pi / 2 + (0.1 if int(t * 2) % 2 else 0)
    ctx.move_to(200, 300)
    ctx.line_to(200 + math.cos(a) * 55, 300 + math.sin(a) * 55)
    ctx.set_source_rgb(*RED)
    ctx.set_line_width(3)
    ctx.stroke()
    # camera with red led
    ctx.rectangle(-40, 120, 110, 60)
    outlined(ctx, (0.2, 0.2, 0.22), 6)
    ctx.arc(60, 150, 10, 0, 6.3)
    ctx.set_source_rgb(1, 0.1, 0.1) if int(t * 2) % 2 else ctx.set_source_rgb(0.3, 0, 0)
    ctx.fill()
    # floor
    ctx.rectangle(-600, 1300, 2300, 900)
    ctx.set_source_rgb(0.16, 0.17, 0.17)
    ctx.fill()
    for i in range(-10, 22):
        ctx.move_to(540 + i * 60, 1300)
        ctx.line_to(540 + i * 220, 2300)
        ctx.set_source_rgba(0, 0, 0, 0.25)
        ctx.set_line_width(3)
        ctx.stroke()
    ctx.move_to(-600, 1300)
    ctx.line_to(1700, 1300)
    ctx.set_source_rgb(*BLACK)
    ctx.set_line_width(6)
    ctx.stroke()


def lamp(ctx, t, x=640):
    sw = math.sin(t * 1.1) * 0.06
    ctx.save()
    ctx.translate(x, -400)
    ctx.rotate(sw)
    ctx.move_to(0, 0)
    ctx.line_to(0, 560)
    ctx.set_source_rgb(*BLACK)
    ctx.set_line_width(6)
    ctx.stroke()
    # light cone
    ctx.move_to(-70, 620)
    ctx.line_to(70, 620)
    ctx.line_to(520, 2100)
    ctx.line_to(-520, 2100)
    ctx.close_path()
    g = cairo.LinearGradient(0, 620, 0, 2100)
    g.add_color_stop_rgba(0, 1, 0.95, 0.7, 0.32)
    g.add_color_stop_rgba(1, 1, 0.95, 0.7, 0.02)
    ctx.set_source(g)
    ctx.fill()
    ctx.move_to(-90, 630)
    ctx.curve_to(-80, 560, 80, 560, 90, 630)
    ctx.close_path()
    outlined(ctx, (0.25, 0.28, 0.25), 6)
    ctx.arc(0, 632, 22, 0, math.pi)
    ctx.set_source_rgb(1, 1, 0.85)
    ctx.fill()
    ctx.restore()


def table(ctx, x0=330, x1=1120, y=1440):
    ctx.move_to(x0 + 40, y)
    ctx.line_to(x1 - 40, y)
    ctx.line_to(x1, y + 40)
    ctx.line_to(x0, y + 40)
    ctx.close_path()
    outlined(ctx, (0.62, 0.64, 0.66), 7)
    ctx.rectangle(x0, y + 40, x1 - x0, 34)
    outlined(ctx, (0.42, 0.44, 0.46), 7)
    for lx in (x0 + 30, x1 - 54):
        ctx.rectangle(lx, y + 74, 24, 330)
        outlined(ctx, (0.35, 0.36, 0.38), 6)


def fact_tags(ctx, lt, facts, name, sub, letter, accent, start_times):
    # lower-third name plate
    a = ease((lt - 0.3) / 0.4)
    x = lerp(-700, 60, a)
    ctx.save()
    rrect(ctx, x, 150, 780, 170, 18)
    outlined(ctx, (0.06, 0.06, 0.08), 6, alpha=0.92)
    ctx.arc(x + 85, 235, 58, 0, 6.3)
    outlined(ctx, accent, 6)
    text(ctx, letter, x + 85, 262, 76, "Russo One", (1, 1, 1))
    text(ctx, name, x + 170, 232, 72, "Russo One", (1, 1, 1), align="l")
    text(ctx, sub, x + 172, 290, 38, "Oswald", (0.8, 0.8, 0.8), align="l", bold=False)
    ctx.restore()
    for i, (f, st) in enumerate(zip(facts, start_times)):
        a = ease((lt - st) / 0.35)
        if a <= 0:
            continue
        y = 360 + i * 105
        xx = lerp(-900, 60, a)
        ctx.save()
        ctx.translate(xx, y)
        lines = wrap(ctx, L(f), 42, "Oswald", 820)
        h = 30 + 50 * len(lines)
        rrect(ctx, 0, 0, 900, h, 12)
        outlined(ctx, accent, 5, alpha=0.95)
        ctx.rectangle(16, 16, 12, h - 32)
        ctx.set_source_rgb(1, 1, 1)
        ctx.fill()
        for j, l in enumerate(lines):
            text(ctx, l, 50, 60 + j * 50, 42, "Oswald", (1, 1, 1), align="l")
        ctx.restore()


def scene_interro(ctx, t, b, lt, who):
    L = b["end"] - b["start"]
    narr = [e for e in EVENTS if e[0] == ("n1" if who == "ARTEM" else "n2")][0]
    nar_end = narr[1] + narr[2] - b["start"]
    mark_pose = Pose(breath=t, blink=blink(t, 0.3), look=0.7, arms="pocket", mouth=talking("MARK", t), expr="calm")
    sp_pose = Pose(breath=t + 0.7, blink=blink(t, 2.1), look=-0.7, legs="sit", arms="cuffed" if who == "ARTEM" else "table",
                   mouth=talking(who, t), expr="worried" if who == "ARTEM" else "calm")
    shake = 0.0
    if who == "ARTEM":
        sp_pose.tilt = math.sin(t * 3) * 1.5
        a2 = [e for e in EVENTS if e[0] == "a2"][0]
        m5 = [e for e in EVENTS if e[0] == "m5"][0]
        if t >= m5[1]:
            mark_pose.expr = "shock"
            mark_pose.arms = "down"
        if t >= a2[1] + a2[2]:
            mark_pose.expr = "shock"
            shake = 3
    else:
        e2 = [e for e in EVENTS if e[0] == "e2"][0]
        e1 = [e for e in EVENTS if e[0] == "e1"][0]
        m7 = [e for e in EVENTS if e[0] == "m7"][0]
        if t >= e1[1]:
            sp_pose.expr = "smirk"
        if t >= e1[1] + e1[2]:
            mark_pose.expr = "worried"
            mark_pose.arms = "down"
        if e2[1] <= t < e2[1] + 1.6:
            sp_pose.expr = "laugh"
            sp_pose.shake = t
            sp_pose.tilt = math.sin(t * 9) * 5
        elif t >= e2[1] + 1.6:
            sp_pose.expr = "smirk"
            sp_pose.tilt = -6
        if t >= e2[1] + e2[2] * 0.5:
            mark_pose.expr = "shock"
        if not has_audio("e2") and e2[1] + 1.6 <= t < e2[1] + e2[2]:
            sp_pose.mouth = 0.35 + 0.35 * math.sin(t * 22) * math.sin(t * 5)
    # camera
    keys = [(0, 760, 1050, 1.55), (nar_end, 640, 1150, 1.15)]
    for k, st, d in EVENTS:
        if b["start"] <= st < b["end"] and k[0] in "mae":
            w = LINES[k]["who"]
            tg = (330, 1060, 1.5) if w == "MARK" else (760, 1160, 1.5)
            keys.append((st - b["start"], *tg))
            keys.append((st - b["start"] + d, *tg))
    if who == "ARTEM":
        a2 = [e for e in EVENTS if e[0] == "a2"][0]
        keys.append((a2[1] + a2[2] - b["start"], 300, 1090, 2.0))
        keys.append((L, 290, 1100, 2.7))
    else:
        keys.append((L, 300, 1100, 2.6))
    keys.sort(key=lambda k: k[0])
    cam = cam_keys(lt, keys)
    ctx.save()
    apply_cam(ctx, *cam, shake=shake, t=t)
    interro_bg(ctx, t, (0.30, 0.36, 0.33) if who == "ARTEM" else (0.33, 0.30, 0.38))
    # chair behind suspect
    ctx.rectangle(640, 1060, 240, 380)
    outlined(ctx, (0.25, 0.26, 0.28), 7)
    place(ctx, who, 760, 1790, 1.0, sp_pose)
    table(ctx)
    place(ctx, "MARK", 290, 1880, 1.0, mark_pose)
    lamp(ctx, t)
    ctx.restore()
    grade(ctx, (0.85, 1.0, 0.85) if who == "ARTEM" else (0.92, 0.85, 1.0), 0.3)
    vignette(ctx, 0.85)
    # facts during narration
    if lt < nar_end + 0.4:
        fa = 1 - ease((lt - nar_end) / 0.4)
        ctx.push_group()
        nst = narr[1] - b["start"]
        if who == "ARTEM":
            facts = ["За день до вбивства погрожував братові", "На його одязі — кров загиблого", "Не пам'ятає останніх 6 годин"]
            fr = [0.33, 0.58, 0.80]
            fact_tags(ctx, lt, facts, "АРТЕМ", "брат загиблого", "A", (0.75, 0.10, 0.12), [nst + f * narr[2] for f in fr])
        else:
            facts = ["Видалила все листування з ним", "Остання, хто заходив у квартиру", "Каже: він сам попросив її прийти"]
            fr = [0.33, 0.55, 0.77]
            fact_tags(ctx, lt, facts, "ЄВА", "дівчина загиблого", "B", (0.06, 0.45, 0.35), [nst + f * narr[2] for f in fr])
        ctx.pop_group_to_source()
        ctx.paint_with_alpha(fa)
        if lt < 0.9:
            kind = "ПЕРШИЙ ПІДОЗРЮВАНИЙ" if who == "ARTEM" else "ДРУГА ПІДОЗРЮВАНА"
            text(ctx, kind, W / 2, 1560, 64, "Russo One", (1, 1, 1), stroke=8, alpha=1 - ease((lt - 0.5) / 0.4))


# ---------------------------------------------------------------- OFFICE
def office_bg(ctx, t, lamp_on=1.0, drawer=0.0):
    g = cairo.LinearGradient(0, 0, 0, 1300)
    g.add_color_stop_rgb(0, 0.16, 0.11, 0.08)
    g.add_color_stop_rgb(1, 0.30, 0.21, 0.14)
    ctx.rectangle(-600, -400, 2300, 1700)
    ctx.set_source(g)
    ctx.fill()
    # window with blinds
    ctx.rectangle(640, 180, 420, 560)
    outlined(ctx, (0.05, 0.06, 0.12), 10)
    for k in range(12):
        ctx.rectangle(650, 195 + k * 45, 400, 22)
        ctx.set_source_rgb(0.55, 0.45, 0.30)
        ctx.fill()
    # cork board with red strings
    ctx.rectangle(-80, 220, 560, 420)
    outlined(ctx, (0.62, 0.45, 0.28), 9)
    pins = [(20, 300), (200, 280), (380, 330), (90, 520), (300, 560), (430, 480)]
    for i, (x, y) in enumerate(pins):
        ctx.rectangle(x - 45, y - 30, 90, 110)
        outlined(ctx, (0.95, 0.94, 0.88), 4)
        ctx.arc(x, y + 20, 22, 0, 6.3)
        ctx.set_source_rgb(0.3, 0.3, 0.3)
        ctx.fill()
    ctx.set_source_rgb(0.8, 0.05, 0.08)
    ctx.set_line_width(4)
    for a, b2 in ((0, 1), (1, 2), (1, 4), (3, 4), (2, 5), (0, 3)):
        ctx.move_to(*pins[a])
        ctx.line_to(*pins[b2])
    ctx.stroke()
    for x, y in pins:
        ctx.arc(x, y - 30, 9, 0, 6.3)
        outlined(ctx, (0.9, 0.1, 0.1), 3)
    # floor
    ctx.rectangle(-600, 1300, 2300, 900)
    ctx.set_source_rgb(0.18, 0.12, 0.09)
    ctx.fill()
    ctx.move_to(-600, 1300)
    ctx.line_to(1700, 1300)
    ctx.set_source_rgb(*BLACK)
    ctx.set_line_width(6)
    ctx.stroke()


def desk(ctx, t, drawer=0.0, lamp_on=1.0):
    x0, x1, y = 460, 1140, 1230
    # desk lamp
    ctx.move_to(1000, y)
    ctx.line_to(960, y - 200)
    ctx.line_to(880, y - 260)
    ctx.set_source_rgb(*BLACK)
    ctx.set_line_width(10)
    ctx.stroke()
    ctx.move_to(820, y - 300)
    ctx.line_to(920, y - 300)
    ctx.line_to(940, y - 230)
    ctx.line_to(800, y - 230)
    ctx.close_path()
    outlined(ctx, (0.1, 0.35, 0.2), 6)
    if lamp_on > 0:
        ctx.move_to(805, y - 230)
        ctx.line_to(935, y - 230)
        ctx.line_to(1060, y)
        ctx.line_to(640, y)
        ctx.close_path()
        ctx.set_source_rgba(1, 0.9, 0.6, 0.35 * lamp_on)
        ctx.fill()
    # papers
    ctx.save()
    ctx.translate(620, y - 8)
    ctx.rotate(-0.08)
    ctx.rectangle(-60, -14, 160, 18)
    outlined(ctx, (0.95, 0.95, 0.9), 4)
    ctx.restore()
    # top
    ctx.move_to(x0 + 30, y)
    ctx.line_to(x1 - 30, y)
    ctx.line_to(x1, y + 36)
    ctx.line_to(x0, y + 36)
    ctx.close_path()
    outlined(ctx, (0.40, 0.25, 0.14), 7)
    ctx.rectangle(x0, y + 36, x1 - x0, 400)
    outlined(ctx, (0.32, 0.20, 0.11), 7)
    # drawer
    dy = drawer * 70
    if drawer > 0:
        ctx.rectangle(x0 + 60, y + 80, 360, 40 + dy)
        ctx.set_source_rgb(0.12, 0.07, 0.04)
        ctx.fill()
        # photo inside
        ctx.save()
        ctx.translate(x0 + 240, y + 110 + dy * 0.6)
        ctx.rectangle(-90, -18, 180, 30)
        outlined(ctx, (0.96, 0.94, 0.86), 4)
        ctx.restore()
    ctx.rectangle(x0 + 50, y + 80 + dy, 380, 130)
    outlined(ctx, (0.45, 0.29, 0.16), 7)
    ctx.rectangle(x0 + 200, y + 130 + dy, 80, 18)
    outlined(ctx, (0.8, 0.7, 0.3), 4)
    ctx.rectangle(x0 + 50, y + 250, 380, 130)
    outlined(ctx, (0.45, 0.29, 0.16), 7)


def scene_office(ctx, t, b, lt):
    name = b["name"]
    L = b["end"] - b["start"]
    mark_pose = Pose(breath=t, blink=blink(t, 0.3), look=0.5, expr="worried")
    mx, drawer = 300, 0.0
    lamp_on = 1.0
    if name == "office_walk":
        mx = lerp(-200, 300, ease(lt / 2.2))
        mark_pose.legs = "walk" if lt < 2.2 else "stand"
        mark_pose.walk = lt * 7
        cam = cam_keys(lt, [(0, 540, 1150, 1.0), (L, 560, 1180, 1.1)])
    elif name == "drawer":
        drawer = ease((lt - 0.3) / 0.8)
        mark_pose.look_y = 1
        mark_pose.look = 0.8
        cam = cam_keys(lt, [(0, 560, 1180, 1.1), (0.8, 700, 1360, 2.3), (L, 700, 1380, 2.6)])
    elif name == "face":
        mark_pose.expr = "shock"
        mark_pose.arms = "photo"
        mark_pose.hold = "photo"
        mark_pose.photo_flip = 1.0
        mark_pose.look_y = 0.6
        cam = cam_keys(lt, [(0, 300, 1150, 1.8), (L, 300, 1110, 2.8)])
        drawer = 1.0
    else:  # dark
        mark_pose.expr = "shock"
        mark_pose.arms = "photo"
        mark_pose.hold = "photo"
        mark_pose.photo_flip = 1.0
        cam = (300, 1110, 2.8)
        lamp_on = 0.0
        drawer = 1.0
    ctx.save()
    apply_cam(ctx, *cam, t=t, shake=2 if name == "face" else 0)
    office_bg(ctx, t)
    desk(ctx, t, drawer, lamp_on)
    place(ctx, "MARK", mx, 1880, 1.0, mark_pose)
    ctx.restore()
    grade(ctx, (1.0, 0.85, 0.65), 0.3)
    vignette(ctx, 0.9)
    if name == "dark":
        # flicker then black
        if lt < 0.5:
            overlay(ctx, (0, 0, 0), 0.0 if int(lt * 20) % 3 == 0 else 0.85)
        else:
            overlay(ctx, (0, 0, 0), 1.0)
            if 0.9 < lt < 1.25:
                # eyes glint in darkness
                for s in (-1, 1):
                    ctx.arc(W / 2 + s * 70, 860, 7, 0, 6.3)
                    ctx.set_source_rgba(1, 1, 1, 0.7)
                    ctx.fill()


def photo_front(ctx, lt):
    # polaroid
    rrect(ctx, -430, -520, 860, 1040, 10)
    outlined(ctx, (0.97, 0.96, 0.92), 10)
    ctx.save()
    ctx.rectangle(-380, -470, 760, 760)
    ctx.clip()
    g = cairo.LinearGradient(0, -470, 0, 290)
    g.add_color_stop_rgb(0, 0.98, 0.70, 0.40)
    g.add_color_stop_rgb(0.6, 0.95, 0.50, 0.40)
    g.add_color_stop_rgb(1, 0.30, 0.45, 0.30)
    ctx.set_source(g)
    ctx.paint()
    ctx.arc(250, -300, 90, 0, 6.3)
    ctx.set_source_rgba(1, 0.95, 0.7, 0.8)
    ctx.fill()
    order = [("ARTEM", -270, (0.46, 0.48, 0.52)), ("VICTOR", -90, (0.93, 0.93, 0.90)), ("EVA", 90, (0.07, 0.40, 0.31)), ("MARK", 270, (0.74, 0.60, 0.40))]
    for who, x, colr in order:
        ctx.save()
        ctx.translate(x, 300)
        smooth(ctx, [(-95, 10), (-90, -150), (-40, -190), (40, -190), (90, -150), (95, 10)])
        outlined(ctx, colr, 8)
        ctx.restore()
        ctx.save()
        ctx.translate(x, -10)
        ctx.scale(1.05, 1.05)
        draw_head_only(ctx, who, Pose(expr="smile", look=0.0))
        ctx.restore()
    ctx.restore()
    ctx.rectangle(-380, -470, 760, 760)
    ctx.set_source_rgb(*BLACK)
    ctx.set_line_width(6)
    ctx.stroke()
    text(ctx, "ми вчотирьох", 0, 420, 70, "Caveat", (0.15, 0.15, 0.35))


def photo_back(ctx, lt, write_t):
    rrect(ctx, -430, -520, 860, 1040, 10)
    outlined(ctx, (0.94, 0.92, 0.85), 10)
    for k in range(14):
        ctx.move_to(-380, -400 + k * 62)
        ctx.line_to(380, -400 + k * 62)
        ctx.set_source_rgba(0.3, 0.4, 0.7, 0.15)
        ctx.set_line_width(2)
        ctx.stroke()
    msg = ["Один із них", "убив його.", "", "Не довіряй", "своїй пам'яті."]
    if LANG == "ru":
        msg = ["Один из них", "убил его.", "", "Не доверяй", "своей памяти."]
    total = sum(len(m) for m in msg)
    shown = int(total * max(0.0, min(1.0, write_t)))
    y = -260
    for m in msg:
        part = m[:max(0, shown)]
        shown -= len(m)
        if part:
            text(ctx, part, -360, y, 100, "Caveat", (0.10, 0.12, 0.40), align="l")
        y += 120
    if write_t >= 1.0:
        text(ctx, "— М.", 340, 420, 80, "Caveat", (0.10, 0.12, 0.40), align="r")


def scene_photo(ctx, t, b, lt):
    name = b["name"]
    L = b["end"] - b["start"]
    ctx.set_source_rgb(0.10, 0.07, 0.05)
    ctx.paint()
    g = cairo.RadialGradient(W / 2, H / 2, 100, W / 2, H / 2, 1000)
    g.add_color_stop_rgba(0, 1, 0.8, 0.5, 0.25)
    g.add_color_stop_rgba(1, 0, 0, 0, 0)
    ctx.set_source(g)
    ctx.paint()
    ctx.save()
    ctx.translate(W / 2, 960)
    if name == "photo":
        z = lerp(0.95, 1.08, lt / L)
        ctx.rotate(-0.03)
        ctx.scale(z, z)
        photo_front(ctx, lt)
    elif name == "flip":
        f = ease(lt / L)
        sx = math.cos(f * math.pi)
        ctx.scale(max(0.02, abs(sx)) * 1.08, 1.08)
        if sx > 0:
            photo_front(ctx, lt)
        else:
            photo_back(ctx, lt, 0)
    else:  # note
        z = lerp(1.08, 1.18, lt / L)
        ctx.scale(z, z)
        ctx.translate(math.sin(t * 2) * 3, 0)
        photo_back(ctx, lt, (lt - 0.3) / (min(3.6, L - 0.8)))
    ctx.restore()
    if name == "photo":
        # creepy detail: circle around Mark himself
        a = ease((lt - 2.2) / 0.6)
        if a > 0:
            ctx.save()
            ctx.translate(W / 2, 960)
            z = lerp(0.95, 1.08, lt / L)
            ctx.rotate(-0.03)
            ctx.scale(z, z)
            ctx.arc(270, -20, 150, 0, 2 * math.pi * a)
            ctx.set_source_rgb(*RED)
            ctx.set_line_width(10)
            ctx.stroke()
            ctx.restore()
            text(ctx, "ЦЕ… Я?", W / 2, 1640, 86, "Russo One", (1, 1, 1), stroke=10, alpha=a)
    vignette(ctx, 0.9)


# ---------------------------------------------------------------- CHOICE
def scene_who(ctx, t, b, lt):
    ctx.set_source_rgb(0, 0, 0)
    ctx.paint()
    a = ease(lt / 0.3)
    z = lerp(1.4, 1.0, ease(lt / 0.5))
    jitter = (random.Random(int(t * 30)).uniform(-6, 6)) if lt < 1.5 else 0
    ctx.save()
    ctx.translate(W / 2 + jitter, 900)
    ctx.scale(z, z)
    text(ctx, "ХТО", 0, -40, 190, "Russo One", (1, 1, 1), alpha=a)
    text(ctx, "ВБИВЦЯ?", 0, 160, 170, "Russo One", RED, alpha=a)
    ctx.restore()


def suspect_card(ctx, who, x, y, letter, name, clues, accent, pulse):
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
    ctx.save()
    ctx.translate(0, 860)
    ctx.scale(1.15, 1.15)
    pose = Pose(expr="worried" if who == "ARTEM" else "smirk", look=0.2 if who == "ARTEM" else -0.2,
                arms="cuffed" if who == "ARTEM" else "down")
    draw_character(ctx, who, pose)
    ctx.restore()
    ctx.restore()
    rrect(ctx, -205, -305, 410, 420, 18)
    ctx.set_source_rgb(*BLACK)
    ctx.set_line_width(6)
    ctx.stroke()
    ctx.arc(-170, -290, 62, 0, 6.3)
    outlined(ctx, accent, 7)
    text(ctx, letter, -170, -262, 84, "Russo One", (1, 1, 1))
    text(ctx, name, 0, 200, 76, "Russo One", (1, 1, 1))
    for i, c in enumerate(clues):
        text(ctx, c, 0, 270 + i * 54, 40, "Oswald", (0.85, 0.85, 0.85), bold=False)
    ctx.restore()


def scene_choice(ctx, t, b, lt):
    g = cairo.LinearGradient(0, 0, 0, H)
    g.add_color_stop_rgb(0, 0.12, 0.02, 0.03)
    g.add_color_stop_rgb(1, 0.02, 0.02, 0.04)
    ctx.set_source(g)
    ctx.paint()
    # scanlines
    for y in range(0, H, 6):
        ctx.rectangle(0, y, W, 2)
        ctx.set_source_rgba(0, 0, 0, 0.18)
        ctx.fill()
    text(ctx, "ХТО ВБИВЦЯ?", W / 2, 300, 120, "Russo One", (1, 1, 1), stroke=10)
    for i, (who, x, letter, name, clues, acc) in enumerate((
            ("ARTEM", 290, "A", "АРТЕМ", ["Кров на одязі", "Провал у пам'яті"], (0.80, 0.10, 0.12)),
            ("EVA", 790, "B", "ЄВА", ["Видалені повідомлення", "Дивна поведінка"], (0.07, 0.55, 0.42)))):
        a = ease((lt - 0.2 - i * 0.35) / 0.4)
        if a <= 0:
            continue
        pulse = max(0.0, math.sin((lt - i * 0.5) * 4))
        ctx.save()
        ctx.translate(0, (1 - a) * 400)
        ctx.push_group()
        suspect_card(ctx, who, x, 840, letter, name, clues, acc, pulse)
        ctx.pop_group_to_source()
        ctx.paint_with_alpha(a)
        ctx.restore()
    a = ease((lt - 1.2) / 0.4)
    ctx.arc(540, 840, 62, 0, 6.3)
    outlined(ctx, (0.95, 0.95, 0.95), 7, alpha=a)
    text(ctx, "VS", 540, 862, 58, "Russo One", BLACK, alpha=a)
    a = ease((lt - 1.8) / 0.4)
    bob = math.sin(lt * 6) * 8
    text(ctx, "Пиши  A  або  B", W / 2, 1360, 84, "Russo One", (1, 0.85, 0.15), stroke=10, alpha=a)
    text(ctx, "у коментарях", W / 2, 1450, 70, "Russo One", (1, 1, 1), stroke=9, alpha=a)
    # arrow down
    ctx.save()
    ctx.translate(W / 2, 1530 + bob)
    ctx.move_to(-50, 0)
    ctx.line_to(50, 0)
    ctx.line_to(0, 60)
    ctx.close_path()
    outlined(ctx, (1, 0.85, 0.15), 6, alpha=a)
    ctx.restore()
    a = ease((lt - 3.0) / 0.4)
    text(ctx, "Твій вибір визначить наступну серію", W / 2, 1660, 46, "Oswald", (0.85, 0.85, 0.85), alpha=a)
    vignette(ctx, 0.7)


# ---------------------------------------------------------------- SUBTITLES
def subtitles(ctx, t, bname):
    sp = speaking_now(t)
    if not sp:
        return
    k, st, d = sp
    who = LINES[k]["who"]
    if who == "NARR":
        return
    if k == "m8":
        return  # the note is on screen
    txt = LINES[k]["text"]
    if k == "e2":
        txt = "Ха-ха-ха… " + txt if not txt.startswith("Ха") else txt
    names = {"MARK": ("МАРК", (0.95, 0.75, 0.35)), "COP": ("КРИМІНАЛІСТ", (0.6, 0.8, 1.0)),
             "VICTIM": ("ГОЛОС У ТЕЛЕФОНІ", (0.4, 1.0, 0.6)), "ARTEM": ("АРТЕМ", (1.0, 0.45, 0.45)),
             "EVA": ("ЄВА", (0.35, 0.95, 0.70))}
    nm, nc = names[who]
    lines = wrap(ctx, txt, 58, "Oswald", 880)
    # karaoke-ish: reveal words progressively
    a = ease((t - st) / 0.15) * (1 - ease((t - st - d + 0.1) / 0.2))
    y0 = 1540 - (len(lines) - 1) * 72
    text(ctx, nm, W / 2, y0 - 70, 40, "Russo One", nc, stroke=7, alpha=a)
    for i, l in enumerate(lines):
        text(ctx, l, W / 2, y0 + i * 72, 58, "Oswald", (1, 1, 1), stroke=9, alpha=a)


# ---------------------------------------------------------------- FRAME
SCENE_FN = {
    "open": scene_apartment, "enter": scene_apartment, "scene_talk": scene_apartment, "call": scene_apartment,
    "phone_insert": scene_phone,
    "artem": lambda c, t, b, lt: scene_interro(c, t, b, lt, "ARTEM"),
    "eva": lambda c, t, b, lt: scene_interro(c, t, b, lt, "EVA"),
    "office_walk": scene_office, "drawer": scene_office, "face": scene_office, "dark": scene_office,
    "photo": scene_photo, "flip": scene_photo, "note": scene_photo,
    "who": scene_who, "choice": scene_choice,
}

FADES = {"artem", "eva", "office_walk", "who"}


def render_frame(i, surf=None):
    t = i / FPS
    if surf is None:
        surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H)
    ctx = cairo.Context(surf)
    ctx.set_source_rgb(0, 0, 0)
    ctx.paint()
    b = None
    for bb in BEATS:
        if bb["start"] <= t < bb["end"]:
            b = bb
            break
    if b is None:
        b = BEATS[-1]
    lt = t - b["start"]
    ctx.save()
    SCENE_FN[b["name"]](ctx, t, b, lt)
    ctx.restore()
    subtitles(ctx, t, b["name"])
    # transitions: dip to black
    if b["name"] in FADES and lt < 0.25:
        overlay(ctx, (0, 0, 0), 1 - lt / 0.25)
    nb = [bb for bb in BEATS if bb["start"] >= b["end"] - 1e-6]
    if nb and nb[0]["name"] in FADES and b["end"] - t < 0.2:
        overlay(ctx, (0, 0, 0), 1 - (b["end"] - t) / 0.2)
    # stings: red flash
    for name, st in SFX:
        if name == "sting" and 0 <= t - st < 0.25:
            overlay(ctx, RED, 0.25 * (1 - (t - st) / 0.25))
    surf.flush()
    return surf


if __name__ == "__main__":
    print("TOTAL", TOTAL)
    for b in BEATS:
        print(f'{b["name"]:14s} {b["start"]:7.2f} {b["end"]:7.2f}')
    for e in EVENTS:
        print(e)
    for tt in map(float, sys.argv[1:]):
        s = render_frame(int(tt * FPS))
        s.write_to_png(f"/tmp/claude-0/s/050046272714/scratchpad/f_{tt:06.2f}.png")
