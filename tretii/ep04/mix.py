"""Audio mix for episode 1: voices + synthesized score + SFX -> mix.wav"""
import os
import subprocess
import sys

import numpy as np
from scipy.signal import butter, sosfilt

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import episode as E  # noqa: E402

SR = 44100
N = int((E.TOTAL + 0.5) * SR)
rng = np.random.RandomState(42)


def load(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                         capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()


def bp(x, lo, hi, order=4):
    return sosfilt(butter(order, [lo, hi], btype="band", fs=SR, output="sos"), x)


def lp(x, f, order=4):
    return sosfilt(butter(order, f, btype="low", fs=SR, output="sos"), x)


def hp(x, f, order=2):
    return sosfilt(butter(order, f, btype="high", fs=SR, output="sos"), x)


def tt(d):
    return np.arange(int(d * SR)) / SR


def add(buf, sig, at, gain=1.0):
    i = int(at * SR)
    if i >= len(buf):
        return
    j = min(len(buf), i + len(sig))
    buf[i:j] += sig[: j - i] * gain


def env_ad(n, a=0.01, d=1.0):
    t = np.arange(n) / SR
    return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / d)


# --------------------------------------------------------------- SFX
def thunder():
    n = int(3.5 * SR)
    x = np.cumsum(rng.randn(n)) * 0.02
    x = hp(x, 25)
    x = lp(x, 400) * env_ad(n, 0.05, 1.0)
    crack = hp(rng.randn(int(0.3 * SR)), 1500) * env_ad(int(0.3 * SR), 0.002, 0.06) * 0.3
    x[: len(crack)] += crack
    return x / (np.abs(x).max() + 1e-9) * 0.8


def door():
    d = 1.0
    t = tt(d)
    f = 260 + 140 * np.sin(t * 9) + 40 * rng.randn(len(t)).cumsum() / 300
    ph = np.cumsum(f) / SR * 2 * np.pi
    x = np.sign(np.sin(ph)) * 0.25 * (0.5 + 0.5 * np.sin(t * 37) ** 2)
    x = bp(x, 300, 2500) * np.minimum(1, t / 0.1) * np.exp(-t / 0.7)
    thud = lp(rng.randn(int(0.4 * SR)), 150) * env_ad(int(0.4 * SR), 0.003, 0.1) * 3
    out = np.zeros(int(1.4 * SR))
    out[: len(x)] += x
    out[int(0.9 * SR): int(0.9 * SR) + len(thud)] += thud
    return out * 0.7


def ring():
    d = 2.8
    t = tt(d)
    buzz = np.sign(np.sin(2 * np.pi * 160 * t)) * 0.15
    gate = ((t % 1.2) < 0.8).astype(float)
    notes = [1318, 988, 1318, 988, 1568, 1318]
    mel = np.zeros_like(t)
    for k in range(int(d / 0.2)):
        f = notes[k % len(notes)]
        s = int(k * 0.2 * SR)
        seg = tt(0.18)
        tone = (np.sin(2 * np.pi * f * seg) + 0.3 * np.sin(4 * np.pi * f * seg)) * np.exp(-seg / 0.12)
        mel[s: s + len(seg)] += tone[: len(mel) - s]
    return (lp(buzz, 400) * gate * 0.8 + mel * 0.35) * 0.8


def click():
    n = int(0.05 * SR)
    return hp(rng.randn(n), 2000) * env_ad(n, 0.0005, 0.008) * 0.6


def hangup():
    out = np.zeros(int(1.2 * SR))
    for k in range(3):
        seg = tt(0.18)
        s = int(k * 0.36 * SR)
        out[s: s + len(seg)] += np.sin(2 * np.pi * 425 * seg) * 0.25
    return out


def sting():
    d = 2.2
    t = tt(d)
    boom = np.sin(2 * np.pi * (55 * np.exp(-t * 0.8)) * t) * np.exp(-t / 0.7)
    cl = sum(np.sin(2 * np.pi * f * t + rng.rand() * 6) for f in (1180, 1243, 1311, 1390)) / 4
    cl *= np.minimum(1, t / 0.02) * np.exp(-t / 0.6) * 0.35
    hit = lp(rng.randn(len(t)), 3000) * env_ad(len(t), 0.002, 0.15) * 0.4
    return (boom * 0.9 + cl + hit) * 0.8


