#!/usr/bin/env python3
"""Ball-escaping-rings animation (bottom half of the TikTok split screen).

A ball bounces under gravity inside concentric rotating rings. Each ring has a
gap; when the ball flies through the gap of the innermost ring, that ring
shatters and the score goes up. When every ring is gone, a new set spawns.

Outputs a silent H.264 video plus a WAV of bounce/pop sounds.
"""
import argparse, colorsys, math, random, subprocess, wave
import numpy as np
import cairo

def hsv(h, s=0.85, v=1.0):
    return colorsys.hsv_to_rgb(h % 1.0, s, v)

class Game:
    def __init__(s, W, H, fps, seed, rings):
        s.W, s.H, s.fps = W, H, fps
        s.rng = random.Random(seed)
        s.cx, s.cy = W / 2, H / 2 + 20
        s.n_rings = rings
        s.score = 0
        s.wave = 0
        s.particles = []
        s.trail = []
        s.events = []  # (time, kind, pitch)
        s.flash = 0.0
        s.t = 0.0
        s.shake = 0.0
        s.squash = 0.0          # squash amount after a bounce
        s.squash_dir = (1.0, 0.0)
        s.waves = []            # expanding shockwaves [x, y, r, life, col, width]
        s.shards = []           # flying ring fragments [pos, vel, ang, spin, a0, len, life, col, r]
        s.texts = []            # floating texts [x, y, txt, life, col]
        s.stars = [[s.rng.uniform(0, W), s.rng.uniform(0, H), s.rng.uniform(0.5, 2.2), s.rng.uniform(0, 6.28)]
                   for _ in range(70)]
        s.spawn()

    def spawn(s):
        s.wave += 1
        R0, step = 70, (min(s.W, s.H) * 0.46 - 70) / max(1, s.n_rings - 1)
        s.rings = []
        base_h = s.rng.random()
        for i in range(s.n_rings):
            s.rings.append(dict(
                r=R0 + i * step,
                ang=s.rng.uniform(0, 2 * math.pi),
                spin=s.rng.choice([-1, 1]) * s.rng.uniform(0.6, 1.6),
                gap=math.radians(s.rng.uniform(38, 52)),
                hue=base_h + i / s.n_rings * 0.85,
                pop=0.0, hit=0.0, born=s.t + i * 0.05,
            ))
        s.ball_r = 17
        s.p = np.array([s.cx + s.rng.uniform(-10, 10), s.cy - 20.0])
        s.v = np.array([s.rng.uniform(-260, 260), s.rng.uniform(-150, 0)])
        s.ball_h = s.rng.random()

    def step(s, dt):
        s.t += dt
        g = 1500.0
        for r in s.rings:
            r['ang'] += r['spin'] * dt
        if not s.rings:
            s.respawn_timer -= dt
            if s.respawn_timer <= 0:
                s.spawn()
            return
        s.v[1] += g * dt
        s.p += s.v * dt
        ring = s.rings[0]
        d = s.p - (s.cx, s.cy)
        dist = math.hypot(*d)
        if dist + s.ball_r >= ring['r'] - 3:
            a = math.atan2(d[1], d[0])
            rel = (a - ring['ang']) % (2 * math.pi)
            if rel < ring['gap'] or dist > ring['r'] + 6:
                s.break_ring(ring)
            else:
                n = d / dist
                vn = np.dot(s.v, n)
                if vn > 0:
                    s.v -= 2 * vn * n
                    # keep it lively + a bit random
                    tang = np.array([-n[1], n[0]])
                    s.v += tang * s.rng.uniform(-120, 120)
                    sp = np.linalg.norm(s.v)
                    target = max(sp * 1.02, 650 + 25 * s.score % 400)
                    s.v *= min(target, 1500) / sp
                    s.ball_h += 0.04
                    s.events.append((s.t, 'bounce', len(s.rings)))
                    s.bounce_fx(ring, n)
                s.p = (s.cx, s.cy) + n * (ring['r'] - 3 - s.ball_r - 0.5)
        s.trail.append((s.p.copy(), s.ball_h))
        s.trail = s.trail[-40:]

    def bounce_fx(s, ring, n):
        ring['hit'] = 1.0
        s.squash = 1.0; s.squash_dir = (float(n[0]), float(n[1]))
        cp = s.p + n * s.ball_r
        col = hsv(s.ball_h, 0.6, 1)
        s.waves.append([cp[0], cp[1], 4.0, 1.0, col, 4])
        for _ in range(14):
            a = math.atan2(-n[1], -n[0]) + s.rng.uniform(-1.2, 1.2)
            sp = s.rng.uniform(150, 520)
            s.particles.append([cp.copy(), np.array([math.cos(a), math.sin(a)]) * sp, 0.6, col])

    def break_ring(s, ring):
        s.rings.pop(0)
        s.score += 1
        s.flash = 1.0
        s.events.append((s.t, 'pop', s.score))
        col = hsv(ring['hue'])
        s.shake = 1.0
        s.waves.append([s.cx, s.cy, ring['r'], 1.0, col, 10])
        s.texts.append([s.p[0], s.p[1] - 30, '+1', 1.0, col])
        if s.score % 5 == 0:
            s.texts.append([s.cx, s.cy, f'{s.score}!', 1.4, (1, 0.85, 0.2)])
        # shards: the ring breaks into arc pieces that fly outwards and spin
        seg = 12
        for k in range(seg):
            a0 = ring['ang'] + ring['gap'] + k * (2 * math.pi - ring['gap']) / seg
            ln = (2 * math.pi - ring['gap']) / seg * 0.8
            mid = a0 + ln / 2
            vel = np.array([math.cos(mid), math.sin(mid)]) * s.rng.uniform(150, 380) + np.array([0, -s.rng.uniform(50, 250)])
            s.shards.append([np.array([s.cx, s.cy], float), vel, 0.0, s.rng.uniform(-4, 4), a0, ln, 1.0, col, ring['r']])
        for k in range(110):
            a = s.rng.uniform(0, 2 * math.pi)
            if (a - ring['ang']) % (2 * math.pi) < ring['gap']:
                continue
            pos = np.array([s.cx + math.cos(a) * ring['r'], s.cy + math.sin(a) * ring['r']])
            vel = np.array([math.cos(a), math.sin(a)]) * s.rng.uniform(80, 420) + np.array([s.rng.uniform(-60, 60), -s.rng.uniform(0, 200)])
            s.particles.append([pos, vel, 1.0, col])
        if not s.rings:
            s.respawn_timer = 1.2

    def update_fx(s, dt):
        s.flash = max(0.0, s.flash - dt * 3)
        for p in s.particles:
            p[1][1] += 900 * dt
            p[0] += p[1] * dt
            p[2] -= dt * 1.2
        s.particles = [p for p in s.particles if p[2] > 0]
        s.shake = max(0.0, s.shake - dt * 4)
        s.squash = max(0.0, s.squash - dt * 7)
        for r in s.rings: r['hit'] = max(0.0, r['hit'] - dt * 5)
        for w in s.waves:
            w[2] += dt * (380 if w[5] > 5 else 160); w[3] -= dt * (1.6 if w[5] > 5 else 3)
        s.waves = [w for w in s.waves if w[3] > 0]
        for sh in s.shards:
            sh[1][1] += 1100 * dt; sh[0] += sh[1] * dt; sh[2] += sh[3] * dt; sh[6] -= dt * 1.1
        s.shards = [x for x in s.shards if x[6] > 0]
        for t in s.texts:
            t[1] -= 70 * dt; t[3] -= dt * 1.2
        s.texts = [t for t in s.texts if t[3] > 0]
        s.particles = s.particles[-600:]

    def draw(s, ctx):
        W, H = s.W, s.H
        ctx.new_path()
        grad = cairo.RadialGradient(s.cx, s.cy, 0, s.cx, s.cy, max(W, H) * 0.7)
        grad.add_color_stop_rgb(0, 0.07, 0.07, 0.12)
        grad.add_color_stop_rgb(1, 0.01, 0.01, 0.03)
        ctx.set_source(grad); ctx.paint()
        # twinkling background stars
        for x, y, sz, ph in s.stars:
            al = 0.15 + 0.25 * (0.5 + 0.5 * math.sin(s.t * 2 + ph))
            ctx.set_source_rgba(0.7, 0.8, 1, al)
            ctx.arc(x, y, sz, 0, 2 * math.pi); ctx.fill()
        if s.flash > 0:
            ctx.set_source_rgba(1, 1, 1, 0.12 * s.flash); ctx.paint()
        ctx.save()
        if s.shake > 0:
            k = 14 * s.shake ** 2
            ctx.translate(s.rng.uniform(-k, k), s.rng.uniform(-k, k))
        ctx.set_line_cap(cairo.LINE_CAP_ROUND)
        for i, r in enumerate(s.rings):
            grow = min(1.0, max(0.0, (s.t - r['born']) / 0.35))
            grow = 1 - (1 - grow) ** 3
            if grow <= 0: continue
            rr = r['r'] * (0.6 + 0.4 * grow) + (4 * r['hit'] if i == 0 else 0)
            col = hsv(r['hue'], 0.85 - 0.6 * r['hit'], 1.0)
            pulse = 0.5 + 0.5 * math.sin(s.t * 3 + i * 0.6)
            lw = (7 if i == 0 else 5) + 3 * r['hit']
            a0 = r['ang'] + r['gap']
            a1 = r['ang'] + 2 * math.pi
            for gw, ga in ((lw + 26, 0.06), (lw + 12, 0.16 if i == 0 else 0.09)):
                ctx.set_source_rgba(*col, (ga + 0.05 * pulse + 0.25 * r['hit']) * grow)
                ctx.set_line_width(gw)
                ctx.arc(s.cx, s.cy, rr, a0, a1); ctx.stroke()
            ctx.set_source_rgba(*col, (1.0 if i == 0 else 0.75) * grow)
            ctx.set_line_width(lw)
            ctx.arc(s.cx, s.cy, rr, a0, a1); ctx.stroke()
            if i == 0:  # glowing gap edges
                for ea in (a0, a1):
                    ex, ey = s.cx + math.cos(ea) * rr, s.cy + math.sin(ea) * rr
                    ctx.set_source_rgba(1, 1, 1, 0.5 + 0.4 * pulse)
                    ctx.arc(ex, ey, 6, 0, 2 * math.pi); ctx.fill()
        for w in s.waves:
            ctx.set_source_rgba(*w[4], max(0, w[3]) * 0.8)
            ctx.set_line_width(w[5] * max(0.2, w[3]))
            ctx.arc(w[0], w[1], w[2], 0, 2 * math.pi); ctx.stroke()
        for sh in s.shards:
            pos, _, ang, _, a0, ln, life, col, rad = sh
            ctx.save(); ctx.translate(pos[0], pos[1]); ctx.rotate(ang)
            ctx.set_source_rgba(*col, max(0, life)); ctx.set_line_width(7)
            ctx.arc(0, 0, rad, a0, a0 + ln); ctx.stroke(); ctx.restore()
        for p in s.particles:
            al = max(0, min(1, p[2]))
            ctx.set_source_rgba(*p[3], al)
            ctx.arc(p[0][0], p[0][1], 1.5 + 2.5 * al, 0, 2 * math.pi); ctx.fill()
        if s.rings:
            # rainbow comet trail
            n = len(s.trail)
            for k in range(1, n):
                (p0, h0), (p1, h1) = s.trail[k - 1], s.trail[k]
                al = k / n
                ctx.set_source_rgba(*hsv(h1 + k * 0.012), 0.55 * al)
                ctx.set_line_width(2 * s.ball_r * (0.15 + 0.85 * al))
                ctx.move_to(*p0); ctx.line_to(*p1); ctx.stroke()
            # outer glow
            g = cairo.RadialGradient(s.p[0], s.p[1], s.ball_r * 0.5, s.p[0], s.p[1], s.ball_r * 3.2)
            c = hsv(s.ball_h)
            g.add_color_stop_rgba(0, *c, 0.55); g.add_color_stop_rgba(1, *c, 0)
            ctx.set_source(g); ctx.arc(s.p[0], s.p[1], s.ball_r * 3.2, 0, 2 * math.pi); ctx.fill()
            # squash & stretch along the bounce normal
            ctx.save(); ctx.translate(*s.p)
            ctx.rotate(math.atan2(s.squash_dir[1], s.squash_dir[0]))
            q = 0.35 * s.squash
            ctx.scale(1 - q, 1 + q * 0.8)
            bg = cairo.RadialGradient(-s.ball_r * 0.35, -s.ball_r * 0.35, 1, 0, 0, s.ball_r)
            bg.add_color_stop_rgb(0, 1, 1, 1)
            bg.add_color_stop_rgb(0.45, *hsv(s.ball_h, 0.35, 1))
            bg.add_color_stop_rgb(1, *hsv(s.ball_h, 0.8, 0.85))
            ctx.set_source(bg); ctx.arc(0, 0, s.ball_r, 0, 2 * math.pi); ctx.fill()
            ctx.restore()
        ctx.select_font_face("Inter Display", cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD)
        for x, y, txt, life, col in s.texts:
            big = txt != '+1'
            ctx.set_font_size((90 if big else 44) * (1 + 0.3 * max(0, life - 0.8)))
            ext = ctx.text_extents(txt)
            ctx.move_to(x - ext.width / 2 - ext.x_bearing, y)
            ctx.text_path(txt)
            ctx.set_source_rgba(0, 0, 0, min(1, life)); ctx.set_line_width(7); ctx.stroke_preserve()
            ctx.set_source_rgba(*col, min(1, life)); ctx.fill()
        ctx.restore()
        # HUD
        ctx.select_font_face("Inter Display", cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD)
        txt = f"СЧЁТ {s.score}"
        ctx.set_font_size(54 + 10 * s.flash)
        ext = ctx.text_extents(txt)
        ctx.move_to(W / 2 - ext.width / 2 - ext.x_bearing, 78)
        ctx.text_path(txt)
        ctx.set_source_rgb(0, 0, 0); ctx.set_line_width(8); ctx.stroke_preserve()
        ctx.set_source_rgb(1, 1, 1); ctx.fill()
        ctx.set_font_size(30)
        sub = f"ОСТАЛОСЬ КОЛЕЦ {len(s.rings)}" if s.rings else "НОВЫЙ РАУНД!"
        ext = ctx.text_extents(sub)
        ctx.move_to(W / 2 - ext.width / 2 - ext.x_bearing, H - 36)
        ctx.set_source_rgba(1, 1, 1, 0.7); ctx.show_text(sub); ctx.new_path()

