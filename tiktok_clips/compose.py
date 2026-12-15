#!/usr/bin/env python3
"""Build a 1080x1920 TikTok split screen: clip on top, ball game on the bottom.

  python3 compose.py SOURCE.mp4 --start 1:23 --end 2:10 -o out.mp4
  python3 compose.py SOURCE.mp4 --start 83 --end 130 --fit blur   # keep full frame, blurred fill

Clip audio is the main track; game sounds are mixed in quietly (--game-volume).
"""
import argparse, os, subprocess, sys, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ball_game

def ts(x):
    parts = [float(p) for p in str(x).split(':')]
    v = 0
    for p in parts: v = v * 60 + p
    return v

ap = argparse.ArgumentParser()
ap.add_argument('source')
ap.add_argument('--start', default='0')
ap.add_argument('--end', required=True)
ap.add_argument('-o', '--out', default='tiktok.mp4')
ap.add_argument('--fit', choices=['crop', 'blur'], default='crop')
ap.add_argument('--game-volume', type=float, default=0.35)
ap.add_argument('--rings', type=int, default=10)
ap.add_argument('--seed', type=int)
ap.add_argument('--fps', type=int, default=60)
a = ap.parse_args()

start, end = ts(a.start), ts(a.end)
dur = end - start
tmp = tempfile.mkdtemp()
gv, gw = os.path.join(tmp, 'game.mp4'), os.path.join(tmp, 'game.wav')
seed = ball_game.render(dur, gv, gw, fps=a.fps, seed=a.seed, rings=a.rings)
print('game seed', seed)

if a.fit == 'crop':
    top = "[0:v]scale=1080:960:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:960,setsar=1[top]"
else:
    top = ("[0:v]split[a][b];[a]scale=1080:960:force_original_aspect_ratio=increase,crop=1080:960,boxblur=20:2[bg];"
           "[b]scale=1080:960:force_original_aspect_ratio=decrease:flags=lanczos[fg];"
           "[bg][fg]overlay=(W-w)/2:(H-h)/2,setsar=1[top]")
fc = (f"{top};[top]fps={a.fps}[t];[t][1:v]vstack=inputs=2,format=yuv420p[v];"
      f"[2:a]volume={a.game_volume}[ga];[0:a][ga]amix=inputs=2:duration=first:normalize=0[aout]")
cmd = ['ffmpeg', '-y', '-loglevel', 'error', '-ss', str(start), '-t', str(dur), '-i', a.source,
       '-i', gv, '-i', gw, '-filter_complex', fc, '-map', '[v]', '-map', '[aout]',
       '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-profile:v', 'high', '-r', str(a.fps),
       '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-t', str(dur), a.out]
subprocess.run(cmd, check=True)
print('done ->', a.out)
