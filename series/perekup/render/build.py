# python3 build.py N  -> render/epN/scene.html, subs.js, ../NN_seriya_N_subtitry.srt
import json, os, re, sys
D=os.path.dirname(os.path.abspath(__file__)); ep=int(sys.argv[1]); E=f"{D}/ep{ep}"
head=open(f"{D}/core/_head.html").read(); tail=open(f"{D}/core/_tail.html").read()
tim=json.load(open(f"{E}/timing.json")); TOTAL=round(tim[-1][0]+tim[-1][1]+float(__import__('os').environ.get('PAD','2.6')),2)
KEY=json.load(open(f"{D}/keywords.json"))[str(ep)]
js=f"const L={json.dumps([[a,b] for a,b,_,_ in tim])};const TOTAL_={TOTAL};\n"+"const ln=i=>i<=1?0:L[i-1][0],le=i=>L[i-1][0]+L[i-1][1];\nfunction seq(arr){arr.forEach((x,k)=>S(x[0],k<arr.length-1?arr[k+1][0]:TOTAL_,x[1]))}\n"
sc=open(f"{D}/engine_base.js").read()+"\n"+open(f"{D}/engine.js").read()+"\n"+open(f"{D}/engine_hd.js").read()+"\n"+open(f"{D}/rig.js").read()+"\n"+js+open(f"{E}/scenes.js").read()
tail=tail.replace("window.TOTAL=58.2;",f"window.TOTAL={TOTAL};")
open(f"{E}/scene.html","w").write(head+sc+tail)
def chunks(text):
    out=[]
    for sent in re.findall(r'[^.!?…]+[.!?…]*',text):
        sent=sent.strip()
        if not sent: continue
        parts=re.split(r'(?<=[,—:])\s+',sent) if len(sent)>24 else [sent]
        for p in parts:
            words=p.split();cur=''
            for w in words:
                if len(cur)+len(w)+1>24 and cur: out.append(cur);cur=w
                else: cur=(cur+' '+w).strip()
            if cur: out.append(cur)
    return out
def emph(c):
    for k in KEY: c=re.sub(r'(?<![А-Яа-яЁё])'+re.escape(k)+r'(?![а-яё])',k.upper(),c)
    return c
subs=[]
for (s,d,text,v) in tim:
    cs=chunks(text);tot=sum(len(c)+6 for c in cs);t=s
    for c in cs:
        e=t+d*(len(c)+6)/tot;subs.append({"s":round(t,3),"e":round(e,3),"text":emph(c),"v":v});t=e
open(f"{E}/subs.js","w").write("const SUBS="+json.dumps(subs,ensure_ascii=False)+";")
def ts(x):
    ms=int(round(x*1000));return f"00:{ms//60000:02d}:{ms//1000%60:02d},{ms%1000:03d}"
open(f"{D}/../{ep:02d}_seriya_{ep}_subtitry.srt","w").write("\n".join(f"{i}\n{ts(x['s'])} --> {ts(x['e'])}\n{x['text']}\n" for i,x in enumerate(subs,1)))
print("ep",ep,"TOTAL",TOTAL,"subs",len(subs))
