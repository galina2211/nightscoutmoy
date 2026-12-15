#!/usr/bin/env python3
"""Render story parts from a long narration.

  python3 build_parts.py AUDIO.mp3 TRANSCRIPT.json PLAN.json OUTDIR [--jobs 2]

TRANSCRIPT.json: ElevenLabs speech-to-text output (words with start/end).
PLAN.json: [{"label": "ЧАСТЬ 1", "pieces": [[start, end], ...]}, ...]
Each part's pieces are joined in order (so ads inside a part can be skipped).
"""
import json, os, subprocess, sys, argparse
from concurrent.futures import ProcessPoolExecutor
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

def words_for(all_words, pieces):
    out, offset = [], 0.0
    for a, b in pieces:
        for w in all_words:
            if w['type'] != 'word' or w['start'] < a or w['start'] >= b:
                continue
            out.append((w['text'].strip(), w['start'] - a + offset, min(w['end'], b) - a + offset))
        offset += b - a
    return out, offset

def build_one(args):
    idx, part, audio, words_all, outdir = args
    import story_video
    pieces = part['pieces']
    words, dur = words_for(words_all, pieces)
    cut = os.path.join(outdir, f'.audio_{idx}.wav')
    inputs, filt = [], []
    for i, (a, b) in enumerate(pieces):
        inputs += ['-ss', str(a), '-t', str(b - a), '-i', audio]
        filt.append(f'[{i}:a]')
    fc = ''.join(filt) + f'concat=n={len(pieces)}:v=0:a=1[a]'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *inputs, '-filter_complex', fc, '-map', '[a]', cut], check=True)
    out = os.path.join(outdir, f'part_{idx:02d}.mp4')
    story_video.render(words, cut, 0, dur, out, label=part.get('label', ''), seed=1000 + idx)
    os.remove(cut)
    return out, dur

if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('audio'); ap.add_argument('transcript'); ap.add_argument('plan'); ap.add_argument('outdir')
    ap.add_argument('--jobs', type=int, default=2)
    ap.add_argument('--only', type=int, nargs='*')
    a = ap.parse_args()
    os.makedirs(a.outdir, exist_ok=True)
    words_all = json.load(open(a.transcript))['words']
    plan = json.load(open(a.plan))
    tasks = [(i + 1, p, a.audio, words_all, a.outdir) for i, p in enumerate(plan) if not a.only or (i + 1) in a.only]
    with ProcessPoolExecutor(a.jobs) as ex:
        for out, dur in ex.map(build_one, tasks):
            print(f'{out}  {dur/60:.1f} min', flush=True)
