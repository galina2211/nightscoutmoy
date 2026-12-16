#!/usr/bin/env python3
"""Video format: original video (with its sound) on top, silent ball game below,
sponsor banners inserted per the rules (see finalize.py).

  python3 video_parts.py SOURCE.mp4|CHUNKS.json TRANSCRIPT.json PLAN.json OUTDIR BANNER|none [--fit crop|blur] [--only N ...]
"""
import argparse, json, os, subprocess, sys, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ball_game
from build_parts import words_for
from finalize import banner_times, snap, probe_dur, FPS, BANNER_W

def top_filter(fit):
    if fit == 'crop':
        return "scale=1080:960:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:960,setsar=1"
    return ("split[a][b];[a]scale=1080:960:force_original_aspect_ratio=increase,crop=1080:960,boxblur=20:2[bg];"
            "[b]scale=1080:960:force_original_aspect_ratio=decrease:flags=lanczos[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2,setsar=1")

def split_sources(pieces, source):
    """source is a video path, or a JSON list of [path, offset, from, to] chunks
    (chunk time = source time - offset) that together cover the timeline."""
    if not source.endswith('.json'):
        return [(source, 0.0, a, b) for a, b in pieces]
    chunks = json.load(open(source)); out = []
    for a, b in pieces:
        for path, off, c0, c1 in chunks:
            lo, hi = max(a, c0), min(b, c1)
            if hi - lo > 1e-3: out.append((path, off, lo, hi))
    return out

def build(idx, part, source, words_all, outdir, banner, fit):
    words, D = words_for(words_all, part['pieces'])
    tmp = tempfile.mkdtemp(dir=outdir)
    game = os.path.join(tmp, 'game.mp4')
    ball_game.render(D, game, os.path.join(tmp, 'g.wav'), fps=FPS, seed=2000 + idx, rings=12)
    if banner == 'none':
        ts, bdur = [], 0
    else:
        ts = [round(snap(t, words) * FPS) / FPS for t in banner_times(D)]
        bdur = probe_dur(banner)
    pieces = part['pieces']
    ins = []
    pieces = split_sources(pieces, source)
    for path, off, a, b in pieces: ins += ['-ss', f'{a - off:.3f}', '-t', f'{b - a:.3f}', '-i', path]
    gi = len(pieces); ins += ['-i', game]
    for _ in ts: ins += ['-i', banner]
    n = len(ts); f = []
    f.append(''.join(f'[{k}:v][{k}:a]' for k in range(len(pieces))) + f'concat=n={len(pieces)}:v=1:a=1[sv][sa]')
    f.append(f'[sv]fps={FPS},{top_filter(fit)}[top]')
    f.append(f'[{gi}:v]trim=duration={D},setpts=PTS-STARTPTS[gm]')
    f.append(f'[top][gm]vstack=inputs=2,trim=duration={D},setpts=PTS-STARTPTS,split={2 * n + 1}' + ''.join(f'[v{i}]' for i in range(2 * n + 1)))
    f.append(f'[sa]loudnorm=I=-14:TP=-1.5,aresample=48000,atrim=duration={D},asplit={n + 1}' + ''.join(f'[a{i}]' for i in range(n + 1)))
    bounds = [0] + ts + [D]; segs = []
    for i in range(n + 1):
        a, b = bounds[i], bounds[i + 1]
        f.append(f'[v{i}]trim=start={a}:end={b},setpts=PTS-STARTPTS[mv{i}]')
        f.append(f'[a{i}]atrim=start={a}:end={b},asetpts=PTS-STARTPTS[ma{i}]')
        segs.append(f'[mv{i}][ma{i}]')
        if i < n:
            bi = gi + 1 + i; t = ts[i]
            f.append(f'[v{n + 1 + i}]trim=start={max(0, t - 1 / FPS)}:end={t},setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration={bdur}[fz{i}]')
            f.append(f'[{bi}:v]fps={FPS},chromakey=0x00FF00:0.22:0.08,scale={BANNER_W}:-2:flags=lanczos[bk{i}]')
            f.append(f'[fz{i}][bk{i}]overlay=(W-w)/2:(H-h)/2:shortest=1,trim=duration={bdur},setpts=PTS-STARTPTS[bv{i}]')
            f.append(f'[{bi}:a]aresample=48000,loudnorm=I=-14:TP=-1.5,atrim=duration={bdur},apad=whole_dur={bdur},asetpts=PTS-STARTPTS[ba{i}]')
            segs.append(f'[bv{i}][ba{i}]')
    f.append(''.join(segs) + f'concat=n={len(segs)}:v=1:a=1[v][a]')
    out = os.path.join(outdir, f'part_{idx:02d}.mp4')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *ins, '-filter_complex', ';'.join(f), '-map', '[v]', '-map', '[a]',
                    '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', str(FPS),
                    '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out], check=True)
    subprocess.run(['rm', '-rf', tmp])
    return out, D, ts

if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    for x in ('source', 'transcript', 'plan', 'outdir', 'banner'): ap.add_argument(x)
    ap.add_argument('--fit', default='crop', choices=['crop', 'blur'])
    ap.add_argument('--only', type=int, nargs='*')
    a = ap.parse_args()
    os.makedirs(a.outdir, exist_ok=True)
    words_all = json.load(open(a.transcript))['words']
    for i, part in enumerate(json.load(open(a.plan)), 1):
        if a.only and i not in a.only: continue
        out, D, ts = build(i, part, a.source, words_all, a.outdir, a.banner, a.fit)
        print(out, f'{D:.1f}s', 'banners at', ' '.join(f'{int(t//60)}:{t%60:04.1f}' for t in ts), flush=True)
