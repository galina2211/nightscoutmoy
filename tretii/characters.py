"""
«Третій підозрюваний» — CHARACTER LOCK.

Every character is drawn ONLY by code in this file, from the fixed palettes and
proportions below. Reuse this file unchanged in every episode so the faces,
hair, clothes and colours stay identical across the whole series.

Coordinate system (character space): feet at (0, 0), y grows downward,
head top at about y = -1000. Draw with ctx already translated/scaled.
"""
import math
import cairo

OL = 7.0         # inner outline width (character units)
OUTER = 26.0     # silhouette outline width (bold contour around the character)
BLACK = (0.04, 0.03, 0.05)

# ----------------------------------------------------------------- PALETTES
# !!! LOCKED. Do not edit between episodes. !!!
PAL = {
    "MARK": dict(  # детектив Марк, ~42 роки
        skin=(0.93, 0.76, 0.62), skin_sh=(0.80, 0.60, 0.48),
        hair=(0.19, 0.13, 0.10), streak=(0.78, 0.78, 0.80),
        eye=(0.30, 0.45, 0.60),
        coat=(0.74, 0.60, 0.40), coat_sh=(0.58, 0.45, 0.28),
        shirt=(0.24, 0.26, 0.31), tie=(0.58, 0.07, 0.10),
        pants=(0.17, 0.17, 0.21), shoes=(0.28, 0.16, 0.08),
    ),
    "ARTEM": dict(  # Артем, брат загиблого, ~25
        skin=(0.95, 0.80, 0.68), skin_sh=(0.83, 0.64, 0.52),
        hair=(0.70, 0.58, 0.36), eye=(0.42, 0.30, 0.18),
        hood=(0.46, 0.48, 0.52), hood_sh=(0.36, 0.37, 0.41),
        blood=(0.62, 0.03, 0.06),
        pants=(0.22, 0.30, 0.46), shoes=(0.92, 0.92, 0.90),
    ),
    "EVA": dict(  # Єва, дівчина загиблого, ~27
        skin=(0.98, 0.87, 0.81), skin_sh=(0.88, 0.72, 0.67),
        hair=(0.07, 0.06, 0.09), hair_hl=(0.20, 0.24, 0.36),
        eye=(0.20, 0.62, 0.42), lips=(0.78, 0.05, 0.12),
        coat=(0.07, 0.40, 0.31), coat_sh=(0.04, 0.28, 0.22),
        top=(0.09, 0.09, 0.11), pants=(0.09, 0.09, 0.11), shoes=(0.05, 0.05, 0.06),
    ),
    "VICTOR": dict(  # загиблий (Віктор), ~35
        skin=(0.90, 0.75, 0.62), skin_sh=(0.78, 0.60, 0.50),
        hair=(0.36, 0.22, 0.12), eye=(0.35, 0.25, 0.15),
        shirt=(0.93, 0.93, 0.90), shirt_sh=(0.78, 0.79, 0.80),
        blood=(0.62, 0.03, 0.06), pants=(0.20, 0.20, 0.24), shoes=(0.12, 0.10, 0.10),
    ),
    "COP": dict(  # криміналіст
        skin=(0.85, 0.66, 0.52), skin_sh=(0.72, 0.53, 0.42),
        hair=(0.15, 0.12, 0.10), eye=(0.25, 0.20, 0.15),
        suit=(0.93, 0.95, 0.97), suit_sh=(0.76, 0.80, 0.86),
        glove=(0.30, 0.55, 0.85), mask=(0.70, 0.85, 0.95), shoes=(0.85, 0.88, 0.92),
    ),
    # ---- science series (sci01+) ----
    "PROF": dict(  # ведущий-рассказчик научных роликов (LOCK для всей серии)
        skin=(0.95, 0.79, 0.66), skin_sh=(0.84, 0.64, 0.52),
        hair=(0.24, 0.16, 0.11), hair_hl=(0.42, 0.30, 0.20), grey=(0.72, 0.72, 0.74),
        beard=(0.30, 0.21, 0.15), eye=(0.30, 0.52, 0.42),
        coat=(0.97, 0.98, 0.99), coat_sh=(0.80, 0.84, 0.90),
        shirt=(0.12, 0.18, 0.32), frame=(0.12, 0.12, 0.14),
        pants=(0.20, 0.22, 0.30), shoes=(0.30, 0.18, 0.10),
    ),
    "MAX": dict(  # Макс, любопытный студент
        skin=(0.92, 0.72, 0.58), skin_sh=(0.80, 0.58, 0.46),
        hair=(0.12, 0.14, 0.30), eye=(0.35, 0.58, 0.25),
        hood=(0.99, 0.78, 0.15), hood_sh=(0.86, 0.62, 0.08),
        pants=(0.20, 0.22, 0.28), shoes=(0.92, 0.25, 0.25),
    ),
}


# ------------------------------------------------------------------ HELPERS
def smooth(ctx, pts, closed=True):
    n = len(pts)
    ctx.move_to(*pts[0])
    rng = n if closed else n - 1
    for i in range(rng):
        p0 = pts[(i - 1) % n] if (closed or i > 0) else pts[0]
        p1 = pts[i]
        p2 = pts[(i + 1) % n]
        p3 = pts[(i + 2) % n] if (closed or i + 2 < n) else pts[-1]
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        ctx.curve_to(*c1, *c2, *p2)
    if closed:
        ctx.close_path()


def ik(S, T, L1, L2, bend):
    """Two-bone IK. bend=+1/-1 picks the elbow side."""
    dx, dy = T[0] - S[0], T[1] - S[1]
    d = math.hypot(dx, dy)
    d = max(1e-3, min(d, L1 + L2 - 1e-3))
    a = (L1 * L1 - L2 * L2 + d * d) / (2 * d)
    h = math.sqrt(max(0.0, L1 * L1 - a * a))
    ux, uy = dx / max(1e-6, math.hypot(dx, dy)), dy / max(1e-6, math.hypot(dx, dy))
    mx, my = S[0] + ux * a, S[1] + uy * a
    E = (mx - uy * h * bend, my + ux * h * bend)
    if math.hypot(dx, dy) > L1 + L2:
        T = (S[0] + ux * (L1 + L2), S[1] + uy * (L1 + L2))
    return E, T


