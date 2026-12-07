"""Синтез музыки и звуковых эффектов для серии 2 (numpy), сведение с озвучкой.
Запуск: python3 sound.py <голос.mp3> <выход.wav>
"""
import sys, wave, numpy as np

SR = 44100
TOTAL = 58.6
rng = np.random.default_rng(7)
mus = np.zeros(int(SR * TOTAL))   # музыка
fx = np.zeros(int(SR * TOTAL))    # эффекты


def T(t):
    return int(t * SR)


def add(buf, start, sig, gain=1.0):
    i = T(start)
    j = min(len(buf), i + len(sig))
    if j > i:
        buf[i:j] += sig[: j - i] * gain


def env(n, a=0.005, r=0.3):
    t = np.arange(n) / SR
    e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / r)
    return e


def lowpass(x, cut):
    a = np.exp(-2 * np.pi * cut / SR)
    y = np.zeros_like(x)
    acc = 0.0
    for i in range(len(x)):
        acc = (1 - a) * x[i] + a * acc
        y[i] = acc
    return y


def bandnoise(dur, lo, hi):
    n = T(dur)
    spec = np.fft.rfft(rng.standard_normal(n))
    f = np.fft.rfftfreq(n, 1 / SR)
    spec[(f < lo) | (f > hi)] = 0
    y = np.fft.irfft(spec, n)
    return y / (np.abs(y).max() + 1e-9)


# --- музыкальная шкатулка (слегка расстроенная) ---
def mbox(freq, dur=1.6, detune=-0.012):
    n = T(dur)
    t = np.arange(n) / SR
    f = freq * (1 + detune)
    s = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * f * 2.01 * t) * np.exp(-t * 6) + 0.18 * np.sin(2 * np.pi * f * 3.98 * t) * np.exp(-t * 9)
    return s * env(n, 0.002, 0.55)


NOTE = {'A5': 880, 'B5': 987.8, 'C6': 1046.5, 'D6': 1174.7, 'E6': 1318.5, 'G5': 784, 'F5': 698.5, 'E5': 659.3, 'Gs5': 830.6}
MELODY = [('E6', 0), ('C6', .45), ('A5', .9), ('B5', 1.35), ('C6', 1.8), ('E5', 2.25), ('A5', 2.7), ('Gs5', 3.4)]


def melody_buf(notes, speed=1.0):
    length = (max(t for _, t in notes) / speed) + 2
    b = np.zeros(T(length))
    for nm, t in notes:
        sig = mbox(NOTE[nm])
        add(b, t / speed, sig)
    return b


# --- дрон ---
def drone(t0, t1, gain, rise=False):
    n = T(t1 - t0)
    t = np.arange(n) / SR
    lfo = 0.6 + 0.4 * np.sin(2 * np.pi * 0.15 * t)
    s = (np.sin(2 * np.pi * 55 * t) + 0.6 * np.sin(2 * np.pi * 82.4 * t) + 0.3 * np.sin(2 * np.pi * 110.7 * t)) * lfo
    fade = np.minimum(1, np.minimum(t / 0.6, (t[-1] - t) / 0.4 + 1e-9))
    g = np.linspace(0.6, 1.4, n) if rise else 1
    add(mus, t0, s * fade * g, gain)


def heartbeat(t0, t1, bpm, gain):
    per = 60 / bpm
    t = t0
    while t < t1:
        for off, g in ((0, 1), (0.17, 0.7)):
            n = T(0.18)
            tt = np.arange(n) / SR
            add(fx, t + off, np.sin(2 * np.pi * 48 * tt) * env(n, 0.004, 0.05) * g, gain)
        t += per


# ========== МУЗЫКА (серия 2) ==========
add(mus, 0.1, mbox(NOTE['E6'], 2.5), 0.35)
drone(0.2, 9.8, 0.10)
# тихая тема архива под диалог
amb = melody_buf([('A5', 0), ('C6', 1.2), ('B5', 2.4), ('E5', 3.6)], 1.0)
add(mus, 10.0, amb, 0.12); add(mus, 15.0, amb, 0.10)
drone(22.5, 38.4, 0.11, rise=True)
add(mus, 28.8, mbox(NOTE['E6'] * 1.5, 1.2), 0.22)
rev = melody_buf(MELODY, 1.3)[::-1]
add(mus, 30.4, rev[: T(3.6)], 0.2)
add(mus, 38.5, melody_buf([('C6', 0), ('E6', .4), ('A5', .8)], 1.0), 0.18)
drone(41.0, 53.3, 0.12, rise=True)
add(mus, 44.3, mbox(NOTE['E6'] * 1.5, 1.2), 0.22)
fin = melody_buf([('A5', 0), ('C6', .5), ('E6', 1.0), ('D6', 1.6), ('B5', 2.2)], 1.0)
add(mus, 53.8, fin, 0.3)

