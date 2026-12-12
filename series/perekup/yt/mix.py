import hashlib, json, subprocess, os, sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from script import EP1
from numwords import spoken
D=os.path.dirname(os.path.abspath(__file__));C_="/tmp/claude-0/s/409969616839/scratchpad/yt1";DST=f"{D}/voice";os.makedirs(DST,exist_ok=True)
def dur(p):return float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",p]))
GAP={"boom":1.2,"end1":2.6,"end2":2.6,"end3":3.6,"key":1.0,"click":0.7,"started":1.3,"hook":0.25,"rewind":0.9,"humble":1.2,"quit":1.0,"sub":0.5,"d1":0.4,"d2":0.4,"d3":0.7,"choice":0.5,"pick":0.9,"drive":0.3}
files=[];starts=[];t=0.4
for i,(v,txt,tag) in enumerate(EP1,1):
  src=f"{C_}/{hashlib.md5((v+spoken(txt)).encode()).hexdigest()[:10]}_{v}.mp3";out=f"{DST}/{i:03d}.wav"
  subprocess.run(["ffmpeg","-y","-v","error","-i",src,"-af","highpass=f=80,equalizer=f=140:t=q:w=1:g=2.5,equalizer=f=3500:t=q:w=1.2:g=1.5,equalizer=f=7500:t=q:w=2:g=-3,acompressor=threshold=-20dB:ratio=2.5:attack=15:release=150,silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse","-ar","44100","-ac","1",out],check=True)
  d=dur(out);starts.append([round(t,3),round(d,3),txt,v,tag]);files.append(out)
  t+=d+GAP.get(tag,0.32)
inputs=[];filt=[]
for k,(f,s) in enumerate(zip(files,starts)):
  inputs+=["-i",f];filt.append(f"[{k}]adelay={int(s[0]*1000)}[a{k}]")
filt.append("".join(f"[a{k}]" for k in range(len(files)))+f"amix=inputs={len(files)}:normalize=0,loudnorm=I=-16:TP=-1.5[o]")
subprocess.run(["ffmpeg","-y","-v","error",*inputs,"-filter_complex",";".join(filt),"-map","[o]","-ar","44100","-b:a","192k",f"{DST}/voice_full.mp3"],check=True)
json.dump(starts,open(f"{D}/timing.json","w"),ensure_ascii=False)
print("total",round(t,1),"s")