class Pen:
    """Draws filled shapes with black outlines. In silhouette mode everything
    becomes one fat black blob = the bold contour around the character."""

    def __init__(self, ctx, sil=False):
        self.c = ctx
        self.sil = sil

    def shape(self, fill, lw=OL, alpha=1.0):
        c = self.c
        if self.sil:
            c.set_source_rgb(*BLACK)
            c.fill_preserve()
            c.set_line_width(OUTER)
            c.set_line_join(cairo.LINE_JOIN_ROUND)
            c.stroke()
            return
        c.set_source_rgba(*fill, alpha)
        c.fill_preserve()
        c.set_source_rgb(*BLACK)
        c.set_line_width(lw)
        c.set_line_join(cairo.LINE_JOIN_ROUND)
        c.stroke()

    def fill(self, col, alpha=1.0):
        """Fill without outline (shading, details). Skipped in silhouette."""
        if self.sil:
            self.c.new_path()
            return
        self.c.set_source_rgba(*col, alpha)
        self.c.fill()

    def line(self, lw=OL * 0.8, col=BLACK, alpha=1.0):
        if self.sil:
            self.c.new_path()
            return
        c = self.c
        c.set_source_rgba(*col, alpha)
        c.set_line_width(lw)
        c.set_line_cap(cairo.LINE_CAP_ROUND)
        c.set_line_join(cairo.LINE_JOIN_ROUND)
        c.stroke()

    def limb(self, pts, width, col):
        c = self.c
        c.set_line_cap(cairo.LINE_CAP_ROUND)
        c.set_line_join(cairo.LINE_JOIN_ROUND)
        c.move_to(*pts[0])
        for p in pts[1:]:
            c.line_to(*p)
        if self.sil:
            c.set_source_rgb(*BLACK)
            c.set_line_width(width + OUTER)
            c.stroke()
            return
        path = c.copy_path()
        c.set_source_rgb(*BLACK)
        c.set_line_width(width + 2 * OL)
        c.stroke()
        c.append_path(path)
        c.set_source_rgb(*col)
        c.set_line_width(width)
        c.stroke()

    def ellipse(self, x, y, rx, ry):
        c = self.c
        c.save()
        c.translate(x, y)
        c.scale(rx, ry)
        c.arc(0, 0, 1, 0, 2 * math.pi)
        c.restore()


# ---------------------------------------------------------------- POSE
class Pose:
    def __init__(self, **kw):
        self.mouth = 0.0        # 0..1 lip-sync openness
        self.blink = 0.0        # 0..1
        self.expr = "neutral"   # neutral shock worried angry smirk laugh dead calm
        self.look = 0.0         # pupils -1..1 (x)
        self.look_y = 0.0
        self.tilt = 0.0         # head tilt deg
        self.arms = "down"      # down phone cuffed photo pocket point cross
        self.legs = "stand"     # stand sit walk
        self.walk = 0.0         # walk phase (radians)
        self.breath = 0.0       # time for breathing
        self.lean = 0.0         # torso lean deg
        self.hold = None        # 'phone' | 'photo'
        self.photo_flip = 0.0   # 0 front .. 1 back
        self.shake = 0.0        # laughing shake
        self.blood = True       # blood stains on clothes (Victor alive in ep2 -> False)
        self.__dict__.update(kw)


# ---------------------------------------------------------------- FACES
def _eyes(p, P, pose, spacing=27, rx=15, ry=11, y=0, lashes=False, heavy=False, bags=False):
    e = pose.expr
    if e in ("shock",):
        rx, ry = rx * 1.12, ry * 1.45
    if e in ("laugh",):
        ry *= 0.35
    if e == "angry":
        ry *= 0.8
    blink = pose.blink if e != "dead" else 1.0
    c = p.c
    for s in (-1, 1):
        ex = s * spacing
        if e == "dead":
            # X eyes
            for a in (1, -1):
                c.move_to(ex - 10, y - 10 * a)
                c.line_to(ex + 10, y + 10 * a)
            p.line(5)
            continue
        p.ellipse(ex, y, rx, ry)
        p.shape((1, 1, 1), lw=4.5)
        if not p.sil:
            c.save()
            p.ellipse(ex, y, rx, ry)
            c.clip()
            px = ex + pose.look * rx * 0.45
            py = y + pose.look_y * ry * 0.4
            pr = ry * 0.85 if e != "shock" else ry * 0.5
            pr = min(pr, rx * 0.8)
            c.arc(px, py, pr, 0, 2 * math.pi)
            c.set_source_rgb(*P["eye"])
            c.fill()
            c.arc(px, py, pr * 0.5, 0, 2 * math.pi)
            c.set_source_rgb(*BLACK)
            c.fill()
            c.arc(px - pr * 0.3, py - pr * 0.35, pr * 0.22, 0, 2 * math.pi)
            c.set_source_rgb(1, 1, 1)
            c.fill()
            # upper lid (heavy lids for tired Mark, + blink)
            lid = blink
            if heavy and e not in ("shock",):
                lid = max(lid, 0.28)
            if e in ("smirk", "calm"):
                lid = max(lid, 0.35)
            if lid > 0:
                c.rectangle(ex - rx - 2, y - ry - 2, 2 * rx + 4, (2 * ry + 4) * lid)
                c.set_source_rgb(*P["skin"])
                c.fill()
                c.move_to(ex - rx, y - ry + (2 * ry) * lid)
                c.line_to(ex + rx, y - ry + (2 * ry) * lid)
                c.set_source_rgb(*BLACK)
                c.set_line_width(4)
                c.stroke()
            c.restore()
            p.ellipse(ex, y, rx, ry)
            p.line(4.5)
            if lashes:
                c.move_to(ex + s * rx * 0.9, y - ry * 0.4)
                c.line_to(ex + s * (rx + 9), y - ry - 4)
                p.line(5)
                c.move_to(ex + s * rx * 0.5, y - ry * 0.95)
                c.line_to(ex + s * (rx * 0.5 + 5), y - ry - 7)
                p.line(4)
            if bags:
                c.move_to(ex - rx * 0.7, y + ry + 5)
                c.curve_to(ex - rx * 0.2, y + ry + 10, ex + rx * 0.3, y + ry + 10, ex + rx * 0.8, y + ry + 4)
                p.line(3, col=P["skin_sh"])


