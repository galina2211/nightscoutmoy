import json, os, re
D=os.path.dirname(os.path.abspath(__file__));R=f"{D}/../render"
head=open(f"{D}/core/_head.html").read()
tim=json.load(open(f"{D}/timing.json"));TOTAL=round(tim[-1][0]+tim[-1][1]+8.5,2)
T={};TE={}
for s,d,_,v,tag in tim:
    if tag:T[tag]=s;TE[tag]=round(s+d,3)
js="const T="+json.dumps(T)+";const TE="+json.dumps(TE)+";const TOTAL_="+str(TOTAL)+";\nfunction shots(a){a.forEach((x,k)=>S(x[0],k<a.length-1?a[k+1][0]:TOTAL_,(t,g)=>x[1](t,g,x[0])))}\n"
sc=open(f"{R}/engine_hd.js").read()+"\n"+open(f"{D}/engine_yt.js").read()+"\n"+js+"\n".join(open(f"{D}/{f}").read() for f in sorted(os.listdir(D)) if f.startswith("scenes") and f.endswith(".js"))
tail="window.TOTAL="+str(TOTAL)+";\n"
html=head.replace("window.TOTAL=60;",f"window.TOTAL={TOTAL};").replace("window.draw=function(t){",sc+"\nwindow.draw=function(t){",1)
open(f"{D}/scene.html","w").write(html)
def chunks(text,mx=42):
    out=[]
    for sent in re.findall(r'[^.!?…]+[.!?…]*',text):
        sent=sent.strip()
        if not sent:continue
        parts=re.split(r'(?<=[,:;—])\s+',sent) if len(sent)>mx else [sent]
        for p in parts:
            cur=''
            for w in p.split():
                if len(cur)+len(w)+1>mx and cur:out.append(cur);cur=w
                else:cur=(cur+' '+w).strip()
            if cur:out.append(cur)
    return out
subs=[]
for s,d,text,v,tag in tim:
    cs=chunks(text);tot=sum(len(c)+5 for c in cs);t=s
    for c in cs:
        e=t+d*(len(c)+5)/tot;subs.append({"s":round(t,3),"e":round(e,3),"text":c,"v":v});t=e
open(f"{D}/subs.js","w").write("const SUBS="+json.dumps(subs,ensure_ascii=False)+";")
def ts(x):
    ms=int(round(x*1000));return f"{ms//3600000:02d}:{ms//60000%60:02d}:{ms//1000%60:02d},{ms%1000:03d}"
open(f"{D}/subtitles_en.srt","w").write("\n".join(f"{i}\n{ts(x['s'])} --> {ts(x['e'])}\n{x['text']}\n" for i,x in enumerate(subs,1)))
print("TOTAL",TOTAL,"subs",len(subs))
