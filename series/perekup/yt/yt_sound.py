"""Music + SFX for Flip from $0 EP1. python3 yt_sound.py voice.mp3 out.wav"""
import sys, wave, json, os, subprocess, numpy as np
D=os.path.dirname(os.path.abspath(__file__))
TIM=json.load(open(f'{D}/timing.json'));SR=44100
T={};TE={}
for s,d,_,v,tag in TIM:
    if tag:T[tag]=s;TE[tag]=s+d
TOTAL=round(TIM[-1][0]+TIM[-1][1]+8.5,2)
rng=np.random.default_rng(11)
mus=np.zeros(int(SR*TOTAL));fx=np.zeros(int(SR*TOTAL))
ix=lambda t:int(t*SR)
def add(buf,start,sig,g=1.0):
    i=ix(start);j=min(len(buf),i+len(sig))
    if i<0:sig=sig[-i:];i=0
    if j>i:buf[i:j]+=sig[:j-i]*g
def env(n,a=.005,r=.3):
    t=np.arange(n)/SR;return np.minimum(1,t/max(a,1e-4))*np.exp(-t/r)
def bn(dur,lo,hi):
    n=ix(dur);sp=np.fft.rfft(rng.standard_normal(n));f=np.fft.rfftfreq(n,1/SR);sp[(f<lo)|(f>hi)]=0
    y=np.fft.irfft(sp,n);return y/(np.abs(y).max()+1e-9)
def sine(f,dur,a=.005,r=.3):
    n=ix(dur);t=np.arange(n)/SR;return np.sin(2*np.pi*f*t)*env(n,a,r)
# ---- sfx ----
def hit(t,g=.5,f=46):add(fx,t,sine(f,1.2,.004,.4),g)
def whoosh(t,g=.2,d=.5):add(fx,t,bn(d,400,6000)*np.hanning(ix(d)),g)
def crack(t,g=.6):
    for k in range(6):add(fx,t+k*.04+rng.random()*.02,bn(.07,800,9000)*env(ix(.07),.001,.02),g)
    hit(t+.03,.6,58)
def click(t,g=.3):add(fx,t,bn(.05,1500,8000)*env(ix(.05),.001,.015),g)
def ding(t,g=.25,f=1568):add(fx,t,(sine(f,1.0,.002,.25)+.5*sine(f*1.5,1.0,.002,.18)),g)
def buzz(t,g=.25,d=.4):
    n=ix(d);tt=np.arange(n)/SR;add(fx,t,np.sign(np.sin(2*np.pi*110*tt))*np.exp(-tt*4),g)
def cash(t,g=.35):
    for f,o in((2600,0),(3400,.06),(4200,.12)):add(fx,t+o,sine(f,.5,.001,.12),g*.5)
    add(fx,t,bn(.12,2000,9000)*env(ix(.12),.002,.05),g*.6)
def stamp_(t,g=.5):hit(t,g,70);add(fx,t,bn(.1,200,2000)*env(ix(.1),.001,.03),g*.5)
def pop(t,g=.3):add(fx,t,sine(520,.18,.002,.05)+sine(780,.18,.002,.05),g)
def ping(t,g=.25):ding(t,g,1319)
def sweep(t,d,f0,f1,g=.25):
    n=ix(d);tt=np.arange(n)/SR;ph=2*np.pi*np.cumsum(np.linspace(f0,f1,n))/SR;add(fx,t,np.sin(ph)*np.minimum(1,np.minimum(tt/.05,(d-tt)/.1+1e-9)),g)
def rumble(t0,t1,g=.15,f=55,lfo=7):
    n=ix(t1-t0);tt=np.arange(n)/SR;s=(np.sin(2*np.pi*f*tt)+.6*np.sin(2*np.pi*f*2*tt)+.3*np.sin(2*np.pi*f*3.01*tt))*(.7+.3*np.sin(2*np.pi*lfo*tt))
    s*=np.minimum(1,np.minimum(tt/.3,(t1-t0-tt)/.3+1e-9));add(fx,t0,s,g)
def rain(t0,t1,g=.08):
    n=ix(t1-t0);tt=np.arange(n)/SR;add(fx,t0,bn(t1-t0,2500,9000)*np.minimum(1,np.minimum(tt/.8,(t1-t0-tt)/.8+1e-9)),g)
def engstart(t,d=2.6,g=.4):
    n=ix(d);tt=np.arange(n)/SR;f=np.where(tt<1.0,35+90*tt,125-40*(tt-1.0)/(d-1.0)+0*tt)
    ph=2*np.pi*np.cumsum(f)/SR;s=(np.sin(ph)+.5*np.sin(2*ph)+.25*np.sin(3*ph))*(.6+.4*np.sin(2*np.pi*14*tt));s=np.tanh(2*s)*np.minimum(1,(d-tt)/.5);add(fx,t,s,g)