def whoosh():
    d = 0.6
    t = tt(d)
    x = rng.randn(len(t))
    out = np.zeros_like(x)
    # sweep via chunked bandpass
    for k in range(12):
        a, b = int(k * len(t) / 12), int((k + 1) * len(t) / 12)
        fc = 300 + 3000 * (k / 11)
        out[a:b] = bp(x, fc * 0.7, fc * 1.3, 2)[a:b]
    e = np.sin(np.pi * t / d) ** 2
    return out * e * 0.5


def drawer():
    d = 0.8
    t = tt(d)
    x = bp(rng.randn(len(t)), 200, 1500) * (0.6 + 0.4 * np.sin(t * 90)) * np.sin(np.pi * t / d) * 0.4
    thud = lp(rng.randn(int(0.2 * SR)), 200) * env_ad(int(0.2 * SR), 0.002, 0.05) * 2
    x[-len(thud):] += thud
    return x


def flip():
    d = 0.35
    t = tt(d)
    return hp(rng.randn(len(t)), 1500) * np.sin(np.pi * t / d) ** 3 * 0.35


def lightoff():
    d = 2.0
    t = tt(d)
    f = 90 * np.exp(-t * 1.2) + 25
    drop = np.sin(np.cumsum(f) / SR * 2 * np.pi) * np.exp(-t / 0.8)
    out = drop * 0.9
    c = np.zeros_like(out)
    clk = hp(rng.randn(int(0.04 * SR)), 1000) * env_ad(int(0.04 * SR), 0.0005, 0.01)
    c[: len(clk)] = clk * 1.2
    return out + c


def boom():
    d = 2.5
    t = tt(d)
    return (np.sin(2 * np.pi * (48 * np.exp(-t * 0.6)) * t) * np.exp(-t / 1.0) +
            lp(rng.randn(len(t)), 200) * env_ad(len(t), 0.005, 0.3) * 0.5) * 0.9


def heartbeat(d):
    out = np.zeros(int(d * SR))
    k = 0.0
    while k < d - 0.4:
        for off, g in ((0, 1), (0.22, 0.7)):
            n = int(0.18 * SR)
            tb = np.arange(n) / SR
            beat = np.sin(2 * np.pi * 52 * tb) * np.exp(-tb / 0.05) * g
            s = int((k + off) * SR)
            out[s: s + n] += beat[: len(out) - s]
        k += 0.85
    return out * 0.9


def tick(d):
    out = np.zeros(int((d + 0.1) * SR))
    for k in np.arange(0, d, 0.5):
        n = int(0.03 * SR)
        s = int(k * SR)
        out[s: s + n] += hp(rng.randn(n), 3000) * env_ad(n, 0.0003, 0.006) * (0.5 if int(k * 2) % 2 else 0.35)
    return out


def steps():
    out = np.zeros(int(4.0 * SR))
    for k in range(9):
        n = int(0.12 * SR)
        s = int(k * 0.42 * SR)
        out[s: s + n] += bp(rng.randn(n), 150, 900) * env_ad(n, 0.002, 0.03) * 0.8
        out[s: s + n] += hp(rng.randn(n), 3000) * env_ad(n, 0.001, 0.05) * 0.15  # splash
    return out


def bell():
    t = tt(2.0)
    x = sum(np.sin(2 * np.pi * f * t) * a for f, a in ((1760, 1), (2637, 0.6), (3520, 0.3)))
    x2 = np.zeros_like(x)
    x2[int(0.12 * SR):] = x[: -int(0.12 * SR)]
    return (x + x2 * 0.7) * np.exp(-t / 0.5) * 0.25


def buzz():
    t = tt(0.6)
    return lp(np.sign(np.sin(2 * np.pi * 150 * t)), 400) * 0.5 * (t < 0.5)


def hum():
    t = tt(5.0)
    x = (np.sin(2 * np.pi * 100 * t) + 0.5 * np.sin(2 * np.pi * 200 * t)) * 0.06
    x *= 0.7 + 0.3 * ((t * 9).astype(int) % 7 != 0)
    return x * np.minimum(1, np.minimum(t / 0.3, (5.0 - t) / 0.5))


SFX_FN = dict(hum=hum, steps=steps, bell=bell, buzz=buzz, thunder=thunder, door=door, ring=ring, pickup=click, hangup=hangup, sting=sting,
              whoosh=whoosh, drawer=drawer, flip=flip, lightoff=lightoff, boom=boom)


