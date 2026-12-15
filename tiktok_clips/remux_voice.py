#!/usr/bin/env python3
"""Replace the audio of rendered parts with the voice only (no ball sounds).
  python3 remux_voice.py AUDIO.mp3 PLAN.json OUTDIR [part numbers...]"""
import json, os, subprocess, sys
audio, plan, outdir = sys.argv[1:4]
only = [int(x) for x in sys.argv[4:]]
for i, part in enumerate(json.load(open(plan)), 1):
    f = os.path.join(outdir, f'part_{i:02d}.mp4')
    if (only and i not in only) or not os.path.exists(f): continue
    ins, labels = [], ''
    for k, (a, b) in enumerate(part['pieces']):
        ins += ['-ss', str(a), '-t', str(b - a), '-i', audio]; labels += f'[{k+1}:a]'
    n = len(part['pieces'])
    tmp = f + '.tmp.mp4'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f, *ins, '-filter_complex',
                    f'{labels}concat=n={n}:v=0:a=1,loudnorm=I=-14:TP=-1.5[a]', '-map', '0:v', '-map', '[a]',
                    '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', '-shortest', tmp], check=True)
    os.replace(tmp, f); print('voice only:', f)
