"""Синтез музыки и звуковых эффектов для серии 1 (numpy), сведение с озвучкой.
Запуск: python3 sound.py <голос.mp3> <выход.wav>
"""
import sys, wave, numpy as np

SR = 44100
TOTAL = 58.2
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


# ========== МУЗЫКА ==========
add(mus, 0.12, mbox(NOTE['E6'], 2.5), 0.35)
drone(0.2, 10.6, 0.10)
drone(12.8, 20.1, 0.12)
fb = melody_buf(MELODY, 1.0)
cut = T(24.15 - 20.3)
fb[cut:] *= np.exp(-np.arange(len(fb) - cut) / (SR * 0.04))
add(mus, 20.3, fb, 0.32)
add(mus, 24.5, mbox(NOTE['Gs5'] * 0.97, 2.0, -0.03), 0.25)
drone(27.5, 37.1, 0.12, rise=True)
rev = melody_buf(MELODY, 1.25)[::-1]
add(mus, 37.0, rev[: T(9)], 0.22)
drone(46.2, 51.5, 0.10)
fin = melody_buf([('A5', 0), ('C6', .5), ('E6', 1.0), ('D6', 1.6), ('B5', 2.2)], 1.0)
add(mus, 54.0, fin, 0.3)
# нота-уведомление на каждое сообщение
for tm in (13.0, 27.6, 37.2, 46.3):
    add(mus, tm, mbox(NOTE['E6'] * 1.5, 1.2), 0.22)

# ========== ЭФФЕКТЫ ==========
# вибрация телефона
n = T(0.8); t = np.arange(n) / SR
vib = np.sign(np.sin(2 * np.pi * 150 * t)) * (0.5 + 0.5 * np.sin(2 * np.pi * 9 * t) > 0.2)
add(fx, 0.18, lowpass(vib * 0.5, 900) * np.minimum(1, (0.8 - t) / 0.05), 0.5)
add(fx, 12.6, lowpass(vib[: T(0.4)] * 0.5, 900), 0.3)
# тиканье часов
for k in range(6):
    add(fx, 3.0 + k, bandnoise(0.02, 2000, 6000) * env(T(0.02), 0.001, 0.006), 0.18)
# скрип пола/шаги в коридоре
for k, tm in enumerate((9.0, 9.45, 9.9, 10.3)):
    add(fx, tm, bandnoise(0.25, 200, 900) * env(T(0.25), 0.02, 0.08), 0.12)
# скрип двери и гул лампы
n = T(0.6); t = np.arange(n) / SR
add(fx, 10.45, np.sin(2 * np.pi * (300 + 200 * t) * t) * env(n, 0.05, 0.3) * 0.4, 0.25)
n = T(2.2); t = np.arange(n) / SR
hum = (np.sin(2 * np.pi * 100 * t) + 0.5 * np.sin(2 * np.pi * 150 * t) + 0.3 * np.sign(np.sin(2 * np.pi * 50 * t)))
add(fx, 10.6, hum * np.minimum(1, t / 0.05) * np.minimum(1, (2.2 - t) / 0.2), 0.07)
# сердцебиение
heartbeat(3.0, 8.8, 60, 0.35)
heartbeat(16.6, 20.0, 90, 0.4)
heartbeat(46.3, 50.6, 120, 0.45)
# флешбэк: кузнечики и озеро
n = T(7.2); t = np.arange(n) / SR
cr = np.sin(2 * np.pi * 4600 * t) * (np.sin(2 * np.pi * 28 * t) > 0.6) * (np.sin(2 * np.pi * 0.9 * t) > -0.2)
add(fx, 20.2, cr * np.minimum(1, t / 0.5), 0.025)
add(fx, 20.2, lowpass(bandnoise(7.2, 50, 1500), 500) * 0.6, 0.06)
# детский смех (два голоса — тихий «ха-ха» синусами)
for k, tm in enumerate((21.4, 21.55)):
    for j in range(3):
        nn = T(0.09); tt = np.arange(nn) / SR
        add(fx, tm + j * 0.14, np.sin(2 * np.pi * (520 + k * 40) * tt) * env(nn, 0.01, 0.04), 0.05)
