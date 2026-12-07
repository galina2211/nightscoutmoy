"""Синтез музыки и эффектов (numpy) для «Ты сбежала из Северной Кореи», сведение с озвучкой.
Запуск: python3 sound.py N <голос.mp3> <выход.wav>
"""
import sys, wave, json, os, numpy as np
EPN=int(sys.argv.pop(1))
TIM=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),f'ep{EPN}','timing.json')))
LS=lambda i:TIM[i-1][0]

SR = 44100
TOTAL = round(TIM[-1][0]+TIM[-1][1]+3.2,2)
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


NOTE = {'A4': 440, 'C5': 523.3, 'D5': 587.3, 'G4': 392, 'A5': 880, 'B5': 987.8, 'C6': 1046.5, 'D6': 1174.7, 'E6': 1318.5, 'G5': 784, 'F5': 698.5, 'E5': 659.3, 'Gs5': 830.6}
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



# ---------- звуковые заготовки ----------
def hit(t,g=0.55,f=46):
    n=T(1.2);tt=np.arange(n)/SR;add(fx,t,np.sin(2*np.pi*f*tt)*env(n,0.004,0.4),g)
def whoosh(t,g=0.15):add(fx,t,bandnoise(0.5,400,6000)*np.hanning(T(0.5)),g)
def wind(t0,t1,g=0.06):
    n=T(t1-t0);tt=np.arange(n)/SR;add(fx,t0,lowpass(bandnoise(t1-t0,100,1500),900)*(0.6+0.4*np.sin(2*np.pi*0.2*tt))*np.minimum(1,np.minimum(tt/0.5,(tt[-1]-tt)/0.5+1e-9)),g*4)
def crack(t,g=0.5):
    for k in range(6):add(fx,t+k*0.05+rng.random()*0.03,bandnoise(0.06,800,9000)*env(T(0.06),0.001,0.02),g)
    hit(t+0.05,0.4,60)
def click(t,g=0.3):add(fx,t,bandnoise(0.05,1500,8000)*env(T(0.05),0.001,0.015),g)
def ring(t0,t1,g=0.15):
    t=t0
    while t<t1:
        n=T(0.9);tt=np.arange(n)/SR;add(fx,t,(np.sin(2*np.pi*880*tt)+np.sin(2*np.pi*1100*tt))*(np.sin(2*np.pi*20*tt)>0)*np.minimum(1,(0.9-tt)/0.05),g);t+=1.6
def siren(t0,t1,g=0.05):
    n=T(t1-t0);tt=np.arange(n)/SR;add(fx,t0,np.sin(2*np.pi*np.cumsum(700+200*np.sign(np.sin(2*np.pi*1.2*tt)))/SR)*np.minimum(1,tt/0.5),g)
def train(t0,t1,g=0.08):
    wind(t0,t1,0.05);t=t0
    while t<t1:
        for o in (0,0.12):add(fx,t+o,lowpass(bandnoise(0.08,60,800),500)*env(T(0.08),0.002,0.03),g*3)
        t+=0.9
def crickets(t0,t1,g=0.03):
    n=T(t1-t0);tt=np.arange(n)/SR;add(fx,t0,bandnoise(t1-t0,4000,6000)*(0.5+0.5*np.sign(np.sin(2*np.pi*14*tt)))*(0.5+0.5*np.sin(2*np.pi*0.7*tt))*np.minimum(1,np.minimum(tt/0.5,(tt[-1]-tt)/0.5+1e-9)),g)
def clock(t0,t1,g=0.1):
    t=t0
    while t<t1:click(t,g);t+=1.0
def steps(t0,n_,per=0.32,g=0.3):
    for k in range(n_):add(fx,t0+k*per,lowpass(bandnoise(0.1,80,900),700)*env(T(0.1),0.002,0.04),g)
def door(t,g=0.14):
    n=T(1.0);tt=np.arange(n)/SR;add(fx,t,np.sin(2*np.pi*(220+120*np.sin(2*np.pi*2.2*tt))*tt)*env(n,0.2,0.5),g)
def title(t):
    for k in range(10):add(fx,t+0.2+k*0.13,bandnoise(0.1,2000,7000)*env(T(0.1),0.01,0.04),0.08)
    hit(t+2.0,0.55,42)
