#!/usr/bin/env python3
"""Story format: 1080x1920. Top half = black with words typing in sync with the
voice (page by page), bottom half = ball-in-rings game. Audio = story voice
(+ quiet game sounds).

words: list of (text, start_sec, end_sec) relative to the clip start.
"""
import math, subprocess, os, tempfile
import cairo
import ball_game

W, H, HALF = 1080, 1920, 960
FONT = "Inter Display"
MARGIN_X, TOP_Y, BOTTOM_Y = 70, 150, 910
FONT_SIZE, LINE_H = 58, 78

def layout_pages(words, ctx):
    ctx.select_font_face(FONT, cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD)
    ctx.set_font_size(FONT_SIZE)
    space = ctx.text_extents(" ").x_advance
    max_w = W - 2 * MARGIN_X
    max_lines = int((BOTTOM_Y - TOP_Y) // LINE_H)
    pages, page, line, x = [], [], 0, 0.0
    for i, (txt, s, e) in enumerate(words):
        w = ctx.text_extents(txt).x_advance
        if x > 0 and x + w > max_w:
            line += 1; x = 0.0
        # start a new page when full, or at a sentence end when the page is mostly full
        prev_end = i > 0 and words[i - 1][0][-1:] in '.!?…'
        if line >= max_lines or (prev_end and line >= max_lines - 2 and x == 0) or (prev_end and line >= max_lines - 1):
            if page:
                pages.append(page); page = []
            line, x = 0, 0.0
        page.append(dict(t=txt, s=s, e=e, x=x, line=line, w=w))
        x += w + space
    if page: pages.append(page)
    for p in pages:  # center page block vertically
        n = p[-1]['line'] + 1
        y0 = TOP_Y + ((BOTTOM_Y - TOP_Y) - n * LINE_H) / 2 + FONT_SIZE
        for wd in p: wd['y'] = y0 + wd['line'] * LINE_H
    return pages

def draw_text(ctx, pages, t, label):
    ctx.new_path()
    ctx.set_source_rgb(0, 0, 0); ctx.rectangle(0, 0, W, HALF); ctx.fill()
    if label:
        ctx.select_font_face(FONT, cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD)
        ctx.set_font_size(30)
        ext = ctx.text_extents(label)
        ctx.move_to(W / 2 - ext.width / 2 - ext.x_bearing, 80)
        ctx.set_source_rgba(1, 1, 1, 0.45); ctx.show_text(label); ctx.new_path()
    page = None
    for p in pages:
        if p[0]['s'] <= t + 0.05: page = p
        else: break
    if page is None: return
    ctx.select_font_face(FONT, cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD)
    ctx.set_font_size(FONT_SIZE)
    for wd in page:
        if wd['s'] > t + 0.05: break
        age = t - wd['s']
        a = min(1.0, max(0.0, (age + 0.05) / 0.12))
        speaking = wd['s'] <= t < max(wd['e'], wd['s'] + 0.15)
        ctx.move_to(MARGIN_X + wd['x'], wd['y'] + (1 - a) * 10)
        if speaking:
            ctx.set_source_rgba(1.0, 0.85, 0.2, a)
        else:
            ctx.set_source_rgba(1, 1, 1, a)
        ctx.show_text(wd['t']); ctx.new_path()

def render(words, audio_path, start, dur, out, label="", fps=60, seed=None, rings=12, game_volume=0.0):
    tmp = tempfile.mkdtemp()
    surf = cairo.ImageSurface(cairo.FORMAT_RGB24, W, H)
    ctx = cairo.Context(surf)
    pages = layout_pages(words, ctx)
    game = ball_game.Game(W, HALF, fps, seed if seed is not None else hash(out) & 0xffff, rings)
    gsurf = cairo.ImageSurface(cairo.FORMAT_RGB24, W, HALF)
    gctx = cairo.Context(gsurf)
    vid = os.path.join(tmp, 'v.mp4')
    ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgra',
                           '-s', f'{W}x{H}', '-r', str(fps), '-i', '-', '-c:v', 'libx264', '-preset', 'medium',
                           '-crf', '18', '-pix_fmt', 'yuv420p', vid], stdin=subprocess.PIPE)
    for f in range(int(dur * fps)):
        t = f / fps
        for _ in range(8): game.step(1 / fps / 8)
        game.update_fx(1 / fps)
        game.draw(gctx); gsurf.flush()
        draw_text(ctx, pages, t, label)
        ctx.set_source_surface(gsurf, 0, HALF); ctx.paint()
        surf.flush()
        ff.stdin.write(bytes(surf.get_data()))
    ff.stdin.close(); ff.wait()
    gw = os.path.join(tmp, 'g.wav')
    ball_game.synth_audio(game.events, dur, gw)
    mix = (f'[1:a]loudnorm=I=-14:TP=-1.5[va];[2:a]volume={game_volume}[ga];[va][ga]amix=inputs=2:duration=first:normalize=0[a]'
           if game_volume > 0 else '[1:a]loudnorm=I=-14:TP=-1.5[a]')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', vid, '-ss', str(start), '-t', str(dur), '-i', audio_path,
                    '-i', gw, '-filter_complex', mix,
                    '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k',
                    '-movflags', '+faststart', '-t', str(dur), out], check=True)