def _brows(p, P, pose, col, y=-22, spacing=27, w=17, thick=8):
    e = pose.expr
    c = p.c
    for s in (-1, 1):
        inner_dy, outer_dy = 0, 0
        if e == "angry":
            inner_dy, outer_dy = 7, -5
        elif e in ("worried",):
            inner_dy, outer_dy = -8, 4
        elif e == "shock":
            inner_dy, outer_dy = -14, -8
        elif e == "smirk":
            inner_dy, outer_dy = (2, -6) if s > 0 else (4, 2)
        elif e == "laugh":
            inner_dy, outer_dy = -6, -2
        elif e == "calm":
            inner_dy, outer_dy = 1, 0
        x_in = s * (spacing - w + 2)
        x_out = s * (spacing + w)
        c.move_to(x_in, y + inner_dy)
        c.curve_to(x_in + s * 8, y + inner_dy - 5, x_out - s * 8, y + outer_dy - 6, x_out, y + outer_dy)
        p.line(thick, col=col)


def _mouth(p, P, pose, y=50, w=36, lips=None):
    e = pose.expr
    m = pose.mouth
    c = p.c
    if p.sil:
        return
    if e == "dead":
        c.move_to(-14, y + 4)
        c.curve_to(-5, y - 2, 5, y - 2, 14, y + 6)
        p.line(5)
        return
    if e == "laugh":
        m = max(m, 0.55)
    if e == "shock":
        m = max(m, 0.45)
    if m < 0.08:
        if e == "smile":
            c.move_to(-w * 0.55, y - 6)
            c.curve_to(-12, y + 16, 12, y + 16, w * 0.55, y - 6)
        elif e == "smirk":
            c.move_to(-w * 0.45, y + 2)
            c.curve_to(-5, y + 6, w * 0.3, y + 2, w * 0.55, y - 8)
        elif e in ("worried", "angry"):
            c.move_to(-w * 0.45, y + 5)
            c.curve_to(-8, y - 3, 8, y - 3, w * 0.45, y + 5)
        else:
            c.move_to(-w * 0.45, y)
            c.curve_to(-8, y + 4, 8, y + 4, w * 0.45, y)
        if lips:
            path = c.copy_path()
            c.set_source_rgb(*lips)
            c.set_line_width(11)
            c.set_line_cap(cairo.LINE_CAP_ROUND)
            c.stroke()
            c.append_path(path)
            p.line(3)
        else:
            p.line(5)
        return
    h = 6 + 26 * m
    ww = w * (0.55 + 0.25 * m) if e != "laugh" else w * 0.75
    if e == "laugh":
        c.move_to(-ww, y - 6)
        c.curve_to(-ww, y + h * 1.3, ww, y + h * 1.3, ww, y - 6)
        c.close_path()
    else:
        p.ellipse(0, y + h * 0.3, ww * 0.75, h / 2 + 2)
    path = c.copy_path()
    c.set_source_rgb(0.30, 0.03, 0.06)
    c.fill()
    c.save()
    c.append_path(path)
    c.clip()
    c.rectangle(-ww, y - 20, 2 * ww, 10 + (h * 0.12 if e != "laugh" else 4) + 6)
    c.set_source_rgb(1, 1, 1)
    c.fill()
    p.ellipse(0, y + h * 0.9, ww * 0.5, h * 0.35)
    c.set_source_rgb(0.82, 0.30, 0.33)
    c.fill()
    c.restore()
    c.append_path(path)
    if lips:
        c.set_source_rgb(*lips)
        c.set_line_width(8)
        c.stroke_preserve()
    p.line(4.5)


def _nose(p, P, y=30):
    c = p.c
    c.move_to(3, -2)
    c.curve_to(8, 12, 14, y - 4, 6, y + 2)
    c.curve_to(2, y + 5, -4, y + 3, -6, y)
    p.line(4.5)


def _ears(p, P, x=63, y=8):
    for s in (-1, 1):
        p.ellipse(s * x, y, 14, 21)
        p.shape(P["skin"], lw=5)


def head_mark(p, P, pose):
    c = p.c
    _ears(p, P)
    face = [(-62, -45), (-61, 18), (-54, 54), (-32, 78), (0, 86), (32, 78), (54, 54), (61, 18), (62, -45), (48, -78), (0, -90), (-48, -78)]
    smooth(c, face)
    p.shape(P["skin"])
    if not p.sil:
        # cheek shadow (cel shade)
        smooth(c, [(30, -20), (60, -10), (58, 40), (44, 64), (26, 76), (46, 30)])
        p.fill(P["skin_sh"], 0.55)
        # stubble
        c.save()
        smooth(c, face)
        c.clip()
        smooth(c, [(-62, 30), (-40, 46), (-20, 40), (0, 42), (20, 40), (40, 46), (62, 30), (62, 100), (-62, 100)])
        p.fill((0.35, 0.28, 0.25), 0.28)
        c.restore()
        for (sx, sy) in [(-40, 62), (-28, 70), (-14, 76), (14, 76), (28, 70), (40, 62), (-46, 50), (46, 50), (-20, 64), (20, 64), (0, 72)]:
            c.arc(sx, sy, 1.8, 0, 6.3)
            p.fill((0.25, 0.18, 0.15), 0.8)
    _eyes(p, P, pose, heavy=True, bags=True)
    _brows(p, P, pose, P["hair"], thick=10)
    # scar through left brow (LOCK: viewer-left)
    if not p.sil:
        c.move_to(-40, -42)
        c.line_to(-22, -4)
        p.line(5, col=(0.96, 0.62, 0.60))
        for k in range(3):
            t = 0.25 + k * 0.25
            x, y = -40 + 18 * t, -42 + 38 * t
            c.move_to(x - 5, y + 2)
            c.line_to(x + 5, y - 2)
            p.line(2.5, col=(0.70, 0.35, 0.35))
    _nose(p, P)
    _mouth(p, P, pose, y=52)
    # hair: slicked back, grey streak on viewer-right temple (LOCK)
    hair = [(-66, -10), (-70, -50), (-58, -92), (-20, -112), (20, -114), (58, -98), (72, -56), (68, -10), (58, -48), (40, -66), (10, -60), (-4, -72), (-24, -62), (-50, -56), (-60, -30)]
    smooth(c, hair)
    p.shape(P["hair"])
    if not p.sil:
        smooth(c, [(30, -104), (52, -96), (66, -60), (64, -24), (55, -50), (42, -66), (30, -64)])
        p.fill(P["streak"])
        for k in range(4):
            c.move_to(-40 + k * 22, -66 + (k % 2) * 4)
            c.curve_to(-38 + k * 22, -90, -26 + k * 22, -104, -10 + k * 22, -108)
            p.line(3, col=(0.35, 0.27, 0.22))