PENTA=[('A4',0),('C5',.6),('D5',1.2),('E5',1.8),('G5',2.4),('E5',3.0),('D5',3.6),('C5',4.4)]
def theme(t,g=0.2,sp=1.0):add(mus,t,melody_buf(PENTA,sp),g)
def endphrase(t):add(mus,t,melody_buf([('A5',0),('G5',.5),('E5',1.0),('D5',1.6),('E5',2.4)],1.0),0.3)
END=LS(len(TIM))
# ========== СОБЫТИЯ ПО СЕРИЯМ ==========
if EPN==1:
    add(mus,0.05,mbox(NOTE['E6'],2.5),0.3);hit(0.02);wind(0,LS(3)-0.2,0.08);drone(0.3,LS(3),0.08)
    whoosh(LS(2)-0.2);theme(LS(3),0.18);clock(LS(3),LS(5),0.06)
    wind(LS(5),LS(9),0.09);drone(LS(5),LS(9)+2,0.13,rise=True);heartbeat(LS(5)+0.5,LS(8),90,0.3)
    crack(LS(6)+0.1);hit(LS(7),0.6);heartbeat(LS(7),LS(8),130,0.4);click(LS(8)+0.9,0.5)
    steps(LS(9)+0.2,6,0.35,0.2);hit(LS(10)+2.6,0.7);add(mus,LS(10)+2.6,melody_buf(MELODY,1.2)[::-1][:T(2.5)],0.16)
if EPN==2:
    hit(0.02);drone(0.2,LS(2),0.08);theme(LS(2),0.16);hit(LS(3),0.45)
    drone(LS(4),LS(6),0.12,rise=True);hit(LS(4)+3.6,0.5);heartbeat(LS(5),LS(6),90,0.3)
    click(LS(6)+0.4,0.6);click(LS(6)+0.55,0.6);hit(LS(6)+0.4,0.4)
    steps(LS(7),14,0.28,0.25);wind(LS(7),LS(8),0.06);heartbeat(LS(7),LS(8),130,0.35)
    train(LS(8),LS(8)+4,0.04);siren(LS(8)+3.8,END+1,0.03);drone(LS(8),END,0.14,rise=True);hit(LS(9),0.7)
if EPN==3:
    hit(0.02);steps(0.2,10,0.45,0.3);heartbeat(0.2,LS(3),110,0.35);drone(0,LS(6),0.12,rise=True)
    add(mus,LS(4),mbox(NOTE['A5'],2.0),0.25);hit(LS(5)+1.2,0.35)
    theme(LS(6),0.18);clock(LS(6),LS(8),0.05);whoosh(LS(7)+3.5)
    door(LS(8)+0.2);drone(LS(8),END,0.14,rise=True);hit(LS(9)+3.8,0.7)
if EPN==4:
    hit(0.02);add(mus,0.05,mbox(NOTE['E6'],2.5),0.3);drone(0,LS(3),0.1)
    train(LS(3),LS(8),0.06);heartbeat(LS(5),LS(7),100,0.3);hit(LS(5),0.5)
    clock(LS(6),LS(7),0.15);hit(LS(7),0.5);drone(LS(5),LS(9),0.14,rise=True)
    steps(LS(8),16,0.22,0.3);door(LS(8));clock(LS(9),END,0.07);hit(LS(9)+3.6,0.7)
if EPN==5:
    hit(0.02);whoosh(2.9);crickets(3,LS(6),0.04);drone(0,LS(5),0.1,rise=True);steps(LS(2),10,0.6,0.15)
    theme(LS(3),0.15,0.9);hit(LS(5),0.5);heartbeat(LS(5),LS(7),130,0.4);hit(LS(6),0.7)
    drone(LS(7),LS(9),0.12);door(LS(9)+0.2,0.2);add(mus,LS(9)+0.4,mbox(NOTE['A5'],2.0),0.25);hit(LS(10)+2.4,0.7)
if EPN==6:
    theme(0.3,0.15);add(mus,LS(3),melody_buf([('C5',0),('E5',.5),('G5',1.0),('A5',1.5),('C6',2.0),('E6',2.6)],1.0),0.22)
    wind(LS(3)+2.6,LS(4),0.05);add(mus,LS(4),melody_buf(PENTA,0.9),0.16)
    ring(LS(5)+0.1,LS(5)+2.6,0.12);click(LS(5)+3,0.4);clock(LS(5)+3,LS(6),0.12)
    theme(LS(6),0.2,0.8);add(mus,LS(8),melody_buf([('A5',0),('C6',.6),('E6',1.2),('D6',1.9)],1.0),0.2)
    wind(LS(9),END,0.08);drone(LS(9),END+3,0.1)
title(END);endphrase(END+0.6)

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