def synth_audio(events, duration, path, sr=44100):
    out = np.zeros(int(duration * sr) + sr, dtype=np.float32)
    scale = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24]
    for t, kind, n in events:
        i = int(t * sr)
        if kind == 'bounce':
            f = 440 * 2 ** (scale[n % len(scale)] / 12)
            L = int(0.12 * sr); tt = np.arange(L) / sr
            s = 0.22 * np.sin(2 * np.pi * f * tt) * np.exp(-tt * 30)
        else:
            f = 660 * 2 ** (scale[(n * 2) % len(scale)] / 12)
            L = int(0.35 * sr); tt = np.arange(L) / sr
            s = 0.3 * (np.sin(2 * np.pi * f * tt) + 0.5 * np.sin(2 * np.pi * f * 1.5 * tt)) * np.exp(-tt * 9)
        out[i:i + L] += s[:len(out) - i]
    out = np.clip(out[:int(duration * sr)], -1, 1)
    with wave.open(path, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
        w.writeframes((out * 32767).astype(np.int16).tobytes())

def render(duration, out_video, out_wav, W=1080, H=960, fps=60, seed=None, rings=10):
    seed = seed if seed is not None else random.randrange(1 << 30)
    game = Game(W, H, fps, seed, rings)
    surf = cairo.ImageSurface(cairo.FORMAT_RGB24, W, H)
    ctx = cairo.Context(surf)
    ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgra',
                           '-s', f'{W}x{H}', '-r', str(fps), '-i', '-', '-c:v', 'libx264', '-preset', 'medium',
                           '-crf', '16', '-pix_fmt', 'yuv420p', out_video], stdin=subprocess.PIPE)
    sub = 8
    for _ in range(int(duration * fps)):
        for _ in range(sub):
            game.step(1 / fps / sub)
        game.update_fx(1 / fps)
        game.draw(ctx)
        surf.flush()
        ff.stdin.write(bytes(surf.get_data()))
    ff.stdin.close(); ff.wait()
    synth_audio(game.events, duration, out_wav)
    return seed

if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--duration', type=float, default=15)
    ap.add_argument('--out', default='game.mp4')
    ap.add_argument('--wav', default='game.wav')
    ap.add_argument('--seed', type=int)
    ap.add_argument('--rings', type=int, default=10)
    ap.add_argument('--fps', type=int, default=60)
    a = ap.parse_args()
    print('seed', render(a.duration, a.out, a.wav, fps=a.fps, seed=a.seed, rings=a.rings))
