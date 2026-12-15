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
                pop=0.0,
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
                s.p = (s.cx, s.cy) + n * (ring['r'] - 3 - s.ball_r - 0.5)
        s.trail.append((s.p.copy(), s.ball_h))
        s.trail = s.trail[-14:]

    def break_ring(s, ring):
        s.rings.pop(0)
        s.score += 1
        s.flash = 1.0
        s.events.append((s.t, 'pop', s.score))
        col = hsv(ring['hue'])
        for k in range(70):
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

    def draw(s, ctx):
        W, H = s.W, s.H
        ctx.new_path()
        grad = cairo.RadialGradient(s.cx, s.cy, 0, s.cx, s.cy, max(W, H) * 0.7)
        grad.add_color_stop_rgb(0, 0.07, 0.07, 0.12)
        grad.add_color_stop_rgb(1, 0.01, 0.01, 0.03)
        ctx.set_source(grad); ctx.paint()
        if s.flash > 0:
            ctx.set_source_rgba(1, 1, 1, 0.12 * s.flash); ctx.paint()
        for i, r in enumerate(s.rings):
            col = hsv(r['hue'])
            lw = 7 if i == 0 else 5
            a0 = r['ang'] + r['gap']
            a1 = r['ang'] + 2 * math.pi
            # glow
            ctx.set_line_cap(cairo.LINE_CAP_ROUND)
            ctx.set_source_rgba(*col, 0.18 if i == 0 else 0.10)
            ctx.set_line_width(lw + 12)
            ctx.arc(s.cx, s.cy, r['r'], a0, a1); ctx.stroke()
            ctx.set_source_rgba(*col, 1.0 if i == 0 else 0.75)
            ctx.set_line_width(lw)
            ctx.arc(s.cx, s.cy, r['r'], a0, a1); ctx.stroke()
        for p in s.particles:
            ctx.set_source_rgba(*p[3], max(0, p[2]))
            ctx.arc(p[0][0], p[0][1], 3.5, 0, 2 * math.pi); ctx.fill()
        if s.rings:
            for k, (pos, h) in enumerate(s.trail):
                al = (k + 1) / len(s.trail)
                ctx.set_source_rgba(*hsv(h), 0.35 * al)
                ctx.arc(pos[0], pos[1], s.ball_r * (0.4 + 0.6 * al), 0, 2 * math.pi); ctx.fill()
            ctx.set_source_rgba(*hsv(s.ball_h), 0.25)
            ctx.arc(s.p[0], s.p[1], s.ball_r * 2, 0, 2 * math.pi); ctx.fill()
            ctx.set_source_rgb(*hsv(s.ball_h, 0.35, 1))
            ctx.arc(s.p[0], s.p[1], s.ball_r, 0, 2 * math.pi); ctx.fill()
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