def sparkles(t0,t1,g=.1):
    t=t0
    while t<t1:ding(t,g,2093+rng.integers(0,4)*220);t+=.18+rng.random()*.15
def thunder(t,g=.4):add(fx,t,bn(1.8,30,300)*np.exp(-np.arange(ix(1.8))/SR*1.8),g)
# ---- music (calm, adaptive) ----
NOTE=lambda m:440*2**((m-69)/12)
def felt(t,f,g=.1,d=2.2):
    n=ix(d);tt=np.arange(n)/SR
    s=(np.sin(2*np.pi*f*tt)+.25*np.sin(2*np.pi*2*f*tt)*np.exp(-tt*3)+.08*np.sin(2*np.pi*3*f*tt)*np.exp(-tt*5))*np.exp(-tt*1.6)
    s*=np.minimum(1,tt/.012);add(mus,t,s,g)
def padS(t,fs,d,g=.05,att=1.6):
    n=ix(d);tt=np.arange(n)/SR;s=0
    for f in fs:
        for det in(0.997,1.0,1.003):s=s+np.sin(2*np.pi*f*det*tt)+.15*np.sin(2*np.pi*2*f*det*tt)
    add(mus,t,s*np.minimum(1,np.minimum(tt/att,(d-tt)/att+1e-9))/ (len(fs)*3),g*3)
def sub(t,f,d,g=.1):
    n=ix(d);tt=np.arange(n)/SR;add(mus,t,np.sin(2*np.pi*f*tt)*np.minimum(1,np.minimum(tt/1.2,(d-tt)/1.2+1e-9)),g)
def brush(t,g=.025):add(mus,t,bn(.12,4000,10000)*env(ix(.12),.01,.04),g)
def sk(t,g=.12):
    n=ix(.35);tt=np.arange(n)/SR;add(mus,t,np.sin(2*np.pi*(45+40*np.exp(-tt*30))*tt)*np.exp(-tt*8),g)
# chord progressions as midi triads (root first)
PR={'calm':[(57,[60,64,67]),(53,[57,60,65]),(48,[55,60,64]),(55,[59,62,67])],      # Am-ish/F/C/G lo-fi
    'sad':[(57,[57,60,64]),(53,[53,57,60]),(50,[53,57,62]),(52,[52,56,59])],
    'tense':[(45,[57,60,63]),(45,[57,60,63]),(43,[55,58,62]),(44,[56,59,62])],
    'triumph':[(48,[60,64,67]),(55,[59,62,67]),(57,[60,64,69]),(53,[60,65,69])]}
