"""Render sci01 -> ../output/sci01_teleport.mp4 (1080x1920, 30fps)"""
import os, subprocess, sys
from multiprocessing import Pool
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import episode as E
BUILD = os.path.join(HERE, "build" + E.SUF)
NW = os.cpu_count() or 4

def seg(args):
    idx, a, b = args
    import cairo
    out = os.path.join(BUILD, f"seg{idx:02d}.mp4")
    p = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "bgra", "-s", f"{E.W}x{E.H}",
                          "-r", str(E.FPS), "-i", "-", "-vf", "noise=alls=3:allf=t", "-c:v", "libx264", "-preset", "medium",
                          "-crf", "22", "-maxrate", "9M", "-bufsize", "18M", "-pix_fmt", "yuv420p", out], stdin=subprocess.PIPE)
    surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, E.W, E.H)
    for i in range(a, b):
        E.render_frame(i, surf)
        p.stdin.write(bytes(surf.get_data()))
    p.stdin.close(); p.wait()
    return out

if __name__ == "__main__":
    os.makedirs(BUILD, exist_ok=True)
    total = int(E.TOTAL * E.FPS)
    chunk = (total + NW * 2 - 1) // (NW * 2)
    jobs = [(k, k * chunk, min(total, (k + 1) * chunk)) for k in range(NW * 2) if k * chunk < total]
    subprocess.run([sys.executable, os.path.join(HERE, "mix.py")], check=True)
    with Pool(NW) as pool:
        segs = pool.map(seg, jobs)
    lst = os.path.join(BUILD, "list.txt")
    open(lst, "w").write("".join(f"file '{s}'\n" for s in segs))
    outdir = os.path.join(os.path.dirname(HERE), "output"); os.makedirs(outdir, exist_ok=True)
    out = os.path.join(outdir, f"sci01_teleport{E.SUF}.mp4")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", lst, "-i", os.path.join(BUILD, "mix.wav"),
                    "-c:v", "copy", "-af", "loudnorm=I=-15:TP=-1:LRA=11", "-c:a", "aac", "-b:a", "192k", "-ar", "44100", "-shortest", "-movflags", "+faststart", out], check=True)
    print("DONE", out)