def head_artem(p, P, pose):
    c = p.c
    _ears(p, P, x=58)
    face = [(-57, -45), (-57, 15), (-48, 52), (-26, 76), (0, 84), (26, 76), (48, 52), (57, 15), (57, -45), (44, -80), (0, -92), (-44, -80)]
    smooth(c, face)
    p.shape(P["skin"])
    if not p.sil:
        smooth(c, [(28, -20), (56, -10), (54, 40), (40, 62), (22, 74), (42, 30)])
        p.fill(P["skin_sh"], 0.55)
        # bruise on cheek + cut lip (LOCK)
        p.ellipse(-36, 32, 13, 9)
        p.fill((0.55, 0.40, 0.60), 0.45)
        c.move_to(10, 54)
        c.line_to(14, 64)
        p.line(3, col=(0.6, 0.05, 0.08))
    pose_e = pose.expr
    _eyes(p, P, pose, spacing=25, rx=15, ry=12, bags=True)
    _brows(p, P, pose, (0.55, 0.43, 0.25), spacing=25, thick=7)
    _nose(p, P)
    _mouth(p, P, pose, y=52, w=32)
    # buzz cut
    hair = [(-58, -30), (-60, -62), (-40, -96), (0, -106), (40, -96), (60, -62), (58, -30), (50, -54), (20, -66), (-20, -66), (-50, -54)]
    smooth(c, hair)
    p.shape(P["hair"], lw=5)
    if not p.sil:
        for k in range(18):
            x = -48 + (k * 37) % 96
            y = -60 - ((k * 23) % 38)
            c.arc(x, y, 1.6, 0, 6.3)
            p.fill((0.45, 0.36, 0.20))


def eva_back_hair(p, P, pose):
    c = p.c
    smooth(c, [(-66, -60), (-80, 20), (-86, 120), (-80, 210), (-40, 230), (0, 200), (40, 230), (80, 210), (86, 120), (80, 20), (66, -60), (0, -100)])
    p.shape(P["hair"])


def head_eva(p, P, pose):
    c = p.c
    face = [(-54, -45), (-55, 15), (-45, 52), (-22, 78), (0, 88), (22, 78), (45, 52), (55, 15), (54, -45), (42, -78), (0, -90), (-42, -78)]
    smooth(c, face)
    p.shape(P["skin"])
    if not p.sil:
        smooth(c, [(28, -10), (52, 0), (50, 40), (38, 62), (20, 76), (40, 30)])
        p.fill(P["skin_sh"], 0.45)
        # blush
        for s in (-1, 1):
            p.ellipse(s * 34, 30, 12, 6)
            p.fill((0.95, 0.55, 0.55), 0.35)
    _eyes(p, P, pose, spacing=25, rx=15, ry=11, lashes=True)
    _brows(p, P, pose, P["hair"], y=-24, spacing=25, w=15, thick=5)
    _nose(p, P, y=26)
    _mouth(p, P, pose, y=52, w=30, lips=P["lips"])
    if not p.sil:
        c.arc(24, 62, 2.6, 0, 6.3)  # mole (LOCK)
        p.fill(BLACK)
    # straight bangs + side strands
    bang = [(-62, 10), (-66, -50), (-50, -92), (0, -108), (50, -92), (66, -50), (62, 10), (56, -20), (52, -40), (30, -38), (10, -42), (-10, -38), (-30, -42), (-52, -40), (-56, -20)]
    smooth(c, bang)
    p.shape(P["hair"])
    if not p.sil:
        smooth(c, [(-30, -96), (0, -104), (24, -98), (6, -90), (-18, -88)])
        p.fill(P["hair_hl"], 0.9)


def head_victor(p, P, pose):
    c = p.c
    _ears(p, P, x=60)
    face = [(-58, -45), (-58, 15), (-50, 54), (-28, 78), (0, 86), (28, 78), (50, 54), (58, 15), (58, -45), (44, -80), (0, -92), (-44, -80)]
    smooth(c, face)
    p.shape(P["skin"])
    _eyes(p, P, pose, spacing=26, rx=13, ry=10)
    _brows(p, P, pose, P["hair"], spacing=26, thick=7)
    # round glasses (LOCK)
    if not p.sil:
        for s in (-1, 1):
            c.arc(s * 26, 0, 21, 0, 6.3)
            p.line(5)
        c.move_to(-5, -2)
        c.line_to(5, -2)
        p.line(5)
    _nose(p, P)
    _mouth(p, P, pose, y=52, w=32)
    # curly hair
    curls = []
    for k in range(11):
        a = math.pi + k * math.pi / 10
        curls.append((math.cos(a) * 64, -20 + math.sin(a) * 82))
    for (x, y) in curls:
        c.arc(x, y, 24, 0, 6.3)
        p.shape(P["hair"], lw=5)
    c.arc(0, -86, 30, 0, 6.3)
    p.shape(P["hair"], lw=5)