def music(t0,t1,mood,bpm=72,g=1.0):
    b=60/bpm;t=t0;i=0;prog=PR[mood]
    while t<t1-.01:
        bar=(i//4)%4;root,ch=prog[bar];fs=[NOTE(m) for m in ch]
        rem=t1-t
        if i%4==0:
            padS(t,fs,min(4*b+.8,rem),.05*g)
            sub(t,NOTE(root-12),min(4*b+.5,rem),.07*g)
        if mood=='calm':
            if i%2==0:felt(t,fs[(i//2)%3]*2,.07*g)
            if i%4==2:felt(t+b/2,fs[2]*2,.05*g)
            brush(t+b/2,.02*g)
        elif mood=='sad':
            if i%4 in(0,3):felt(t,fs[2]*2 if i%4==0 else fs[1]*2,.06*g,3)
        elif mood=='tense':
            if i%2==0:sk(t,.10*g)
            if i%4==1:felt(t,NOTE(root+12),.04*g,1.2)
            brush(t+b/2,.015*g)
        elif mood=='triumph':
            if i%2==0:sk(t,.12*g)
            for k in range(4):felt(t+k*b/4,fs[k%3]*2,.055*g,1.5)
            brush(t+b/2,.03*g);brush(t,.02*g)
        t+=b;i+=1
SEC=[(0,T['rewind'],'tense',70,.9),(T['rewind'],T['d1']-.2,'calm',74,1),(T['d1']-.2,T['humble'],'calm',78,1),(T['humble'],T['boom'],'tense',66,.9),(T['boom'],T['end2'],'tense',70,.9),
 (T['end2'],T['d3'],'sad',60,1),(T['d3'],T['end3'],'calm',76,1),(T['end3'],T['total'],'triumph',92,1),(T['total'],T['choice'],'calm',74,.9),(T['choice'],T['cta'],'tense',72,.8),(T['cta'],TOTAL,'calm',80,1)]
for a,b,m,bp,g in SEC:music(a,b,m,bp,g)
# echo / space on the music bed
_d=int(.43*SR);_e=mus.copy()
for k,gg in((1,.4),(2,.22),(3,.1)):_e[k*_d:]+=mus[:-k*_d]*gg
mus=_e
# ---- sfx cues ----
crack(T['hook']+.35);sweep(T['hook']+.4,1.4,900,200,.1);whoosh(T['rewind']-.05,.3,.9);sweep(T['rewind'],1.6,1800,300,.12)
for tg in('d1','d2','d3'):whoosh(T[tg]+.1,.25);stamp_(T[tg]+.45,.3)
hit(T['pick'],.4);whoosh(T['pick']-.1)
for tg in('chk1','chk2','chk3','chk4'):ding(T[tg]+.3,.25);whoosh(T[tg]-.05,.15,.3)
buzz(T['code']+.2,.25);click(T['neg1'],.3);pop(T['neg2'],.4);cash(T['sold1']+.9,.45);ding(T['sold1']+1.0,.3)
for k in range(3):ding(T['detail']+.8+k*1.1,.18,1568+k*200)
click(T['photo']+0.3,.5);click(T['photo']+1.6,.5)
for k in range(5):ping(T['ping']+k*.35,.2)
pop(T['mia'],.3);cash(T['mia3']+.6,.4)
for k in range(4):cash(T['end1']+.1+k*.35,.35)
ding(T['end1']+.2,.35);sparkles(T['end1'],T['end1']+4,.08)
sweep(T['humble']+1.0,.9,1200,150,.15);hit(T['humble']+1.9,.7,45);crack(T['humble']+1.9,.4)
ding(T['f150']+.2,.2);
for k in range(int((TE['tick']-T['tick'])/.36)):click(T['tick']+k*.36,.22)
rumble(T['drive'],T['boom']+.4,.12,60);crack(T['boom']+.45,.8);sweep(T['boom']+.5,1.2,900,150,.1)
buzz(T['end2']+.4,.3,.6);thunder(T['end2']+.3);rain(T['end2'],T['d3'],.09);rumble(T['end2']+1.2,T['end2']+5.2,.1,48)
cash(T['hank']+4.5,.3)
pop(T['sell'],.3)
for k in range(3):ping(T['d3']+.5+k*.9,.2)
cash(T['offer']+1.6,.3);ding(T['take']+.8,.3)
click(T['key']+.2,.4);
for k in range(6):click(T['click']+k*.22,.4)
engstart(T['started']+.05,2.8,.45);hit(T['started']+.05,.3,40);sparkles(T['secret']+1.0,T['secret']+4,.07)
ding(T['ster1']+3,.25);click(T['wait']+.3,.3)
for k in range(8):click(T['wait']+k*.7,.15)
ping(T['second']+.5,.3);ping(T['second']+1.3,.3);cash(T['ster2']+1.2,.5);ding(T['ster2']+1.2,.3)
for k in range(8):cash(T['end3']+.1+k*.3,.35)
for k,f in enumerate((523,659,784,1046,1319)):ding(T['end3']+.2+k*.12,.3,f)
sparkles(T['end3'],T['end3']+5,.08)
for k in range(3):click(T['ledger']+.4+k*.8,.3)
stamp_(T['ledger2']+5.2,.5);ding(T['ledger2']+5.4,.3);whoosh(T['choice']-.1)
engstart(T['optA']+.2,2.2,.3);rumble(T['optA']+2.4,T['optA']+4.6,.12,70,12);buzz(T['optA2']+.3,.25);buzz(T['optA2']+1.6,.2)
ding(T['optB']+.4,.25);ding(T['optB2']+1.3,.15,880);hit(T['vs']+.2,.4)
for k in range(3):pop(T['cta']+.8+k*1.0,.3)
ding(T['cta2']+.3,.3);ding(T['sub']+.5,.3);ding(T['sub']+1.0,.25,1319)
# ---- mix ----
voice_mp3,out=sys.argv[1],sys.argv[2]
raw=subprocess.check_output(['ffmpeg','-v','error','-i',voice_mp3,'-f','s16le','-ac','1','-ar',str(SR),'-'])
voice=np.frombuffer(raw,dtype=np.int16).astype(np.float64)/32768
v=np.zeros_like(mus);v[:min(len(v),len(voice))]=voice[:len(v)]
envv=np.convolve(np.abs(v),np.ones(4410)/4410,mode='same');duck=1-.7*np.clip(envv/.05,0,1)
music_=mus/(np.abs(mus).max()+1e-9)*.20*duck;eff=fx/(np.abs(fx).max()+1e-9)*.5
mix=v*1.0+music_+eff;mix=np.tanh(mix*1.1)/np.tanh(1.1);st=np.stack([mix,mix],1)
with wave.open(out,'wb') as w:
    w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(st,-1,1)*32767).astype(np.int16).tobytes())
print('ok',len(mix)/SR)