# ========== ЭФФЕКТЫ (серия 2) ==========
# шелест страниц
for tm in (0.05, 3.2, 6.3):
    add(fx, tm, bandnoise(0.35, 1500, 8000) * env(T(0.35), 0.03, 0.1), 0.25)
# красный карандаш
for k in range(6):
    add(fx, 0.5 + k * 0.15, bandnoise(0.12, 1500, 6000) * env(T(0.12), 0.01, 0.05), 0.12)
# тиканье часов в архиве
for k in range(19):
    add(fx, 3.0 + k * 1.0, bandnoise(0.02, 2000, 6000) * env(T(0.02), 0.001, 0.006), 0.12)
# гул ламп в архиве
n = T(19.5); t = np.arange(n) / SR
add(fx, 3.0, (np.sin(2 * np.pi * 100 * t) + 0.4 * np.sin(2 * np.pi * 150 * t)) * np.minimum(1, t / 0.3) * np.minimum(1, (19.5 - t) / 0.3), 0.025)
# шаги Сони (каблуки)
for k in range(5):
    add(fx, 9.4 + k * 0.28, bandnoise(0.05, 1200, 6000) * env(T(0.05), 0.001, 0.02), 0.3)
# тихий щелчок камеры
add(fx, 20.8, bandnoise(0.05, 2000, 9000) * env(T(0.05), 0.001, 0.01), 0.18)
# гудки телефона
n = T(0.7); t = np.arange(n) / SR
for tm in (22.0,):
    add(fx, tm, np.sin(2 * np.pi * 425 * t) * np.minimum(1, (0.7 - t) / 0.05), 0.08)
# сердцебиение
heartbeat(24.8, 28.6, 70, 0.3)
heartbeat(33.9, 38.3, 95, 0.4)
heartbeat(47.0, 53.3, 115, 0.45)
# трение кольца
for k in range(10):
    add(fx, 30.5 + k * 0.45, bandnoise(0.22, 300, 2500) * np.hanning(T(0.22)), 0.06)
# утро: мусорное ведро
add(fx, 39.6, bandnoise(0.3, 300, 3000) * env(T(0.3), 0.002, 0.08), 0.4)
n = T(0.5); t = np.arange(n) / SR
add(fx, 39.62, np.sin(2 * np.pi * 380 * t) * env(n, 0.001, 0.12), 0.15)
# вечер: стук щётки о стакан
add(fx, 41.4, np.sin(2 * np.pi * 2600 * np.arange(T(0.4)) / SR) * env(T(0.4), 0.001, 0.08), 0.15)
# вибрация телефона
n = T(0.6); t = np.arange(n) / SR
vib = np.sign(np.sin(2 * np.pi * 150 * t)) * (0.5 + 0.5 * np.sin(2 * np.pi * 9 * t) > 0.2)
add(fx, 44.1, lowpass(vib * 0.5, 900), 0.4)
# скрип кровати/одеяла
add(fx, 49.2, bandnoise(0.6, 200, 1500) * np.hanning(T(0.6)), 0.12)
# стингер на изножье
n = T(1.2); t = np.arange(n) / SR
add(fx, 52.4, np.sin(2 * np.pi * 42 * t) * env(n, 0.005, 0.4), 0.6)
add(fx, 52.4, bandnoise(1.2, 3000, 9000) * env(n, 0.3, 0.3), 0.05)
# переходы
add(fx, 2.95, bandnoise(0.3, 400, 5000) * np.hanning(T(0.3)), 0.12)
# мел на титре и финальный удар
for k in range(12):
    add(fx, 53.6 + k * 0.13, bandnoise(0.1, 2000, 7000) * env(T(0.1), 0.01, 0.04), 0.08)
n = T(1.5); t = np.arange(n) / SR
add(fx, 56.2, np.sin(2 * np.pi * 42 * t) * env(n, 0.005, 0.5), 0.6)

# ========== СВЕДЕНИЕ ==========
import subprocess
voice_mp3, out = sys.argv[1], sys.argv[2]
raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', voice_mp3, '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'])
voice = np.frombuffer(raw, dtype=np.int16).astype(np.float64) / 32768
v = np.zeros_like(mus)
v[: min(len(v), len(voice))] = voice[: len(v)]
# ducking музыки под голос
envv = np.convolve(np.abs(v), np.ones(4410) / 4410, mode='same')
duck = 1 - 0.55 * np.clip(envv / 0.05, 0, 1)
music = mus / (np.abs(mus).max() + 1e-9) * 0.35 * duck
effects = fx / (np.abs(fx).max() + 1e-9) * 0.45
mix = v * 1.0 + music + effects
mix = np.tanh(mix * 1.1) / np.tanh(1.1)
st = np.stack([mix, mix], 1)
with wave.open(out, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(st, -1, 1) * 32767).astype(np.int16).tobytes())
print('ok', len(mix) / SR)