def head_cop(p, P, pose):
    c = p.c
    # hood
    smooth(c, [(-80, 10), (-82, -60), (-50, -110), (0, -120), (50, -110), (82, -60), (80, 10), (70, 70), (-70, 70)])
    p.shape(P["suit"])
    face = [(-52, -40), (-52, 15), (-44, 52), (-22, 74), (0, 80), (22, 74), (44, 52), (52, 15), (52, -40), (40, -66), (0, -74), (-40, -66)]
    smooth(c, face)
    p.shape(P["skin"])
    _eyes(p, P, pose, spacing=23, rx=12, ry=9)
    _brows(p, P, pose, P["hair"], spacing=23, w=14, thick=6)
    # mask covers mouth (lip-sync = mask bulge)
    smooth(c, [(-50, 18), (0, 10 - 4 * pose.mouth), (50, 18), (44, 62), (0, 80 + 3 * pose.mouth), (-44, 62)])
    p.shape(P["mask"], lw=5)
    if not p.sil:
        for yy in (34, 48):
            c.move_to(-36, yy)
            c.line_to(36, yy)
            p.line(2.5, col=(0.45, 0.6, 0.75))


def head_prof(p, P, pose):
    c = p.c
    _ears(p, P, x=60)
    face = [(-58, -45), (-58, 15), (-50, 52), (-30, 76), (0, 84), (30, 76), (50, 52), (58, 15), (58, -45), (45, -80), (0, -92), (-45, -80)]
    smooth(c, face)
    p.shape(P["skin"])
    if not p.sil:
        smooth(c, [(30, -20), (56, -10), (54, 40), (42, 62), (24, 74), (44, 30)])
        p.fill(P["skin_sh"], 0.45)
        # neat short beard (LOCK)
        c.save()
        smooth(c, face)
        c.clip()
        smooth(c, [(-62, 0), (-50, 36), (-30, 44), (-14, 38), (0, 42), (14, 38), (30, 44), (50, 36), (62, 0), (62, 110), (-62, 110)])
        p.fill(P["beard"], 0.62)
        c.restore()
    if p.sil:
        smooth(c, face)
        p.shape(P["skin"])
    _eyes(p, P, pose, spacing=26, rx=14, ry=11)
    _brows(p, P, pose, P["hair"], y=-26, spacing=26, w=17, thick=8)
    # rectangular glasses (LOCK)
    if not p.sil:
        for s in (-1, 1):
            rx0 = s * 26 - 22
            c.rectangle(rx0, -15, 44, 30)
            p.line(4.5, col=P["frame"])
        c.move_to(-4, -6)
        c.line_to(4, -6)
        p.line(4, col=P["frame"])
        for s in (-1, 1):
            c.move_to(s * 48, -8)
            c.line_to(s * 60, -12)
            p.line(4, col=P["frame"])
    _nose(p, P, y=28)
    # moustache line of the beard + mouth
    if not p.sil:
        smooth(c, [(-24, 44), (0, 38), (24, 44), (14, 48), (0, 45), (-14, 48)])
        p.fill(P["beard"])
    _mouth(p, P, pose, y=56, w=32)
    # styled hair with side part, grey temples (LOCK)
    hair = [(-62, -6), (-66, -54), (-52, -94), (-20, -116), (24, -130), (60, -112), (72, -64), (64, -6), (58, -44), (46, -66), (22, -78), (-6, -66), (-34, -60), (-54, -42)]
    smooth(c, hair)
    p.shape(P["hair"])
    if not p.sil:
        smooth(c, [(-14, -110), (22, -124), (52, -108), (24, -100), (0, -96)])
        p.fill(P["hair_hl"])
        c.move_to(-22, -66)
        c.curve_to(-30, -86, -24, -100, -10, -108)
        p.line(3, col=(0.12, 0.08, 0.06))


def head_max(p, P, pose):
    c = p.c
    _ears(p, P, x=60)
    face = [(-58, -45), (-59, 15), (-50, 52), (-28, 78), (0, 86), (28, 78), (50, 52), (59, 15), (58, -45), (44, -80), (0, -92), (-44, -80)]
    smooth(c, face)
    p.shape(P["skin"])
    if not p.sil:
        smooth(c, [(30, -20), (56, -10), (54, 40), (40, 62), (22, 74), (42, 30)])
        p.fill(P["skin_sh"], 0.5)
        for (fx, fy) in [(-38, 28), (-30, 34), (-44, 36), (38, 28), (30, 34), (44, 36)]:  # freckles (LOCK)
            c.arc(fx, fy, 2.6, 0, 6.3)
            p.fill((0.62, 0.38, 0.25))
    _eyes(p, P, pose, spacing=26, rx=16, ry=13)
    _brows(p, P, pose, P["hair"], spacing=26, thick=8)
    _nose(p, P, y=26)
    _mouth(p, P, pose, y=54, w=34)
    # spiky hair (LOCK)
    hair = [(-62, -20), (-74, -60), (-58, -78), (-70, -112), (-34, -100), (-30, -134), (0, -108), (16, -140), (30, -104),
            (66, -118), (58, -80), (76, -58), (62, -20), (50, -52), (10, -62), (-30, -56), (-52, -48)]
    c.move_to(*hair[0])
    for pt in hair[1:]:
        c.line_to(*pt)
    c.close_path()
    p.shape(P["hair"])
    if not p.sil:
        c.move_to(-20, -90)
        c.line_to(10, -110)
        p.line(5, col=(0.30, 0.35, 0.60))


HEADS = {"MARK": head_mark, "ARTEM": head_artem, "EVA": head_eva, "VICTOR": head_victor, "COP": head_cop,
         "PROF": head_prof, "MAX": head_max}


# ---------------------------------------------------------------- BODIES
BODY = {
    #        shoulder half-width, waist, upper-arm, forearm, arm width, leg width
    "MARK": dict(sw=112, ww=92, L1=170, L2=160, aw=50, lw=50, coat_len=-190, coat_flare=128),
    "ARTEM": dict(sw=100, ww=86, L1=160, L2=150, aw=44, lw=46, coat_len=None, coat_flare=0),
    "EVA": dict(sw=88, ww=66, L1=150, L2=145, aw=36, lw=38, coat_len=-230, coat_flare=112),
    "VICTOR": dict(sw=100, ww=86, L1=160, L2=150, aw=42, lw=46, coat_len=None, coat_flare=0),
    "COP": dict(sw=110, ww=100, L1=160, L2=150, aw=50, lw=54, coat_len=None, coat_flare=0),
    "PROF": dict(sw=106, ww=94, L1=165, L2=155, aw=48, lw=48, coat_len=-200, coat_flare=124),
    "MAX": dict(sw=98, ww=84, L1=158, L2=148, aw=44, lw=46, coat_len=None, coat_flare=0),
}


