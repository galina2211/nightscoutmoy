"""Синтез музыки и звуковых эффектов для серии 3 (numpy), сведение с озвучкой.
Запуск: python3 sound.py <голос.mp3> <выход.wav>
"""
import sys, wave, numpy as np

SR = 44100
TOTAL = 57.0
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


# ========== МУЗЫКА (серия 4) ==========
add(mus, 0.05, mbox(NOTE['E6'], 2.5), 0.35)
drone(0.3, 17.3, 0.11, rise=True)
add(mus, 6.75, melody_buf([('A5', 0), ('E6', 0.8), ('D6', 1.6)], 1.0), 0.25)
add(mus, 18.9, melody_buf([('C6', 0), ('B5', 0.9), ('A5', 1.8), ('E5', 2.7)], 1.0), 0.14)
drone(26.0, 34.2, 0.10, rise=False)
# тёплая тема на дне рождения
add(mus, 34.3, melody_buf(MELODY, 1.0), 0.2)
add(mus, 38.3, melody_buf([('C6', 0), ('E6', .6), ('D6', 1.2), ('E6', 1.8), ('C6', 2.4)], 1.0), 0.2)
rev = melody_buf(MELODY, 1.2)[::-1]
add(mus, 41.0, rev[: T(3.0)], 0.16)
drone(44.3, 51.6, 0.16, rise=True)
fin = melody_buf([('A5', 0), ('C6', .5), ('E6', 1.0), ('D6', 1.6), ('B5', 2.2)], 1.0)
add(mus, 52.0, fin, 0.3)

# ========== ЭФФЕКТЫ (серия 4) ==========
n = T(0.8); t = np.arange(n) / SR
add(fx, 0.0, np.sin(2 * np.pi * 45 * t) * env(n, 0.003, 0.25), 0.5)
# ложка звенит о кружку
for tm in (2.0, 2.35):
    n = T(0.6); t = np.arange(n) / SR
    add(fx, tm, (np.sin(2*np.pi*2400*t)+0.5*np.sin(2*np.pi*3700*t)) * np.exp(-t/0.12), 0.12)
# уведомления
for tm in (4.05, 47.5):
    n = T(0.25); t = np.arange(n) / SR
    add(fx, tm, np.sin(2*np.pi*1320*t)*np.exp(-t/0.06), 0.2)
    add(fx, tm+0.12, np.sin(2*np.pi*1760*t)*np.exp(-t/0.06), 0.2)
# ночь у воды: сверчки и плеск
n = T(19.5); t = np.arange(n) / SR
add(fx, 6.7, bandnoise(19.5, 4000, 6000) * (0.5+0.5*np.sign(np.sin(2*np.pi*14*t))) * (0.5+0.5*np.sin(2*np.pi*0.7*t)) * np.minimum(1,t/0.5)*np.minimum(1,(19.5-t)/0.5) , 0.03)
add(fx, 6.7, lowpass(bandnoise(19.5, 60, 600), 500) * (0.6+0.4*np.sin(2*np.pi*0.25*t)), 0.10)
# удар на лицо Льва
for tm in (8.4, 17.3):
    n = T(1.2); t = np.arange(n) / SR
    add(fx, tm, np.sin(2 * np.pi * 48 * t) * env(n, 0.004, 0.45), 0.6)
# всплеск
add(fx, 18.0, lowpass(bandnoise(0.9, 100, 5000), 3000) * env(T(0.9), 0.01, 0.35), 0.4)
heartbeat(10.3, 17.2, 80, 0.25)
# кухня мамы: часы
for k in range(7):
    add(fx, 19.0 + k * 1.0, bandnoise(0.02, 2000, 6000) * env(T(0.02), 0.001, 0.006), 0.1)
n = T(1.0); t = np.arange(n) / SR
add(fx, 26.0, np.sin(2 * np.pi * 50 * t) * env(n, 0.004, 0.35), 0.45)
# гул мониторов
n = T(6.2); t = np.arange(n) / SR
add(fx, 28.0, np.sin(2 * np.pi * 60 * t) * np.minimum(1, t / 0.5) * np.minimum(1, (6.2 - t) / 0.4), 0.03)
# молния, шорох одежды, карандаш
add(fx, 34.3, bandnoise(0.5, 1500, 7000) * env(T(0.5), 0.05, 0.15), 0.2)
for k in range(10):
    add(fx, 35.5 + k * 0.11, bandnoise(0.08, 2500, 7000) * env(T(0.08), 0.01, 0.03), 0.07)
# помехи камеры
add(fx, 38.2, (bandnoise(0.3, 500, 8000) * (rng.random(T(0.3)) > 0.5)), 0.2)
add(fx, 38.2, bandnoise(4.4, 2000, 9000), 0.02)
# нож и удар на «ЛЕВАЯ»
add(fx, 41.1, bandnoise(0.4, 300, 3000) * env(T(0.4), 0.02, 0.1), 0.25)
n = T(1.0); t = np.arange(n) / SR
add(fx, 41.4, np.sin(2 * np.pi * 50 * t) * env(n, 0.004, 0.35), 0.55)
# пробуждение: звон в ушах, шипение кота
n = T(2.0); t = np.arange(n) / SR
add(fx, 44.2, np.sin(2*np.pi*5200*t) * np.exp(-t/0.9), 0.04)
n = T(1.4); t = np.arange(n) / SR
add(fx, 45.6, bandnoise(1.4, 2500, 9000) * np.minimum(1, t / 0.08) * np.exp(-t / 0.8), 0.18)
heartbeat(47.5, 51.5, 110, 0.4)
# стингер на часы
n = T(1.6); t = np.arange(n) / SR
add(fx, 49.4, np.sin(2 * np.pi * 40 * t) * env(n, 0.004, 0.6), 0.7)
add(fx, 49.4, bandnoise(0.5, 3000, 10000) * env(T(0.5), 0.002, 0.15), 0.3)
# титр
for k in range(12):
    add(fx, 51.8 + k * 0.13, bandnoise(0.1, 2000, 7000) * env(T(0.1), 0.01, 0.04), 0.08)
n = T(1.5); t = np.arange(n) / SR
add(fx, 54.2, np.sin(2 * np.pi * 42 * t) * env(n, 0.005, 0.5), 0.6)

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
