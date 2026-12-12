import json, subprocess, os, sys
sys.path.insert(0,os.path.dirname(__file__)); from lines import EP
BASE="/home/user/nightscoutmoy/series/perekup"
def dur(p): return float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",p]))
C="highpass=f=70,acompressor=threshold=-18dB:ratio=3"
def pitch(r):return f"asetrate={int(44100*r)},aresample=44100,atempo={1/r:.4f}"
AF={"GSELL":pitch(0.86)+","+C,"BLOG":C,"COP":pitch(0.92)+","+C,"SLBUY":C,"COLL":pitch(0.88)+","+C,"MIKH":pitch(0.9)+","+C,"RENTER":C,"GOSHA":pitch(0.93)+","+C,"LADY":C,"SELLER":pitch(0.92)+","+C,"BUYER":C,"SELLER2":pitch(0.94)+","+C,"BUYER2":C,"MECH":pitch(0.96)+","+C,"MOMBUY":C,"TUNER":C,"GIRLBUY":C,"GRANNY":pitch(0.9)+","+C,"N":C,"MOM":"highpass=f=90,acompressor=threshold=-18dB:ratio=3","OLD":pitch(0.9)+","+C,
 "LI":pitch(0.95)+","+C,"HR":pitch(1.05)+","+C,"MAN":pitch(0.86)+","+C+",volume=1.1","PAK":pitch(0.93)+","+C}
PHONE="highpass=f=300,lowpass=f=3400,acompressor=threshold=-20dB:ratio=4,volume=1.2"
NAMES={"GSELL":"prodavets_gelika","BLOG":"bloger","COP":"politseyskiy","SLBUY":"pokupatel_sl","COLL":"kollektsioner","MIKH":"mikhalych","RENTER":"arendator_danya","GOSHA":"gosha","LADY":"pokupatelnitsa","SELLER":"prodavets","BUYER":"pokupatel","SELLER2":"prodavets","BUYER2":"pokupatel","MECH":"mekhanik","MOMBUY":"pokupatelnitsa","TUNER":"tyuner","GIRLBUY":"pokupatelnitsa","GRANNY":"babushka","N":"rasskazchik","MOM":"mama","OLD":"starushka","LI":"broker_li","HR":"he_rin","MAN":"politseyskiy","PAK":"gospodin_pak"}
for ep,segs in [(k,v) for k,v in EP.items() if len(sys.argv)<2 or str(k) in sys.argv[1:]]:
  C_=f"/tmp/claude-0/s/409969616839/scratchpad/pk/ep{ep}";DST=f"{BASE}/ozvuchka_seriya_{ep}";os.makedirs(DST,exist_ok=True)
  files=[];starts=[];t=0.0
  for i,(v,txt) in enumerate(segs,1):
    nm=NAMES[v]+("_ohrannik" if v=="MAN" and ep==5 else "")
    out=f"{DST}/{i:02d}_{nm}.wav"
    af=PHONE if (v=="MOM" and ep==6) else AF[v]
    if ep>=12: af+=",atempo="+("1.13" if ep>=14 else "1.08")
    subprocess.run(["ffmpeg","-y","-v","error","-i",f"{C_}/{i:02d}_{v}.mp3","-af",af,"-ar","44100","-ac","1",out],check=True)
    d=dur(out);starts.append((round(t,3),round(d,3),txt,v));files.append(out)
    gap=0.5 if i==len(segs)-1 else 0.35
    if txt.endswith("…") or txt.endswith(":"):gap=0.25
    if (ep,i)==(15,3): gap=17.05-(t+d)
    t=t+d+gap
  inputs=[];filt=[]
  for k,(f,(s,d,_,_)) in enumerate(zip(files,starts)):
    inputs+=["-i",f];filt.append(f"[{k}]adelay={int(s*1000)}[a{k}]")
  filt.append("".join(f"[a{k}]" for k in range(len(files)))+f"amix=inputs={len(files)}:normalize=0,loudnorm=I=-16:TP=-1.5[o]")
  full=f"{DST}/00_ozvuchka_seriya_{ep}_polnaya.mp3"
  subprocess.run(["ffmpeg","-y","-v","error",*inputs,"-filter_complex",";".join(filt),"-map","[o]","-ar","44100","-b:a","192k",full],check=True)
  os.makedirs(f"{BASE}/render/ep{ep}",exist_ok=True)
  json.dump(starts,open(f"{BASE}/render/ep{ep}/timing.json","w"),ensure_ascii=False)
  print("ep",ep,"total",round(dur(full),2),[round(s,1) for s,_,_,_ in starts])