def _cols(who, P):
    if who == "MARK":
        return dict(sleeve=P["coat"], torso=P["coat"], torso_sh=P["coat_sh"], pants=P["pants"], shoes=P["shoes"], hand=P["skin"])
    if who == "ARTEM":
        return dict(sleeve=P["hood"], torso=P["hood"], torso_sh=P["hood_sh"], pants=P["pants"], shoes=P["shoes"], hand=P["skin"])
    if who == "EVA":
        return dict(sleeve=P["coat"], torso=P["coat"], torso_sh=P["coat_sh"], pants=P["pants"], shoes=P["shoes"], hand=P["skin"])
    if who == "VICTOR":
        return dict(sleeve=P["shirt"], torso=P["shirt"], torso_sh=P["shirt_sh"], pants=P["pants"], shoes=P["shoes"], hand=P["skin"])
    if who == "PROF":
        return dict(sleeve=P["coat"], torso=P["coat"], torso_sh=P["coat_sh"], pants=P["pants"], shoes=P["shoes"], hand=P["skin"])
    if who == "MAX":
        return dict(sleeve=P["hood"], torso=P["hood"], torso_sh=P["hood_sh"], pants=P["pants"], shoes=P["shoes"], hand=P["skin"])
    return dict(sleeve=P["suit"], torso=P["suit"], torso_sh=P["suit_sh"], pants=P["suit"], shoes=P["shoes"], hand=P["glove"])


def _arm_targets(pose, B, breath):
    sw = B["sw"] - 14
    a = pose.arms
    by = math.sin(breath * 2.0) * 4
    if a == "phone":
        return {-1: ((-sw - 30, -420 + by), -1), 1: ((70, -850), 1)}
    if a == "cuffed":
        return {-1: ((-22, -470), -1), 1: ((22, -470), 1)}
    if a == "photo":
        return {-1: ((-40, -560), -1), 1: ((40, -560), 1)}
    if a == "pocket":
        return {-1: ((-B["ww"] + 10, -440), -1), 1: ((B["ww"] - 10, -440), 1)}
    if a == "cross":
        return {-1: ((50, -560), -1), 1: ((-50, -580), 1)}
    if a == "table":  # hands resting forward on a table
        return {-1: ((-70, -470), -1), 1: ((70, -470), 1)}
    if a == "point":
        return {-1: ((-sw - 30, -420 + by), -1), 1: ((sw + 260, -700), 1)}
    # down
    return {-1: ((-sw - 34, -420 + by), -1), 1: ((sw + 34, -420 - by), 1)}


def draw_character(ctx, who, pose, sil_pass=True):
    """Draw full-body character at origin (feet). Two passes: bold silhouette
    contour, then the colored drawing."""
    passes = [True, False] if sil_pass else [False]
    for sil in passes:
        ctx.save()
        _draw(ctx, who, pose, Pen(ctx, sil))
        ctx.restore()


