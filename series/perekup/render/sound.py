"""Синтез музыки и эффектов (numpy) для «Ты сбежала из Северной Кореи», сведение с озвучкой.
Запуск: python3 sound.py N <голос.mp3> <выход.wav>
"""
import sys, wave, json, os, numpy as np
EPN=int(sys.argv.pop(1))
TIM=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),f'ep{EPN}','timing.json')))
LS=lambda i:TIM[i-1][0]

SR = 44100
TOTAL = round(TIM[-1][0]+TIM[-1][1]+2.6,2)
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
# ========== ПЕРЕКУП ==========
def kick(t,g=0.5):
    n=T(0.3);tt=np.arange(n)/SR;add(mus,t,np.sin(2*np.pi*(50+90*np.exp(-tt*25))*tt)*np.exp(-tt*9),g)
def hat(t,g=0.08):add(mus,t,bandnoise(0.05,7000,12000)*env(T(0.05),0.001,0.015),g)
def bass(t,f,g=0.25):
    n=T(0.28);tt=np.arange(n)/SR;add(mus,t,np.tanh(2*np.sin(2*np.pi*f*tt))*np.exp(-tt*6),g)
def beat(t0,t1,bpm=104,bl=(55,55,65.4,49)):
    b=60/bpm;t=t0;i=0
    while t<t1:
        if i%4 in (0,2):kick(t)
        hat(t+b/2);
        if i%2==0:bass(t,bl[(i//4)%4])
        t+=b;i+=1
def cash(t,g=0.35):
    for f,o in ((2600,0),(3400,0.06),(4200,0.12)):
        n=T(0.5);tt=np.arange(n)/SR;add(fx,t+o,np.sin(2*np.pi*f*tt)*np.exp(-tt*8),g*0.5)
    add(fx,t,bandnoise(0.12,2000,9000)*env(T(0.12),0.002,0.05),g*0.6)
def drill(t,d,g=0.1):
    n=T(d);tt=np.arange(n)/SR;add(fx,t,np.sign(np.sin(2*np.pi*180*tt))*(0.6+0.4*np.sin(2*np.pi*7*tt))*np.minimum(1,np.minimum(tt/0.05,(d-tt)/0.05)),g)
def swish(t,d=0.8,g=0.12):add(fx,t,bandnoise(d,1500,6000)*(0.5+0.5*np.sin(2*np.pi*4*np.arange(T(d))/SR)),g)
def ding(t,g=0.25):
    n=T(1.0);tt=np.arange(n)/SR;add(fx,t,(np.sin(2*np.pi*1568*tt)+0.5*np.sin(2*np.pi*2093*tt))*np.exp(-tt*4),g)
def buzz(t,g=0.2):
    n=T(0.35);tt=np.arange(n)/SR;add(fx,t,np.sign(np.sin(2*np.pi*110*tt))*np.exp(-tt*4),g)
END=LS(len(TIM))
if EPN==1:
    hit(0.02,0.5);cash(0.3);beat(0.0,LS(4))
    whoosh(LS(2)-0.2);whoosh(LS(3)-0.2)
    buzz(LS(4)+0.2);buzz(LS(4)+1.7);buzz(LS(4)+3.1);heartbeat(LS(4),LS(5),95,0.25)
    hit(LS(5)+1.5,0.4);cash(LS(5)+1.6)
    beat(LS(6),LS(8)+5,96,(49,49,55,41.2))
    for k in range(4):click(LS(6)+0.3+k*0.8,0.3)
    drill(LS(7)+0.1,1.4,0.06);swish(LS(7)+1.7,1.4);drill(LS(7)+3.3,1.0,0.08);ding(LS(7)+4.9)
    for k in range(5):swish(LS(8)+k*0.35,0.3,0.1)
    add(fx,LS(8)+1.9,bandnoise(0.2,3000,10000)*env(T(0.2),0.002,0.06),0.4)
    click(LS(8)+3.4,0.4)
    hit(LS(10)+1.0,0.4);cash(LS(10)+0.4,0.5)
    beat(LS(10),END+3,110,(55,65.4,73.4,49))
    whoosh(LS(12)-0.2);whoosh(LS(13)-0.2);whoosh(LS(14)-0.2)
    for k in range(10):buzz(LS(13)+5.5+k*0.25,0.05)
    ding(LS(14)+0.2,0.3)
if EPN==2:
    hit(0.02,0.5);ding(0.2);beat(0.0,LS(3),104,(55,55,65.4,49))
    whoosh(LS(2)-0.2);
    for k in range(6):kick(LS(3)+0.1+k*0.25,0.15)
    buzz(LS(3)+2.0);buzz(LS(3)+3.4);heartbeat(LS(3)+1.8,LS(4),95,0.25)
    hit(LS(4)+1.5,0.4);cash(LS(4)+1.6)
    swish(LS(5)+0.4,1.0,0.1);hit(LS(5)+1.6,0.7);heartbeat(LS(5)+1.6,LS(6),120,0.35)
    beat(LS(6),LS(9),96,(49,49,55,41.2))
    add(fx,LS(6),bandnoise(5.0,1500,9000)*(0.5+0.5*np.sign(np.sin(2*np.pi*9*np.arange(T(5.0))/SR))),0.05)
    for k in range(3):add(fx,LS(7)+0.3+k*0.6,bandnoise(0.5,2000,8000)*env(T(0.5),0.02,0.3),0.15)
    for k in range(4):swish(LS(7)+2.8+k*0.5,0.3,0.08)
    for k in range(4):swish(LS(8)+k*0.35,0.3,0.1)
    add(fx,LS(8)+1.5,bandnoise(0.2,3000,10000)*env(T(0.2),0.002,0.06),0.4);click(LS(8)+2.6,0.4)
    buzz(LS(9)+0.6,0.2)
    n=T(2.2);tt=np.arange(n)/SR;add(fx,LS(10)+0.2,lowpass(bandnoise(2.2,40,400),300)*(0.7+0.3*np.sin(2*np.pi*12*tt))*np.minimum(1,tt/0.3),0.5)
    ding(LS(10)+0.6)
    hit(LS(11)+1.4,0.4);cash(LS(11)+0.4,0.5)
    beat(LS(11),END+3,110,(55,65.4,73.4,49))
    whoosh(LS(12)-0.2);whoosh(LS(13)-0.2);whoosh(LS(14)-0.2)
    ding(LS(14)+0.2,0.3)
if EPN==3:
    hit(0.02,0.5);ding(0.2);beat(0.0,LS(3),104,(55,55,65.4,49))
    whoosh(LS(2)-0.2)
    n=T(2.0);tt=np.arange(n)/SR;add(fx,LS(2)+0.3,lowpass(bandnoise(2.0,40,500),300)*(0.7+0.3*np.sin(2*np.pi*14*tt))*np.minimum(1,tt/0.2)*np.minimum(1,(2-tt)/0.3),0.35)
    for k in range(5):add(fx,LS(3)+1.0+k*0.5,np.sin(2*np.pi*900*np.arange(T(0.12))/SR)*np.exp(-np.arange(T(0.12))/SR*40),0.12)
    hit(LS(3)+1.2,0.5);buzz(LS(3)+3.3);heartbeat(LS(3)+1,LS(4),95,0.25)
    hit(LS(4)+1.5,0.4);cash(LS(4)+1.6)
    beat(LS(5),LS(6),96,(49,49,55,41.2));click(LS(5)+0.3,0.4)
    for k in range(6):click(LS(5)+2.6+k*0.3,0.25)
    ding(LS(5)+4.4,0.25)
    n=T(1.5);tt=np.arange(n)/SR;add(fx,LS(6)+0.2,lowpass(bandnoise(1.5,40,400),300)*np.minimum(1,tt/0.3),0.4)
    for k in range(5):buzz(LS(6)+1.8+k*0.25,0.15)
    hit(LS(6)+1.8,0.7);heartbeat(LS(6)+1.8,LS(8),120,0.35);drone(LS(6),LS(8),0.12,rise=True)
    hit(LS(7)+0.4,0.5)
    beat(LS(8),LS(10),100,(55,55,65.4,49));click(LS(8)+0.3,0.3)
    for k in range(8):click(LS(8)+2.3+k*0.28,0.2)
    ding(LS(8)+4.8,0.3)
    for k in range(4):swish(LS(9)+k*0.35,0.3,0.1)
    add(fx,LS(9)+1.5,bandnoise(0.2,3000,10000)*env(T(0.2),0.002,0.06),0.4);click(LS(9)+2.6,0.4)
    swish(LS(10)+0.3,0.4,0.15);buzz(LS(10)+0.5,0.15)
    hit(LS(11)+0.4,0.4);beat(LS(11)+1.8,END+3,110,(55,65.4,73.4,49));cash(LS(11)+2.6,0.5)
    hit(LS(12)+0.3,0.4);cash(LS(12)+0.3,0.4)
    whoosh(LS(13)-0.2);whoosh(LS(14)-0.2);whoosh(LS(15)-0.2)
    for k in range(10):buzz(LS(13)+6+k*0.3,0.05)
    for k in range(4):click(LS(14)+5+k*0.15,0.2)
    ding(LS(15)+0.2,0.3)
if EPN==4:
    hit(0.02,0.5);ding(0.2);beat(0.0,LS(3),104,(55,55,65.4,49))
    whoosh(LS(2)-0.2);cash(LS(2)+0.5,0.3)
    for k in range(4):hit(LS(3)+0.6+k*1.25,0.35)
    heartbeat(LS(3),LS(5),95,0.25);buzz(LS(3)+1.5,0.3)
    hit(LS(4)+2.2,0.4)
    hit(LS(5)+1.5,0.4);cash(LS(5)+1.6)
    buzz(LS(6)+0.8,0.3);drone(LS(6),LS(7),0.12,rise=True)
    for k in range(6):click(LS(6)+3.3+k*0.25,0.2)
    ding(LS(6)+5.2,0.3)
    beat(LS(7),LS(10),100,(55,55,65.4,49));cash(LS(7)+4.0,0.4)
    ding(LS(8)+0.4,0.4);whoosh(LS(8)+2.3)
    for k in range(4):swish(LS(9)+k*0.4,0.3,0.1)
    add(fx,LS(9)+2.6,bandnoise(0.2,3000,10000)*env(T(0.2),0.002,0.06),0.4);click(LS(9)+5.1,0.4)
    hit(LS(11)+0.3,0.3);beat(LS(11)+2.2,END+3,110,(55,65.4,73.4,49));cash(LS(11)+2.8,0.5)
    hit(LS(12)+0.3,0.4);cash(LS(12)+0.3,0.4)
    whoosh(LS(13)-0.2);whoosh(LS(14)-0.2);whoosh(LS(15)-0.2)
    for k in range(10):buzz(LS(13)+5+k*0.3,0.05)
    for k in range(4):click(LS(14)+6+k*0.15,0.2)
    ding(LS(15)+0.2,0.3)
if EPN==5:
    hit(0.02,0.5);ding(0.2);beat(0.0,LS(3),108,(55,55,65.4,49))
    whoosh(LS(2)-0.2);cash(LS(2)+0.5,0.3)
    n=T(2.6);tt=np.arange(n)/SR;add(fx,LS(3)+0.2,lowpass(bandnoise(2.6,30,900),600)*(0.6+0.4*np.sin(2*np.pi*22*tt))*np.minimum(1,tt/0.1)*np.minimum(1,(2.6-tt)/0.4),0.6)
    hit(LS(3)+0.3,0.5);buzz(LS(3)+3.4,0.3)
    hit(LS(4)+0.6,0.4);heartbeat(LS(4),LS(5),95,0.2)
    hit(LS(5)+1.4,0.4);cash(LS(5)+1.5)
    beat(LS(6),LS(9),100,(49,49,55,41.2));click(LS(6)+0.8,0.4);cash(LS(6)+1.6,0.3)
    n=T(2.6);tt=np.arange(n)/SR;add(fx,LS(6)+3.6,lowpass(bandnoise(2.6,200,2000),1500)*np.minimum(1,tt/0.3)*np.minimum(1,(2.6-tt)/0.3),0.25)
    hit(LS(7)+0.9,0.4);click(LS(7)+1.0,0.3)
    for k in range(6):swish(LS(7)+2+k*0.35,0.25,0.08)
    add(fx,LS(7)+3.0,bandnoise(1.0,3000,9000)*env(T(1.0),0.05,0.3),0.2);cash(LS(7)+3.2,0.3)
    for k in range(3):cash(LS(8)+1.0+k*0.8,0.25)
    hit(LS(8)+3.2,0.4);ding(LS(8)+3.2,0.3)
    for k in range(4):swish(LS(9)+k*0.35,0.3,0.1)
    add(fx,LS(9)+1.4,bandnoise(0.2,3000,10000)*env(T(0.2),0.002,0.06),0.4);ding(LS(9)+1.7,0.3);click(LS(9)+3.3,0.4)
    hit(LS(11)+0.4,0.3);beat(LS(11)+2.2,END+3,110,(55,65.4,73.4,49));cash(LS(11)+2.6,0.5)
    hit(LS(12)+0.3,0.4);cash(LS(12)+0.3,0.4)
    whoosh(LS(13)-0.2);whoosh(LS(14)-0.2);whoosh(LS(15)-0.2)
    for k in range(4):hit(LS(13)+4.5+k*0.35,0.15)
    for k in range(12):click(LS(14)+6+k*0.12,0.2)
    ding(LS(15)+0.2,0.3)
if EPN==6:
    hit(0.02,0.5);ding(0.2);beat(0.0,LS(3),100,(55,55,65.4,49))
    whoosh(LS(2)-0.2);cash(LS(2)+0.5,0.3)
    n=T(1.2);tt=np.arange(n)/SR;add(fx,LS(3)+0.2,lowpass(bandnoise(1.2,2000,8000),5000)*np.exp(-tt*2),0.35);hit(LS(3)+1.2,0.6)
    n=T(2.6);tt=np.arange(n)/SR;add(fx,LS(3)+2.8,np.sin(2*np.pi*110*tt)*(0.6+0.4*np.sin(2*np.pi*30*tt))*np.minimum(1,tt/0.2)*np.minimum(1,(2.6-tt)/0.3),0.25)
    heartbeat(LS(3),LS(5),95,0.25);hit(LS(4)+0.5,0.4)
    hit(LS(5)+1.4,0.4);cash(LS(5)+1.5)
    buzz(LS(6)+0.6,0.3);drone(LS(6),LS(7),0.12,rise=True);hit(LS(6)+4.2,0.5)
    beat(LS(7),LS(10),96,(49,49,55,41.2))
    for k in range(8):add(fx,LS(7)+2.6+k*0.22,np.sin(2*np.pi*(600+k*90)*np.arange(T(0.08))/SR)*np.exp(-np.arange(T(0.08))/SR*50),0.12)
    hit(LS(7)+4.4,0.5);ding(LS(7)+4.5,0.3)
    cash(LS(8)+1.8,0.3);click(LS(8)+3.0,0.4);cash(LS(8)+3.4,0.25)
    for k in range(6):click(LS(8)+4.8+k*0.3,0.2)
    ding(LS(9)+0.6,0.4);for_=None
    for k in range(4):swish(LS(9)+3.2+k*0.35,0.3,0.1)
    add(fx,LS(10)+0.05,bandnoise(0.2,3000,10000)*env(T(0.2),0.002,0.06),0.4);click(LS(10)+2.6,0.4)
    swish(LS(11)+0.3,0.4,0.15);cash(LS(11)+0.6,0.2)
    for k in range(3):click(LS(12)+k*1.4,0.3)
    hit(LS(12)+5.0,0.3);beat(LS(12)+5.0,END+3,112,(55,65.4,73.4,49));cash(LS(12)+5.6,0.5)
    hit(LS(13)+0.3,0.4);cash(LS(13)+0.3,0.4);ding(LS(13)+1.6,0.4);ding(LS(13)+1.8,0.3)
    whoosh(LS(14)-0.2);whoosh(LS(15)-0.2);whoosh(LS(16)-0.2)
    for k in range(6):buzz(LS(14)+5.5+k*0.3,0.06)
    for k in range(3):click(LS(15)+6+k*0.2,0.2)
    ding(LS(16)+0.2,0.3)
if EPN==7:
    hit(0.02,0.5);ding(0.2);beat(0.0,LS(3),100,(55,55,65.4,49))
    whoosh(LS(2)-0.2);cash(LS(2)+0.5,0.3)
    n=T(2.6);tt=np.arange(n)/SR;add(fx,LS(3),lowpass(bandnoise(2.6,40,500),300)*(0.7+0.3*np.sin(2*np.pi*(10+tt*6)*tt))*np.minimum(1,tt/0.2)*np.minimum(1,(2.6-tt)/0.3),0.35)
    for k in range(2):click(LS(3)+1+k,0.4)
    hit(LS(3)+2.6,0.6);for_k=[buzz(LS(3)+2.7+k*0.3,0.2) for k in range(5)];heartbeat(LS(3)+2.6,LS(5),100,0.3)
    hit(LS(4)+2.4,0.4)
    hit(LS(5)+1.4,0.4);cash(LS(5)+1.5)
    buzz(LS(6)+0.6,0.3);drone(LS(6),LS(7),0.12,rise=True);hit(LS(6)+3.8,0.5)
    beat(LS(7),LS(11),96,(49,49,55,41.2))
    for k in range(10):add(fx,LS(7)+3.3+k*0.09,np.sin(2*np.pi*(3200+k*150)*np.arange(T(0.04))/SR)*np.exp(-np.arange(T(0.04))/SR*80),0.12)
    hit(LS(7)+3.4,0.4);swish(LS(8)+0.3,0.4,0.15)
    for k in range(14):add(fx,LS(8)+2.4+k*0.11,np.sin(2*np.pi*(3400+(k%3)*300)*np.arange(T(0.04))/SR)*np.exp(-np.arange(T(0.04))/SR*80),0.1)
    hit(LS(8)+2.6,0.5)
    n=T(1.5);tt=np.arange(n)/SR;add(fx,LS(9),bandnoise(1.5,2000,6000)*0.5*np.minimum(1,tt/0.1),0.15);cash(LS(9)+2.6,0.3)
    for k in range(4):click(LS(9)+3.0+k*0.45,0.4)
    ding(LS(9)+4.6,0.4)
    for k in range(4):swish(LS(10)+k*0.35,0.3,0.1)
    cash(LS(10)+0.6,0.25);click(LS(10)+2.4,0.3)
    add(fx,LS(11)+0.05,bandnoise(0.2,3000,10000)*env(T(0.2),0.002,0.06),0.4);click(LS(11)+3.0,0.4)
    swish(LS(12)+0.3,0.4,0.15);buzz(LS(12)+0.6,0.15)
    ding(LS(13)+0.8,0.4);hit(LS(13)+2.5,0.3);beat(LS(13)+2.5,END+3,114,(55,65.4,73.4,49));cash(LS(13)+3.0,0.5)
    hit(LS(14)+0.3,0.4);cash(LS(14)+0.3,0.4);ding(LS(14)+1.8,0.4);ding(LS(14)+2.0,0.3)
    whoosh(LS(15)-0.2);whoosh(LS(16)-0.2);whoosh(LS(17)-0.2)
    for k in range(5):swish(LS(15)+6+k*0.3,0.2,0.08)
    for k in range(4):hit(LS(16)+5+k*0.4,0.12)
    ding(LS(17)+0.2,0.3)
if EPN==8:
    hit(0.02,0.5);ding(0.2);beat(0.0,LS(3),100,(55,55,65.4,49))
    whoosh(LS(2)-0.2);cash(LS(2)+0.5,0.3)
    for k in range(6):add(fx,LS(3)+0.4+k*0.45,np.sin(2*np.pi*700*np.arange(T(0.1))/SR)*np.exp(-np.arange(T(0.1))/SR*30),0.12)
    hit(LS(3)+1.6,0.5);whoosh(LS(3)+3.4);buzz(LS(3)+4.4,0.3);heartbeat(LS(3)+1.6,LS(5),95,0.25)
    hit(LS(4)+0.6,0.4);hit(LS(4)+3.8,0.4)
    hit(LS(5)+1.2,0.4);cash(LS(5)+1.4)
    buzz(LS(6)+0.6,0.3);drone(LS(6),LS(7),0.12,rise=True);hit(LS(6)+2.6,0.5)
    beat(LS(7),LS(11),98,(49,49,55,41.2));swish(LS(7)+0.3,0.4,0.15);cash(LS(7)+1.6,0.3);ding(LS(7)+3.6,0.3)
    cash(LS(8)+1.6,0.3)
    for k in range(8):click(LS(9)+0.3+k*0.28,0.25)
    n=T(1.2);tt=np.arange(n)/SR;add(fx,LS(9)+2.7,bandnoise(1.2,800,3000)*np.minimum(1,tt/0.2)*0.4,0.15);ding(LS(9)+3.6,0.4)
    n=T(1.6);tt=np.arange(n)/SR;add(fx,LS(9)+4.2,lowpass(bandnoise(1.6,30,700),400)*(0.6+0.4*np.sin(2*np.pi*(18+tt*20)*tt))*np.minimum(1,tt/0.1)*np.minimum(1,(1.6-tt)/0.4),0.6)
    for k in range(4):swish(LS(10)+k*0.35,0.3,0.1)
    cash(LS(10)+0.8,0.25);add(fx,LS(10)+2.0,bandnoise(0.2,3000,10000)*env(T(0.2),0.002,0.06),0.4);click(LS(10)+4.3,0.4)
    swish(LS(11)+0.3,0.4,0.15);buzz(LS(11)+0.5,0.15)
    swish(LS(12)+0.2,0.4,0.12);hit(LS(12)+3.7,0.3);beat(LS(12)+3.7,END+3,116,(55,65.4,73.4,49));cash(LS(12)+4.2,0.5)
    hit(LS(13)+0.3,0.5);cash(LS(13)+0.3,0.4);ding(LS(13)+2.0,0.4);ding(LS(13)+2.2,0.35);ding(LS(13)+2.4,0.3)
    whoosh(LS(14)-0.2);whoosh(LS(15)-0.2);whoosh(LS(16)-0.2)
    for k in range(3):click(LS(14)+5.5+k*0.4,0.2)
    for k in range(4):hit(LS(15)+6+k*0.77,0.15)
    ding(LS(16)+0.2,0.3)
if EPN==9:
    hit(0.02,0.5);ding(0.2);beat(0.0,LS(3),102,(55,55,65.4,49))
    whoosh(LS(2)-0.2);cash(LS(2)+0.5,0.3)
    hit(LS(3)+0.85,0.8);buzz(LS(3)+0.9,0.3);swish(LS(3)+2.9,0.4,0.15)
    for k in range(4):swish(LS(3)+3.2+k*0.15,0.2,0.08)
    hit(LS(3)+3.4,0.5)
    for k in range(6):click(LS(4)+0.2+k*0.15,0.25)
    for k in range(3):ding(LS(4)+0.5+k*0.6,0.2)
    hit(LS(4)+2.4,0.6);heartbeat(LS(4)+2.4,LS(6),100,0.3)
    hit(LS(5)+2.4,0.4);cash(LS(5)+2.6)
    buzz(LS(6)+0.5,0.3);ding(LS(6)+3.5,0.4)
    beat(LS(7),LS(10),98,(49,49,55,41.2));cash(LS(7)+2.6,0.3)
    for k in range(6):click(LS(8)+k*0.7,0.5);
    ding(LS(8)+3.0,0.4)
    swish(LS(9)+0.3,0.4,0.15);ding(LS(9)+0.6,0.35)
    for k in range(5):click(LS(9)+3.6+k*0.18,0.3)
    cash(LS(9)+4.6,0.3)
    n=T(3.4);tt=np.arange(n)/SR;add(fx,LS(10),lowpass(bandnoise(3.4,40,800),500)*(0.6+0.4*np.sin(2*np.pi*(20+tt*15)*tt))*np.minimum(1,tt/0.2)*np.minimum(1,(3.4-tt)/0.5),0.4)
    add(fx,LS(10)+3.6,bandnoise(0.2,3000,10000)*env(T(0.2),0.002,0.06),0.4);click(LS(10)+5.5,0.4)
    swish(LS(11)+0.3,0.4,0.15)
    hit(LS(12)+0.3,0.4);beat(LS(12)+0.4,END+3,116,(55,65.4,73.4,49));cash(LS(12)+0.8,0.5);ding(LS(12)+1.6,0.3)
    hit(LS(13)+0.3,0.5);cash(LS(13)+0.3,0.4)
    whoosh(LS(14)-0.2);whoosh(LS(15)-0.2);whoosh(LS(16)-0.2)
    for k in range(6):buzz(LS(14)+6+k*0.3,0.06)
    for k in range(5):buzz(LS(15)+6.5+k*0.25,0.08)
    ding(LS(16)+0.2,0.3)
if EPN==10:
    hit(0.02,0.5);ding(0.2);beat(0.0,LS(3),104,(55,55,65.4,49))
    for k in range(10):click(2.6+k*0.12,0.25)
    whoosh(LS(2)-0.2);cash(LS(2)+0.5,0.3)
    for k in range(4):ding(LS(2)+1.6+k*0.5,0.15)
    for k in range(10):hit(LS(3)+k*0.5,0.25)
    hit(LS(3)+1.6,0.4);buzz(LS(3)+2.2,0.3)
    hit(LS(4)+0.5,0.5);heartbeat(LS(4),LS(5),110,0.3)
    hit(LS(5)+1.4,0.4);cash(LS(5)+1.6);swish(LS(5)+2.6,0.4,0.15)
    n=T(5);tt=np.arange(n)/SR;add(fx,LS(6),lowpass(bandnoise(5,30,700),400)*(0.6+0.4*np.sin(2*np.pi*22*tt))*np.minimum(1,tt/0.2)*np.minimum(1,(5-tt)/0.4),0.3)
    for k in range(8):add(fx,LS(6)+0.5+k*0.55,np.sin(2*np.pi*(900-k*60)*np.arange(T(0.12))/SR)*np.exp(-np.arange(T(0.12))/SR*25),0.1)
    cash(LS(6)+5.2,0.3);buzz(LS(6)+4.6,0.2)
    beat(LS(7),LS(10),98,(49,49,55,41.2))
    for k in range(6):buzz(LS(7)+2.2+k*0.35,0.12)
    swish(LS(8)+0.6,0.5,0.2);hit(LS(8)+2.6,0.6);for_=[click(LS(8)+0.8+k*0.3,0.3) for k in range(5)];ding(LS(8)+2.9,0.3)
    cash(LS(9)+2.6,0.3);ding(LS(9)+4.0,0.4);ding(LS(9)+4.2,0.3)
    n=T(2.2);tt=np.arange(n)/SR;add(fx,LS(10),lowpass(bandnoise(2.2,30,900),600)*(0.6+0.4*np.sin(2*np.pi*(18+tt*25)*tt))*np.minimum(1,tt/0.1)*np.minimum(1,(2.2-tt)/0.4),0.6)
    for k in range(8):add(fx,LS(10)+1.8+k*0.3,np.sin(2*np.pi*(700 if k%2 else 950)*np.arange(T(0.28))/SR)*0.6,0.15)
    hit(LS(10)+3,0.5)
    for k in range(4):swish(LS(11)+k*0.3,0.3,0.1)
    add(fx,LS(11)+0.05,bandnoise(0.2,3000,10000)*env(T(0.2),0.002,0.06),0.4);click(LS(11)+2.0,0.4)
    swish(LS(12)+0.3,0.4,0.15);hit(LS(12)+2.6,0.4);ding(LS(12)+2.8,0.3);cash(LS(12)+4.5,0.3)
    for k in range(20):click(LS(13)+0.6+k*0.15,0.15)
    hit(LS(13)+2.4,0.3);beat(LS(13)+3.0,END+3,118,(55,65.4,73.4,49));cash(LS(13)+3.4,0.5)
    hit(LS(14)+0.3,0.5);cash(LS(14)+0.3,0.4);ding(LS(14)+2.0,0.4);ding(LS(14)+2.2,0.35);ding(LS(14)+2.4,0.3)
    whoosh(LS(15)-0.2);whoosh(LS(16)-0.2);whoosh(LS(17)-0.2)
    for k in range(4):swish(LS(15)+6+k*0.4,0.2,0.08)
    for k in range(3):cash(LS(16)+6.5+k*0.3,0.15)
    ding(LS(17)+0.2,0.3)
if EPN==11:
    hit(0.02,0.6);cash(0.1,0.3);beat(0.0,LS(3),104,(55,55,65.4,49))
    hit(2.0,0.8);buzz(2.1,0.4);hit(2.35,0.5)
    ding(LS(2)+0.1,0.3);cash(LS(2)+1.6,0.4)
    ding(LS(3)+0.6,0.3);hit(LS(3)+2.2,0.5);swish(LS(3)+2.3,0.3,0.12)
    hit(LS(4)+0.1,0.5);ding(LS(4)+1.3,0.25)
    hit(LS(5)+1.2,0.5);buzz(LS(5)+3.0,0.3);hit(LS(5)+3.0,0.4)
    beat(LS(6),LS(9),98,(49,49,55,41.2));whoosh(LS(6));ding(LS(6)+0.5,0.3)
    add(fx,LS(7)+0.3,bandnoise(2.2,2000,9000)*env(T(2.2),0.05,0.6),0.25)
    hit(LS(7)+2.6,0.3);buzz(LS(7)+3.0,0.2)
    cash(LS(8)+1.4,0.3);ding(LS(8)+3.0,0.3)
    for k in range(6):click(LS(9)+0.4+k*0.45,0.2)
    ding(LS(9)+2.6,0.4);ding(LS(9)+2.8,0.35)
    for k in range(5):
        for j in range(3):add(fx,LS(10)+2.0+k*0.25+j*0.08,np.sin(2*np.pi*(950 if j%2 else 700)*np.arange(T(0.06))/SR)*0.6,0.08)
    hit(LS(10)+3.6,0.4)
    beat(LS(11),END+3,118,(55,65.4,73.4,49));ding(LS(11)+1.0,0.4);cash(LS(11)+2.6,0.5)
    hit(LS(12)+0.3,0.5);cash(LS(12)+0.3,0.4);ding(LS(12)+2.0,0.4)
    whoosh(LS(13)-0.2);whoosh(LS(14)-0.2);whoosh(LS(15)-0.2)
if EPN==12:
    hit(0.02,0.6);buzz(0.1,0.3);beat(0.0,LS(2),100,(49,49,55,41.2))
    for k in range(6):
        for j in range(2):add(fx,2.6+k*0.5+j*0.12,np.sin(2*np.pi*(440 if j else 480)*np.arange(T(0.1))/SR)*0.6,0.07)
    ding(LS(2)+0.1,0.3);cash(LS(2)+1.6,0.4);hit(LS(2)+3.4,0.3)
    beat(LS(3),LS(9),104,(55,55,65.4,49))
    for a in (0.9,2.4,3.5):swish(LS(3)+a,0.3,0.12)
    ding(LS(4)+1.6,0.25);cash(LS(4)+4.6,0.3)
    cash(LS(5)+1.4,0.3);ding(LS(5)+3.2,0.3)
    whoosh(LS(6)+0.3);hit(LS(6)+1.8,0.3);buzz(LS(6)+3.6,0.25);cash(LS(6)+5.6,0.3)
    for a in (0.0,0.9,1.8):
        n=T(0.6);tt=np.arange(n)/SR;add(fx,LS(7)+a,lowpass(bandnoise(0.6,30,500),300)*(0.6+0.4*np.sin(2*np.pi*14*tt))*np.minimum(1,(0.6-tt)/0.2),0.4)
    hit(LS(7)+2.0,0.5);ding(LS(7)+2.1,0.4)
    ding(LS(8)+0.8,0.3);cash(LS(8)+2.8,0.5)
    ding(LS(9)+0.2,0.3)
    for k in range(5):
        for j in range(3):add(fx,LS(9)+1.9+k*0.6+j*0.09,np.sin(2*np.pi*(1300 if j%2 else 1050)*np.arange(T(0.07))/SR)*0.6,0.09)
    hit(LS(10),0.7);heartbeat(LS(10),LS(12),80,0.35);buzz(LS(10)+3.6,0.3);hit(LS(10)+5.0,0.5)
    hit(LS(11)+1.4,0.4);ding(LS(11)+5.6,0.2)
    hit(LS(12)+0.3,0.4);hit(LS(12)+4.4,0.7);buzz(LS(12)+4.5,0.4)
    beat(LS(13),END+3,112,(55,65.4,73.4,49))
    whoosh(LS(13)-0.2);whoosh(LS(14)-0.2);whoosh(LS(15)-0.2)
if EPN==13:
    hit(0.02,0.7);ding(0.05,0.4);ding(0.25,0.35);ding(0.45,0.3);beat(0.0,LS(2),104,(55,55,65.4,49))
    n=T(3);tt=np.arange(n)/SR;add(fx,0.0,np.sin(2*np.pi*660*tt)*np.sin(2*np.pi*3*tt)**2*np.exp(-tt*0.8),0.12)
    hit(1.5,0.5);cash(1.6,0.4)
    ding(LS(2)+0.1,0.3);hit(LS(2)+2.0,0.3)
    beat(LS(3),LS(7),100,(49,49,55,41.2));cash(LS(3)+1.6,0.3);ding(LS(3)+3.8,0.3)
    for k in range(4):
        for j in range(3):add(fx,LS(4)+0.1+k*0.45+j*0.09,np.sin(2*np.pi*(1300 if j%2 else 1050)*np.arange(T(0.07))/SR)*0.6,0.09)
    hit(LS(4)+0.6,0.5)
    hit(LS(5)+1.0,0.8);buzz(LS(5)+1.05,0.4);cash(LS(5)+3.6,0.3)
    ding(LS(6)+0.3,0.3);ding(LS(6)+2.2,0.25)
    beat(LS(7),LS(9),96,(49,49,55,41.2));cash(LS(7)+1.6,0.3);hit(LS(7)+4.2,0.5)
    n=T(2);tt=np.arange(n)/SR;add(fx,LS(7)+4.2,np.sin(2*np.pi*(400+tt*300)*tt)*np.exp(-tt*1.2),0.12)
    for k in range(4):ding(LS(8)+0.3+k*0.35,0.35)
    hit(LS(8)+1.8,0.7);cash(LS(8)+1.9,0.5)
    for k in range(4):
        for j in range(3):add(fx,LS(9)+k*0.45+j*0.09,np.sin(2*np.pi*(1300 if j%2 else 1050)*np.arange(T(0.07))/SR)*0.6,0.08)
    hit(LS(9)+2.0,0.4);buzz(LS(9)+2.05,0.3)
    beat(LS(10),END+3,118,(55,65.4,73.4,49));cash(LS(10)+1.4,0.4);whoosh(LS(10)+2.6);cash(LS(10)+4.2,0.4)
    ding(LS(11)+1.0,0.4);cash(LS(11)+3.6,0.4)
    hit(LS(12)+0.2,0.5);cash(LS(12)+0.3,0.5);ding(LS(12)+1.8,0.4);ding(LS(12)+2.0,0.35)
    whoosh(LS(13)-0.2);whoosh(LS(14)-0.2);whoosh(LS(15)-0.2)
if EPN==14:
    hit(0.02,0.7);ding(0.05,0.35);beat(0.0,LS(2),100,(49,49,55,41.2))
    n=T(4);tt=np.arange(n)/SR;add(fx,0.0,np.sin(2*np.pi*(220+tt*40)*tt)*0.5*np.minimum(1,tt/0.3),0.08)
    hit(3.6,0.4);ding(3.7,0.3)
    ding(LS(2)+0.1,0.3);cash(LS(2)+1.4,0.4);whoosh(LS(2)+3.8);hit(LS(2)+3.9,0.5)
    beat(LS(3),LS(5),112,(55,55,65.4,49))
    for a in (0.2,4.6):swish(LS(3)+a,0.5,0.2);hit(LS(3)+a+0.4,0.4)
    buzz(LS(3)+1.0,0.3);cash(LS(3)+2.4,0.3);buzz(LS(3)+5.8,0.3);ding(LS(3)+7.4,0.35)
    for a in (0.1,3.5):swish(LS(4)+a,0.5,0.2);hit(LS(4)+a+0.4,0.4)
    ding(LS(4)+1.3,0.4);ding(LS(4)+4.3,0.3)
    n=T(2.5);tt=np.arange(n)/SR;add(fx,LS(4)+5.6,np.sin(2*np.pi*(300+tt*200)*tt)*np.minimum(1,tt/0.5),0.1)
    ding(LS(5)+0.4,0.3);swish(LS(5)+1.8,0.6,0.25);hit(LS(5)+2.2,0.8);for_=[ding(LS(5)+2.3+k*0.2,0.35) for k in range(4)];cash(LS(5)+3.6,0.4)
    beat(LS(6),LS(7),118,(55,65.4,73.4,49));cash(LS(6)+1.0,0.4);cash(LS(6)+3.0,0.4);ding(LS(6)+3.6,0.3)
    for k in range(4):
        for j in range(3):add(fx,LS(7)+0.1+k*0.45+j*0.09,np.sin(2*np.pi*(1300 if j%2 else 1050)*np.arange(T(0.07))/SR)*0.6,0.09)
    hit(LS(7),0.6)
    for k in range(12):add(fx,LS(8)+k*0.5,np.sin(2*np.pi*(700 if k%2 else 950)*np.arange(T(0.45))/SR)*0.5,0.08)
    hit(LS(8)+1.2,0.4);hit(LS(8)+3.8,0.7);buzz(LS(8)+3.85,0.4)
    hit(LS(9)+0.2,0.6);buzz(LS(9)+0.25,0.3);heartbeat(LS(9),LS(10),80,0.3)
    beat(LS(10),END+3,118,(55,65.4,73.4,49));ding(LS(10)+0.2,0.2);cash(LS(10)+2.6,0.5)
    hit(LS(11)+0.2,0.5);cash(LS(11)+0.3,0.5);ding(LS(11)+2.6,0.4);ding(LS(11)+2.8,0.35)
    whoosh(LS(12)-0.2);whoosh(LS(13)-0.2);whoosh(LS(14)-0.2)
if EPN==15:
    hit(0.02,0.9);buzz(0.05,0.4);beat(0.0,LS(2),100,(49,49,55,41.2))
    for k in range(6):add(fx,0.1+k*0.07,bandnoise(0.05,400,3000)*env(T(0.05),0.002,0.03),0.2)
    hit(2.6,0.3);ding(2.8,0.3)
    ding(LS(2)+0.1,0.3);cash(LS(2)+1.2,0.4)
    beat(LS(3),LS(3)+4.7,104,(55,55,65.4,49));ding(LS(3)+0.6,0.25);hit(LS(3)+2.6,0.3)
    for a in (4.9,5.3):hit(LS(3)+a,0.35)
    hit(LS(3)+5.9,1.0);buzz(LS(3)+5.95,0.5)
    for k in range(10):add(fx,LS(3)+6.0+k*0.04,bandnoise(0.05,300,2500)*env(T(0.05),0.002,0.03),0.15)
    beat(LS(4),LS(7),98,(49,49,55,41.2));ding(LS(4)+1.4,0.3);cash(LS(4)+3.4,0.3)
    buzz(LS(5)+0.2,0.3)
    for a in (1.4,2.2,3.0):ding(LS(5)+a,0.3)
    n=T(5);tt=np.arange(n)/SR;add(fx,LS(6),bandnoise(5,2000,9000)*(0.5+0.5*np.sin(2*np.pi*7*tt))*np.minimum(1,tt/0.2)*np.minimum(1,(5-tt)/0.3),0.12)
    cash(LS(6)+2.6,0.3);ding(LS(6)+4.2,0.3)
    ding(LS(7)+0.4,0.3);hit(LS(7)+3.0,0.6)
    n=T(2.5);tt=np.arange(n)/SR;add(fx,LS(7)+3.0,lowpass(bandnoise(2.5,30,700),300)*(0.6+0.4*np.sin(2*np.pi*9*tt))*np.minimum(1,(2.5-tt)/0.4),0.5)
    cash(LS(8)+0.8,0.3);ding(LS(8)+3.4,0.3)
    beat(LS(9),END+3,118,(55,65.4,73.4,49));click(LS(9)+0.3,0.3)
    cash(LS(10)+2.0,0.5);ding(LS(10)+3.8,0.4)
    whoosh(LS(11)+0.8);ding(LS(11)+0.2,0.3)
    hit(LS(12)+0.2,0.5);cash(LS(12)+0.3,0.4);hit(LS(12)+3.0,0.4)
    whoosh(LS(13)-0.2);whoosh(LS(14)-0.2);whoosh(LS(15)-0.2)
if EPN==16:
    def sirenfx(t,d=2.0,g=0.12):
        n=T(d);tt=np.arange(n)/SR;f=900+350*np.sin(2*np.pi*1.6*tt);ph=2*np.pi*np.cumsum(f)/SR
        add(fx,t,np.sign(np.sin(ph))*0.5*np.minimum(1,np.minimum(tt/0.1,(d-tt)/0.2+1e-9)),g)
    hit(0.02,0.9);buzz(0.05,0.4);sirenfx(0.3,3.0,0.10)
    beat(0.0,LS(2),100,(49,49,55,41.2))
    hit(3.3,0.5);ding(5.7,0.2)
    ding(LS(2)+0.1,0.3)
    beat(LS(3),LS(5),98,(55,55,65.4,49));sirenfx(LS(3)+2.6,1.6,0.10);cash(LS(3)+3.0,0.4)
    click(LS(4)+2.4,0.3);ding(LS(4)+3.2,0.25);ding(LS(4)+4.0,0.25);ding(LS(4)+4.8,0.25);cash(LS(4)+3.0,0.3)
    sirenfx(LS(5)+0.2,5.0,0.14);whoosh(LS(5)+1.0)
    beat(LS(6),LS(7),92,(49,49,55,41.2));sirenfx(LS(6)+0.2,2.4,0.08);hit(LS(6)+3.2,0.4)
    cash(LS(7)+0.8,0.3);click(LS(7)+1.8,0.4);click(LS(7)+2.2,0.4);whoosh(LS(7)+3.0,0.2)
    for k in range(6):ding(LS(8)+0.3+k*0.9,0.12)
    beat(LS(9),END+3,112,(55,65.4,73.4,49));ding(LS(9)+2.6,0.3)
    ding(LS(10)+0.4,0.3);whoosh(LS(10)+1.4)
    for a in (1.0,2.3,3.6,4.9):ding(LS(11)+a,0.3);click(LS(11)+a-0.1,0.25)
    cash(LS(11)+6.2,0.3)
    cash(LS(12)+0.8,0.3);cash(LS(12)+3.0,0.5);sirenfx(LS(12)+4.4,0.9,0.10);ding(LS(12)+3.2,0.4)
    hit(LS(13)+0.2,0.5);cash(LS(13)+0.3,0.4)
    whoosh(LS(14)-0.2);whoosh(LS(15)-0.2);whoosh(LS(16)-0.2)
if EPN==17:
    def bellfx(t,g=0.2):
        for k in range(6):add(fx,t+k*0.09,np.sin(2*np.pi*1900*np.arange(T(0.5))/SR)*np.exp(-np.arange(T(0.5))/SR*7),g)
    hit(0.02,0.9);buzz(0.05,0.4);bellfx(0.5,0.12)
    beat(0.0,LS(2),100,(49,49,55,41.2));hit(3.3,0.5);ding(5.4,0.2)
    ding(LS(2)+0.1,0.3)
    beat(LS(3),LS(5),98,(55,55,65.4,49));bellfx(LS(3)+2.8,0.25);cash(LS(3)+3.0,0.4)
    for a in (2.2,3.0,3.8,4.6):click(LS(4)+a,0.3);ding(LS(4)+a+0.05,0.2)
    cash(LS(4)+3.0,0.3)
    bellfx(LS(5)+2.6,0.3);whoosh(LS(5)+3.0)
    hit(LS(6)+0.3,0.4);cash(LS(7)+0.8,0.3);ding(LS(7)+1.8,0.25)
    beat(LS(8),END+3,112,(55,65.4,73.4,49));ding(LS(8)+2.8,0.3)
    for k in range(5):click(LS(9)+0.5+k*0.9,0.2)
    cash(LS(10)+0.6,0.4);ding(LS(11)+0.3,0.2)
    cash(LS(12)+2.4,0.5);ding(LS(12)+2.6,0.4);ding(LS(12)+3.4,0.3)
    hit(LS(13)+0.2,0.5);cash(LS(13)+0.3,0.4)
    whoosh(LS(14)-0.2);whoosh(LS(15)-0.2);whoosh(LS(16)-0.2)
if EPN==18:
    def knock(t,n=4,g=0.35):
        for k in range(n):add(fx,t+k*0.28,np.sin(2*np.pi*140*np.arange(T(0.15))/SR)*np.exp(-np.arange(T(0.15))/SR*25),g)
    hit(0.02,0.9);buzz(0.05,0.4);knock(0.4,5)
    beat(0.0,LS(2),92,(49,49,55,41.2));hit(3.3,0.5);knock(3.6,6,0.3)
    ding(LS(2)+0.1,0.3);hit(LS(2)+2.8,0.4)
    beat(LS(3),LS(5),90,(55,55,65.4,49));cash(LS(3)+3.0,0.4);ding(LS(3)+3.8,0.2)
    for a in (2.2,3.2,4.2):click(LS(4)+a,0.3);ding(LS(4)+a+0.05,0.2)
    cash(LS(4)+3.0,0.3)
    hit(LS(5)+2.8,0.3);buzz(LS(6)+0.3,0.3);whoosh(LS(7)+0.6,0.25);cash(LS(7)+1.0,0.3)
    beat(LS(8),END+3,112,(55,65.4,73.4,49));ding(LS(8)+2.4,0.3)
    for k in range(6):hit(LS(9)+0.4+k*0.7,0.25,60)
    cash(LS(10)+0.6,0.5);ding(LS(10)+0.8,0.3)
    knock(LS(11)+0.0,3,0.3);ding(LS(11)+3.0,0.3)
    hit(LS(12)+0.2,0.5);cash(LS(12)+0.3,0.3)
    whoosh(LS(13)-0.2);whoosh(LS(14)-0.2);whoosh(LS(15)-0.2)
if EPN==19:
    def ringfx(t,n=4,g=0.2):
        for k in range(n):
            for j in range(2):add(fx,t+k*0.5+j*0.12,np.sin(2*np.pi*(880 if j else 1040)*np.arange(T(0.1))/SR)*np.exp(-np.arange(T(0.1))/SR*14),g)
    hit(0.02,0.8);ringfx(0.3,5,0.2)
    beat(0.0,LS(2),96,(49,49,55,41.2));ding(3.7,0.2)
    beat(LS(2),LS(4),100,(55,55,65.4,49));cash(LS(2)+0.5,0.3)
    ringfx(LS(4)+0.2,3,0.18);ringfx(LS(6)+0.2,2,0.18);ringfx(LS(8)+0.2,2,0.18)
    beat(LS(4),END+3,106,(55,65.4,73.4,49))
    hit(LS(5)+0.3,0.4);ding(LS(5)+2.6,0.3);ding(LS(7)+2.4,0.3);cash(LS(9)+0.5,0.4)
    hit(LS(10)+0.4,0.5);ding(LS(11)+0.4,0.25);cash(LS(12)+0.5,0.3);ding(LS(12)+2.4,0.25)
    whoosh(LS(13)-0.2);whoosh(LS(14)-0.2);whoosh(LS(15)-0.2)
if EPN==20:
    hit(0.02,0.8)
    beat(0.0,LS(2),100,(55,55,65.4,49));ding(2.0,0.2)
    beat(LS(2),LS(5),104,(55,65.4,73.4,49));cash(LS(2)+2.6,0.4);ding(LS(3)+3.0,0.3);buzz(LS(4)+0.3,0.25)
    beat(LS(5),LS(9),108,(65.4,73.4,82.4,55));hit(LS(5)+2.6,0.4);cash(LS(6)+0.8,0.3);whoosh(LS(6)+0.3)
    ding(LS(7)+0.4,0.25);buzz(LS(8)+0.2,0.35)
    hit(LS(9)+0.3,0.5);beat(LS(9),LS(12),100,(49,49,55,41.2));ding(LS(10)+2.2,0.3)
    beat(LS(11)-0.1,LS(13),112,(65.4,82.4,98,73.4));cash(LS(11)+2.5,0.5);ding(LS(11)+2.9,0.3);ding(LS(12)+1.0,0.25)
    whoosh(LS(13)-0.2);whoosh(LS(14)-0.2);whoosh(LS(15)-0.2)
    beat(LS(13),END+3,100,(55,55,65.4,49))
if EPN==21:
    hit(0.02,0.9);buzz(0.1,0.3)
    beat(0.0,LS(2),92,(49,49,55,41.2));ding(LS(2)-0.2,0.25)
    beat(LS(2),LS(5),100,(55,65.4,73.4,49));cash(LS(4)+0.8,0.4);cash(LS(4)+2.6,0.3)
    beat(LS(5),LS(7),96,(49,49,55,41.2));hit(LS(5)+0.3,0.6);buzz(LS(5)+0.2,0.3)
    beat(LS(7),LS(11),108,(65.4,73.4,82.4,55));whoosh(LS(7)+0.3);ding(LS(8)+0.4,0.3)
    cash(LS(10)+0.8,0.55);ding(LS(10)+1.0,0.35);hit(LS(9)+0.3,0.4)
    beat(LS(11),LS(13),104,(55,65.4,73.4,49));ding(LS(12)+0.5,0.25)
    whoosh(LS(13)-0.2);whoosh(LS(14)-0.2);whoosh(LS(15)-0.2)
    beat(LS(13),END+3,100,(55,55,65.4,49))
if EPN==22:
    hit(0.02,0.9);buzz(0.3,0.2)
    beat(0.0,LS(3),90,(49,49,55,41.2));ding(LS(2)+1.0,0.15)
    beat(LS(3),LS(5),96,(55,55,65.4,49));cash(LS(3)+1.6,0.3);hit(LS(4)+0.2,0.4)
    hit(LS(5)+0.2,0.7);beat(LS(5),LS(8),108,(65.4,73.4,82.4,55));ding(LS(6)+0.4,0.3);ding(LS(7)+0.4,0.3)
    cash(LS(8)+0.8,0.55);ding(LS(8)+1.0,0.35)
    beat(LS(8),LS(11),104,(65.4,82.4,98,73.4));buzz(LS(9)+0.3,0.3);ding(LS(10)+0.5,0.3)
    whoosh(LS(11)-0.2);whoosh(LS(12)-0.2)
    beat(LS(11),END+3,100,(55,55,65.4,49))
if EPN==23:
    def ringfx(t,n=4,g=0.2):
        for k in range(n):
            for j in range(2):add(fx,t+k*0.5+j*0.12,np.sin(2*np.pi*(880 if j else 1040)*np.arange(T(0.1))/SR)*np.exp(-np.arange(T(0.1))/SR*14),g)
    hit(0.02,0.9);ringfx(5.2,5,0.2)
    beat(0.0,LS(3),96,(49,49,55,41.2));ding(LS(2)+0.5,0.25)
    beat(LS(3),LS(6),102,(55,65.4,73.4,49));cash(LS(3)+1.6,0.4);cash(LS(3)+3.2,0.3);hit(LS(4)+0.3,0.4)
    beat(LS(6),LS(9),98,(49,49,55,41.2));hit(LS(6)+0.3,0.6);buzz(LS(7)+0.3,0.3);buzz(LS(7)+2.6,0.3)
    beat(LS(9),LS(10),112,(65.4,73.4,82.4,55));ding(LS(9)+2.4,0.3);ding(LS(9)+4.4,0.3)
    hit(LS(10)+0.2,0.8);beat(LS(10),LS(11),92,(49,49,55,41.2))
    whoosh(LS(11)-0.2);whoosh(LS(12)-0.2);whoosh(LS(13)-0.2)
    beat(LS(11),END+3,100,(55,55,65.4,49))
if EPN==24:
    def ringfx(t,n=4,g=0.2):
        for k in range(n):
            for j in range(2):add(fx,t+k*0.5+j*0.12,np.sin(2*np.pi*(880 if j else 1040)*np.arange(T(0.1))/SR)*np.exp(-np.arange(T(0.1))/SR*14),g)
    hit(0.02,0.9);ringfx(5.2,4,0.18)
    beat(0.0,LS(3),98,(49,49,55,41.2));cash(LS(2)+3.0,0.5);ding(LS(2)+3.1,0.3)
    beat(LS(3),LS(6),104,(55,65.4,73.4,49));hit(LS(3)+0.3,0.5);ding(LS(4)+1.0,0.25)
    beat(LS(6),LS(8),108,(65.4,73.4,82.4,55));buzz(LS(6)+0.3,0.2);cash(LS(7)+1.0,0.3);ding(LS(7)+3.0,0.3)
    ringfx(LS(8)+0.2,2,0.18);beat(LS(8),LS(10),100,(55,55,65.4,49))
    beat(LS(10),LS(11),90,(49,49,55,41.2));hit(LS(10)+3.5,0.8)
    whoosh(LS(11)-0.2);whoosh(LS(12)-0.2);whoosh(LS(13)-0.2)
    beat(LS(11),END+3,100,(55,55,65.4,49))
if EPN==26:
    hit(0.25,0.9);whoosh(0.0)
    beat(0.0,LS(3),104,(55,55,65.4,49));hit(LS(2)+0.1,0.4);buzz(LS(2)+0.2,0.15)
    beat(LS(3),LS(5),100,(49,55,65.4,49));whoosh(LS(3)+1.1);ding(LS(4)+0.2,0.2)
    beat(LS(5),LS(7),108,(65.4,73.4,82.4,55));hit(LS(5)+3.6,0.7);click(LS(5)+1.6)
    hit(LS(7)+0.1,0.6);buzz(LS(7)+0.1,0.2)
    beat(LS(8),LS(9),112,(65.4,82.4,98,73.4));cash(LS(8)+1.0,0.6);ding(LS(8)+1.1,0.3)
    beat(LS(9),END+3,100,(55,55,65.4,49));whoosh(LS(9)-0.2)
if EPN==27:
    hit(0.2,0.9);whoosh(0.0)
    beat(0.0,LS(3),90,(49,49,55,41.2));hit(LS(2)+0.2,0.3)
    beat(LS(3),LS(5),108,(55,65.4,73.4,49));whoosh(LS(3)+0.1)
    cash(LS(4)+2.5,0.4);hit(LS(5)+3.4,0.8);buzz(LS(5)+3.4,0.25)
    beat(LS(5),LS(7),112,(65.4,82.4,98,73.4));cash(LS(5)+2.5,0.3);cash(LS(6)+2.0,0.6);ding(LS(6)+2.1,0.3)
    beat(LS(7),END+3,104,(55,65.4,73.4,49));whoosh(LS(8)-0.2)
endphrase(END+0.3)

# ========== СВЕДЕНИЕ ==========
import subprocess
voice_mp3, out = sys.argv[1], sys.argv[2]
raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', voice_mp3, '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'])
voice = np.frombuffer(raw, dtype=np.int16).astype(np.float64) / 32768
v = np.zeros_like(mus)
v[: min(len(v), len(voice))] = voice[: len(v)]
# ducking музыки под голос
envv = np.convolve(np.abs(v), np.ones(4410) / 4410, mode='same')
duck = 1 - 0.6 * np.clip(envv / 0.05, 0, 1)
music = mus / (np.abs(mus).max() + 1e-9) * 0.35 * duck
effects = fx / (np.abs(fx).max() + 1e-9) * 0.45
mix = v * 1.0 + music + effects
mix = np.tanh(mix * 1.1) / np.tanh(1.1)
st = np.stack([mix, mix], 1)
with wave.open(out, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(st, -1, 1) * 32767).astype(np.int16).tobytes())
print('ok', len(mix) / SR)