# глитч
add(fx, 24.15, (bandnoise(0.25, 800, 9000) * (rng.random(T(0.25)) > 0.5)), 0.35)
# клавиатура
for k in range(16):
    add(fx, 27.9 + k * 0.11 + rng.random() * 0.04, bandnoise(0.03, 1500, 7000) * env(T(0.03), 0.001, 0.008), 0.2)
for k in range(14):
    add(fx, 33.55 + k * 0.07, bandnoise(0.03, 1500, 7000) * env(T(0.03), 0.001, 0.008), 0.2)
add(fx, 34.7, bandnoise(0.05, 500, 4000) * env(T(0.05), 0.001, 0.02), 0.3)  # нажатие «Найти»
# жёсткий диск
for k in range(14):
    add(fx, 34.85 + k * 0.07, bandnoise(0.015, 2000, 8000) * env(T(0.015), 0.001, 0.004), 0.12)
# удар печати
n = T(0.6); t = np.arange(n) / SR
add(fx, 35.8, (np.sin(2 * np.pi * 55 * t) * env(n, 0.002, 0.18) + bandnoise(0.6, 60, 600) * env(n, 0.001, 0.05)), 0.8)
# карандаш
for k in range(9):
    add(fx, 38.0 + k * 0.11, bandnoise(0.09, 1500, 6000) * env(T(0.09), 0.01, 0.04), 0.1)
# ножницы
for tm in (42.05, 42.2):
    add(fx, tm, bandnoise(0.04, 3000, 10000) * env(T(0.04), 0.001, 0.012), 0.35)
# щелчок замка
add(fx, 46.15, bandnoise(0.06, 1000, 9000) * env(T(0.06), 0.0005, 0.012), 0.9)
n = T(0.4); t = np.arange(n) / SR
add(fx, 46.16, np.sin(2 * np.pi * 2300 * t) * env(n, 0.001, 0.05), 0.2)
# цепочка
for k in range(22):
    tm = 46.25 + k * 0.13 + rng.random() * 0.05
    g = 0.25 * np.exp(-k / 9)
    n = T(0.12); t = np.arange(n) / SR
    add(fx, tm, (np.sin(2 * np.pi * (3200 + rng.random() * 2000) * t) + np.sin(2 * np.pi * (5100 + rng.random() * 1500) * t)) * env(n, 0.001, 0.03), g)
# шипение кота
n = T(1.2); t = np.arange(n) / SR
add(fx, 46.6, bandnoise(1.2, 2500, 9000) * np.minimum(1, t / 0.08) * np.exp(-t / 0.7), 0.18)
# шаги на лестнице, уходящие
for k in range(6):
    add(fx, 47.2 + k * 0.42, lowpass(bandnoise(0.1, 80, 800), 600) * env(T(0.1), 0.002, 0.03), 0.25 * (1 - k / 7))
# скрип дверцы шкафа
n = T(1.0); t = np.arange(n) / SR
add(fx, 52.6, np.sin(2 * np.pi * (180 + 90 * np.sin(2 * np.pi * 3 * t)) * t) * env(n, 0.2, 0.5), 0.12)
# мел на титре
for k in range(12):
    add(fx, 53.75 + k * 0.13, bandnoise(0.1, 2000, 7000) * env(T(0.1), 0.01, 0.04), 0.08)
# финальный басовый удар
n = T(1.5); t = np.arange(n) / SR
add(fx, 56.3, np.sin(2 * np.pi * 42 * t) * env(n, 0.005, 0.5), 0.6)
# белая вспышка (2.9) — короткий «вжух»
add(fx, 2.85, bandnoise(0.3, 400, 5000) * np.hanning(T(0.3)), 0.12)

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