def _draw(ctx, who, pose, p):
    P = PAL[who]
    B = BODY[who]
    col = _cols(who, P)
    c = ctx
    breath = pose.breath
    sw, ww = B["sw"], B["ww"]
    sit = pose.legs == "sit"
    # vertical offset: sitting lowers the upper body
    body_dy = 200 if sit else 0
    bob = 0
    if pose.legs == "walk":
        bob = -abs(math.sin(pose.walk)) * 14
    # ---------------- legs (in feet space)
    hipL, hipR = (-ww * 0.5, -430 + body_dy + bob), (ww * 0.5, -430 + body_dy + bob)
    if sit:
        for s, hip in ((-1, hipL), (1, hipR)):
            knee = (s * (ww * 0.5 + 20), -250)
            foot = (s * (ww * 0.5 + 30), -18)
            p.limb([hip, knee], B["lw"] + 26, col["pants"])
            p.limb([knee, foot], B["lw"], col["pants"])
            _shoe(p, foot, s, col["shoes"])
    else:
        for s, hip in ((-1, hipL), (1, hipR)):
            lift = 0
            if pose.legs == "walk":
                lift = max(0, math.sin(pose.walk + (0 if s < 0 else math.pi))) * 46
            foot = (s * (ww * 0.5 + 10), -18 - lift)
            knee_x = s * (ww * 0.5 + 6) + (s * 10 if lift > 0 else 0)
            knee = (knee_x, (hip[1] + foot[1]) / 2 - lift * 0.3)
            p.limb([hip, knee, foot], B["lw"], col["pants"])
            _shoe(p, foot, s, col["shoes"])
    # ---------------- upper body (rotates with lean/shake)
    c.save()
    c.translate(0, body_dy + bob)
    if pose.shake:
        c.translate(math.sin(pose.shake * 40) * 4, abs(math.sin(pose.shake * 30)) * -6)
    c.translate(0, -430)
    c.rotate(math.radians(pose.lean))
    c.translate(0, 430)
    breathe = 1 + math.sin(breath * 2.0) * 0.012
    # back hair (Eva)
    head_y = -862
    if who == "EVA":
        c.save()
        c.translate(0, head_y)
        c.rotate(math.radians(pose.tilt))
        eva_back_hair(p, P, pose)
        c.restore()
    # torso
    c.save()
    c.translate(0, -430)
    c.scale(1, breathe)
    c.translate(0, 430)
    _torso(p, who, P, B, col, pose)
    c.restore()
    # arms
    targets = _arm_targets(pose, B, breath)
    hands = {}
    for s in (-1, 1):
        S = (s * (sw - 16), -712)
        T, bend = targets[s]
        bmul = 1 if pose.arms == "phone" and s == 1 else -1
        E, T = ik(S, T, B["L1"], B["L2"], bend * bmul)
        p.limb([S, E, T], B["aw"], col["sleeve"])
        if who == "MARK" and not p.sil:  # coat cuff
            dx, dy = T[0] - E[0], T[1] - E[1]
            L = math.hypot(dx, dy) or 1
            cx, cy = T[0] - dx / L * 26, T[1] - dy / L * 26
            c.move_to(cx - dy / L * 26, cy + dx / L * 26)
            c.line_to(cx + dy / L * 26, cy - dx / L * 26)
            p.line(5)
        hands[s] = T
    for s in (-1, 1):
        x, y = hands[s]
        c.arc(x, y, 21 if who != "EVA" else 17, 0, 6.3)
        p.shape(col["hand"], lw=5)
    if pose.arms == "cuffed":
        for s in (-1, 1):
            x, y = hands[s]
            p.ellipse(x, y - 22, 24, 9)
            if not p.sil:
                c.set_source_rgb(0.75, 0.78, 0.82)
                c.set_line_width(7)
                c.stroke_preserve()
                p.line(2.5)
        if not p.sil:
            c.move_to(hands[-1][0] + 20, hands[-1][1] - 22)
            c.line_to(hands[1][0] - 20, hands[1][1] - 22)
            p.line(5, col=(0.6, 0.63, 0.68))
    if False:
        x, y = hands[1]
        c.save()
        c.translate(x - 6, y - 10)
        c.rotate(-0.25)
        c.rectangle(-14, -42, 28, 66)
        p.shape((0.1, 0.1, 0.12), lw=5)
        if not p.sil:
            c.rectangle(-10, -36, 20, 52)
            p.fill((0.4, 0.8, 1.0), 0.9)
        c.restore()
        c.arc(x, y, 21, 0, 6.3)
        p.shape(col["hand"], lw=5)
    if pose.hold == "photo":
        x, y = (hands[-1][0] + hands[1][0]) / 2, hands[-1][1]
        flip = pose.photo_flip
        c.save()
        c.translate(x, y - 70)
        c.scale(max(0.04, abs(math.cos(flip * math.pi))), 1)
        c.rectangle(-95, -70, 190, 140)
        p.shape((0.97, 0.95, 0.88) if flip > 0.5 else (0.3, 0.3, 0.35), lw=5)
        c.restore()
        for s in (-1, 1):
            hx, hy = hands[s]
            c.arc(hx, hy - 60, 19, 0, 6.3)
            p.shape(col["hand"], lw=5)
    # neck + head
    c.save()
    c.translate(0, head_y)
    c.rotate(math.radians(pose.tilt))
    if who != "COP":
        c.rectangle(-24, 50, 48, 70)
        p.shape(P["skin"], lw=6)
        if not p.sil:
            c.rectangle(-21, 80, 42, 30)
            p.fill(P["skin_sh"], 0.6)
    # collar overlay drawn after neck
    c.restore()
    _collar(p, who, P, B, col)
    c.save()
    c.translate(0, head_y)
    c.rotate(math.radians(pose.tilt))
    HEADS[who](p, P, pose)
    c.restore()
    if pose.hold == "phone":  # phone + hand in front of the ear
        x, y = hands[1]
        c.save()
        c.translate(x - 6, y - 10)
        c.rotate(-0.25)
        c.rectangle(-14, -42, 28, 66)
        p.shape((0.1, 0.1, 0.12), lw=5)
        if not p.sil:
            c.rectangle(-10, -36, 20, 52)
            p.fill((0.4, 0.8, 1.0), 0.9)
        c.restore()
        c.arc(x + 8, y + 6, 21, 0, 6.3)
        p.shape(col["hand"], lw=5)
    c.restore()


def _shoe(p, foot, s, colr):
    c = p.c
    x, y = foot
    smooth(c, [(x - 30 + s * 6, y + 18), (x - 28 + s * 6, y - 14), (x + 8 * s, y - 20), (x + 34 * s + (0 if s > 0 else 0), y - 4), (x + 40 * s, y + 18)] if s > 0 else
           [(x + 30 + s * 6, y + 18), (x + 28 + s * 6, y - 14), (x + 8 * s, y - 20), (x + 34 * s, y - 4), (x + 40 * s, y + 18)])
    p.shape(colr, lw=6)