# --------------------------------------------------------------- SCORE
def pad(freqs, d, bright=1200):
    t = tt(d)
    x = np.zeros_like(t)
    for f in freqs:
        for det in (-0.6, 0.6):
            ff = f + det
            for h in range(1, 7):
                x += np.sin(2 * np.pi * ff * h * t + h) / h
    x = lp(x, bright, 2)
    fade = np.minimum(1, np.minimum(t / 1.5, (d - t) / 1.5))
    return x / (np.abs(x).max() + 1e-9) * fade


def score():
    m = np.zeros(N)
    A1, C2, D2, E2, F2, G2 = 55.0, 65.41, 73.42, 82.41, 87.31, 98.0
    # drone under everything
    t = np.arange(N) / SR
    drone = (np.sin(2 * np.pi * A1 * t) * 0.6 + np.sin(2 * np.pi * A1 * 1.5 * t) * 0.15) * (0.7 + 0.3 * np.sin(t * 0.4))
    m += drone * 0.22
    chords = [[A1 * 2, C2 * 2, E2 * 2], [F2, A1 * 2, C2 * 2], [D2, F2, A1 * 2], [E2, G2 + 5.8, 123.47]]
    for b in E.BEATS:
        st, en = b["start"], b["end"]
        name = b["name"]
        if name in ("who",):
            continue
        idx = {"recap": 0, "chair": 1, "bridge": 3, "hands": 3, "burst": 2, "wake": 3, "standoff": 2,
               "choice": 0}[name]
        p = pad([f * 2 for f in chords[idx]], en - st + 1.5, 900 if name != "note" else 1600)
        add(m, p, st, 0.16)
    # high tension tremolo in call / note
    for name in ("chair", "hands", "wake"):
        b = [x for x in E.BEATS if x["name"] == name][0]
        d = b["end"] - b["start"]
        tt_ = tt(d)
        trem = (np.sin(2 * np.pi * 880 * tt_) + np.sin(2 * np.pi * 932 * tt_)) * (0.5 + 0.5 * np.sin(2 * np.pi * 9 * tt_))
        trem *= np.minimum(1, tt_ / d) * 0.04
        add(m, trem, b["start"])
    return m


def rain(d):
    x = rng.randn(int(d * SR))
    x = bp(x, 800, 7000, 2) * 0.05 + lp(rng.randn(int(d * SR)), 300) * 0.05
    t = np.arange(len(x)) / SR
    return x * np.minimum(1, np.minimum(t / 0.5, (d - t) / 0.5))


def main():
    voice = np.zeros(N)
    for k, st, d in E.EVENTS:
        if not E.has_audio(k):
            continue
        x = load(E.audio_path(k))
        if E.LINES[k]["who"] == "VICTIM":
            x = bp(x, 350, 3200, 4)
            x = np.tanh(x * 2.5) / 2
            x += rng.randn(len(x)) * 0.004
            x *= 1.6
        if E.LINES[k]["who"] == "NARR":
            x *= 0.95
        add(voice, x, st)
    # sidechain-ish ducking
    env = np.abs(voice)
    win = int(0.15 * SR)
    env = np.convolve(env, np.ones(win) / win, mode="same")
    duck = 1 - 0.55 * np.clip(env / 0.05, 0, 1)
    music = score()
    sfx = np.zeros(N)
    for name, at in E.SFX:
        add(sfx, SFX_FN[name](), max(0.0, at))
    for name in ("bridge", "hands"):
        b = [x for x in E.BEATS if x["name"] == name][0]
        add(sfx, rain(b["end"] - b["start"]), b["start"], 1.2)
    for name in ("hands", "wake", "standoff"):
        b = [x for x in E.BEATS if x["name"] == name][0]
        add(sfx, heartbeat(b["end"] - b["start"]), b["start"], 0.8)
    ch = [b for b in E.BEATS if b["name"] == "choice"][0]
    add(sfx, tick(ch["end"] - ch["start"]), ch["start"], 1.0)
    out = voice * 1.0 + music * duck * 0.9 + sfx * (0.6 + 0.4 * duck)
    # fade out
    fo = int(0.8 * SR)
    out[-fo:] *= np.linspace(1, 0, fo)
    peak = np.abs(out).max()
    out = out / peak * 0.95 if peak > 0.95 else out
    out = np.tanh(out * 1.1) / np.tanh(1.1)
    pcm = (np.clip(out, -1, 1) * 32767).astype(np.int16)
    import wave
    with wave.open(os.path.join(HERE, "build" + E.SUF, "mix.wav"), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())
    print("mix ok", len(pcm) / SR)


if __name__ == "__main__":
    os.makedirs(os.path.join(HERE, "build" + E.SUF), exist_ok=True)
    main()
