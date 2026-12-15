#!/usr/bin/env python3
"""Final pass: voice-only audio + sponsor banner inserts (main video paused).

  python3 finalize.py AUDIO TRANSCRIPT PLAN RENDERDIR FINALDIR BANNER [parts...]

Banner rules: clip <= 1:10 -> one banner in the middle. Longer -> in the middle
of every full minute (0:30, 1:30, ...) and in the middle of the last partial
minute if it is longer than 10 s. Times are on the main video's own clock and
are nudged (<=1.2 s) to the nearest gap between words. During a banner the
main video is frozen and silent; the banner plays whole, with sound, green
screen keyed out, full width, centered.
"""
import json, os, subprocess, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build_parts import words_for

FPS = 60
BANNER_W = 1160  # card ~1136x507 = ~28% of the 1080x1920 frame (min 25%)

def banner_times(D):
    if D <= 70: return [D / 2]
    m = int(D // 60); ts = [60 * k + 30 for k in range(m)]
    r = D - 60 * m
    if r > 10: ts.append(60 * m + r / 2)
    return ts

def snap(t, words):
    gaps = [(words[i][2] + words[i + 1][1]) / 2 for i in range(len(words) - 1)]
    best = min(gaps, key=lambda g: abs(g - t), default=t)
    return best if abs(best - t) <= 1.2 else t

def probe_dur(f):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]))

def finalize(idx, part, audio, words_all, renderdir, finaldir, banner):
    src = os.path.join(renderdir, f'part_{idx:02d}.mp4')
    out = os.path.join(finaldir, f'part_{idx:02d}.mp4')
    words, D = words_for(words_all, part['pieces'])
    D = min(D, probe_dur(src))
    ts = [round(snap(t, words) * FPS) / FPS for t in banner_times(D)]
    bdur = probe_dur(banner)
    ins = ['-i', src]
    for a, b in part['pieces']: ins += ['-ss', str(a), '-t', str(b - a), '-i', audio]
    nb_audio = len(part['pieces'])
    for _ in ts: ins += ['-i', banner]
    f = []
    n = len(ts)
    f.append(f'[0:v]split={2 * n + 1}' + ''.join(f'[v{i}]' for i in range(2 * n + 1)))
    f.append(''.join(f'[{k+1}:a]' for k in range(nb_audio)) + f'concat=n={nb_audio}:v=0:a=1,loudnorm=I=-14:TP=-1.5,aresample=48000,asplit={n + 1}' + ''.join(f'[a{i}]' for i in range(n + 1)))
    bounds = [0] + ts + [D]
    segs = []
    for i in range(n + 1):
        a, b = bounds[i], bounds[i + 1]
        f.append(f'[v{i}]trim=start={a}:end={b},setpts=PTS-STARTPTS[mv{i}]')
        f.append(f'[a{i}]atrim=start={a}:end={b},asetpts=PTS-STARTPTS[ma{i}]')
        segs.append(f'[mv{i}][ma{i}]')
        if i < n:
            bi = 1 + nb_audio + i
            t = ts[i]
            f.append(f'[v{n + 1 + i}]trim=start={max(0, t - 1 / FPS)}:end={t},setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration={bdur}[fz{i}]')
            f.append(f'[{bi}:v]fps={FPS},chromakey=0x00FF00:0.22:0.08,scale={BANNER_W}:-2:flags=lanczos[bk{i}]')
            f.append(f'[fz{i}][bk{i}]overlay=(W-w)/2:(H-h)/2:shortest=1,trim=duration={bdur},setpts=PTS-STARTPTS[bv{i}]')
            f.append(f'[{bi}:a]aresample=48000,loudnorm=I=-14:TP=-1.5,atrim=duration={bdur},apad=whole_dur={bdur},asetpts=PTS-STARTPTS[ba{i}]')
            segs.append(f'[bv{i}][ba{i}]')
    f.append(''.join(segs) + f'concat=n={len(segs)}:v=1:a=1[v][a]')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *ins, '-filter_complex', ';'.join(f),
                    '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18',
                    '-pix_fmt', 'yuv420p', '-r', str(FPS), '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out], check=True)
    return out, D, ts

if __name__ == '__main__':
    audio, transcript, plan, renderdir, finaldir, banner = sys.argv[1:7]
    only = [int(x) for x in sys.argv[7:]]
    os.makedirs(finaldir, exist_ok=True)
    words_all = json.load(open(transcript))['words']
    for i, part in enumerate(json.load(open(plan)), 1):
        if only and i not in only: continue
        out, D, ts = finalize(i, part, audio, words_all, renderdir, finaldir, banner)
        print(out, f'{D:.1f}s', 'banners at', ' '.join(f'{int(t//60)}:{t%60:04.1f}' for t in ts), flush=True)