def _torso(p, who, P, B, col, pose=None):
    c = p.c
    sw, ww = B["sw"], B["ww"]
    if B["coat_len"] is not None:
        cl, cf = B["coat_len"], B["coat_flare"]
        pts = [(-34, -768), (-sw, -730), (-sw - 8, -640), (-ww - 6, -470), (-cf, cl + 10), (-cf + 6, cl), (0, cl + 8), (cf - 6, cl), (cf, cl + 10), (ww + 6, -470), (sw + 8, -640), (sw, -730), (34, -768)]
        smooth(c, pts)
        p.shape(col["torso"])
        if not p.sil:
            c.save()
            smooth(c, pts)
            c.clip()
            # shading on viewer-right side
            smooth(c, [(sw - 30, -720), (sw + 6, -640), (ww + 4, -470), (cf - 4, cl + 4), (cf - 60, cl + 6), (ww - 40, -470), (sw - 50, -640)])
            p.fill(col["torso_sh"], 0.7)
            # front opening line
            c.restore()
            c.move_to(8, -660)
            c.curve_to(10, -500, 14, -350, 18, cl + 8)
            p.line(5)
            if who == "MARK":
                # belt + buckle, buttons (double breasted)
                c.move_to(-ww - 4, -468)
                c.curve_to(-20, -460, 20, -460, ww + 4, -468)
                c.line_to(ww + 4, -436)
                c.curve_to(20, -428, -20, -428, -ww - 4, -436)
                c.close_path()
                p.shape(col["torso_sh"], lw=5)
                c.rectangle(-8, -470, 30, 38)
                p.line(5)
                for bx, by in ((-30, -600), (40, -600), (-30, -530), (40, -530)):
                    c.arc(bx, by, 7, 0, 6.3)
                    p.shape((0.35, 0.25, 0.15), lw=3)
            if who == "EVA":
                for by in (-610, -540, -470):
                    c.arc(-14, by, 6, 0, 6.3)
                    p.shape((0.85, 0.75, 0.4), lw=3)
                c.move_to(-ww - 2, -470)
                c.curve_to(-20, -462, 20, -462, ww + 2, -470)
                p.line(9, col=col["torso_sh"])
    else:
        top = -768
        bottom = -400
        pts = [(-34, top), (-sw, -730), (-sw - 6, -640), (-ww - 4, -480), (-ww - 6, bottom), (0, bottom + 10), (ww + 6, bottom), (ww + 4, -480), (sw + 6, -640), (sw, -730), (34, top)]
        smooth(c, pts)
        p.shape(col["torso"])
        if not p.sil:
            c.save()
            smooth(c, pts)
            c.clip()
            smooth(c, [(sw - 30, -720), (sw + 4, -640), (ww + 2, -480), (ww + 2, bottom - 4), (ww - 40, bottom), (ww - 40, -480), (sw - 50, -640)])
            p.fill(col["torso_sh"], 0.7)
            c.restore()
        if who == "ARTEM" and not p.sil:
            # kangaroo pocket, strings, BLOOD (LOCK)
            smooth(c, [(-60, -520), (60, -520), (74, -420), (-74, -420)])
            p.line(5)
            for s in (-1, 1):
                c.move_to(s * 16, -740)
                c.line_to(s * 20, -640)
                p.line(4, col=(0.9, 0.9, 0.9))
            if pose is None or pose.blood:
                for (bx, by, r) in [(-50, -640, 22), (-30, -610, 14), (-64, -600, 10), (30, -560, 12), (44, -540, 8), (-10, -470, 9)]:
                    c.arc(bx, by, r, 0, 6.3)
                    p.fill(P["blood"], 0.92)
                c.move_to(-50, -640)
                c.line_to(-46, -580)
                p.line(5, col=P["blood"])
        if who == "VICTOR" and not p.sil:
            for by in (-700, -640, -580, -520, -460):
                c.arc(0, by, 4, 0, 6.3)
                p.fill(BLACK)
            c.move_to(0, -760)
            c.line_to(0, bottom)
            p.line(3)
            # blood (LOCK)
            for (bx, by, r) in ([(-24, -600, 40), (-4, -570, 28), (-50, -560, 18), (10, -620, 16)] if (pose is None or pose.blood) else []):
                c.arc(bx, by, r, 0, 6.3)
                p.fill(P["blood"], 0.95)
        if who == "MAX" and not p.sil:
            smooth(c, [(-60, -520), (60, -520), (74, -420), (-74, -420)])
            p.line(5)
            for s in (-1, 1):
                c.move_to(s * 16, -740)
                c.line_to(s * 20, -640)
                p.line(4, col=(0.9, 0.9, 0.9))
            # atom logo on the hoodie (LOCK)
            for a in (0, 60, 120):
                c.save()
                c.translate(0, -600)
                c.rotate(math.radians(a))
                p.ellipse(0, 0, 38, 13)
                p.line(3.5, col=(0.20, 0.35, 0.75))
                c.restore()
            c.arc(0, -600, 6, 0, 6.3)
            p.fill((0.20, 0.35, 0.75))
        if who == "COP" and not p.sil:
            c.move_to(0, -760)
            c.line_to(0, bottom)
            p.line(4)


def _collar(p, who, P, B, col):
    c = p.c
    if who == "MARK":
        # shirt V + tie
        smooth(c, [(-30, -770), (30, -770), (16, -650), (0, -630), (-16, -650)])
        p.shape(P["shirt"], lw=5)
        smooth(c, [(-10, -760), (10, -760), (16, -690), (4, -610), (-8, -620), (-12, -690)])
        p.shape(P["tie"], lw=5)
        # popped coat collar + lapels
        for s in (-1, 1):
            smooth(c, [(s * 26, -790), (s * 70, -800), (s * 92, -740), (s * 34, -620), (s * 24, -700)])
            p.shape(col["torso"])
            if not p.sil:
                c.move_to(s * 58, -760)
                c.line_to(s * 40, -680)
                p.line(3.5)
    elif who == "ARTEM":
        smooth(c, [(-64, -790), (-30, -745), (0, -736), (30, -745), (64, -790), (80, -760), (40, -720), (0, -710), (-40, -720), (-80, -760)])
        p.shape(P["hood_sh"])
    elif who == "EVA":
        smooth(c, [(-28, -790), (28, -790), (32, -740), (-32, -740)])
        p.shape(P["top"], lw=5)
        for s in (-1, 1):
            smooth(c, [(s * 30, -760), (s * 72, -740), (s * 30, -640), (s * 16, -680)])
            p.shape(col["torso"])
    elif who == "VICTOR":
        for s in (-1, 1):
            smooth(c, [(s * 4, -760), (s * 40, -775), (s * 36, -735), (s * 8, -730)])
            p.shape(P["shirt"], lw=5)
    elif who == "PROF":
        # navy turtleneck under an open lab coat (LOCK)
        smooth(c, [(-34, -796), (34, -796), (40, -740), (20, -620), (-20, -620), (-40, -740)])
        p.shape(P["shirt"], lw=5)
        if not p.sil:
            for yy in (-780, -768):
                c.move_to(-30, yy)
                c.line_to(30, yy)
                p.line(2.5, col=(0.22, 0.30, 0.48))
        for s in (-1, 1):
            smooth(c, [(s * 30, -780), (s * 64, -784), (s * 72, -730), (s * 34, -610), (s * 24, -700)])
            p.shape(col["torso"])
        c.rectangle(-78, -690, 10, 50)
        p.shape((0.2, 0.35, 0.8), lw=3)
        # badge
        c.rectangle(44, -660, 46, 30)
        p.shape((0.35, 0.75, 0.95), lw=3)
    elif who == "MAX":
        smooth(c, [(-64, -790), (-30, -745), (0, -736), (30, -745), (64, -790), (80, -760), (40, -720), (0, -710), (-40, -720), (-80, -760)])
        p.shape(P["hood_sh"])
    elif who == "COP":
        pass


# -------------------------------------------------------- PORTRAIT ONLY
def draw_head_only(ctx, who, pose):
    for sil in (True, False):
        ctx.save()
        p = Pen(ctx, sil)
        P = PAL[who]
        if who == "EVA":
            eva_back_hair(p, P, pose)
        if who != "COP":
            ctx.rectangle(-24, 50, 48, 70)
            p.shape(P["skin"], lw=6)
        HEADS[who](p, P, pose)
        ctx.restore()
