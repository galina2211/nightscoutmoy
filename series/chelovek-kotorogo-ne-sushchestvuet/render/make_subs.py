import json, re, os
D=os.path.dirname(os.path.abspath(__file__))
starts=json.load(open(f"{D}/timing.json"))
srt=open(f"{D}/../01_seriya_1_subtitry.srt").read().strip().split("\n\n")
def sec(x):
    h,m,r=x.split(':');s,ms=r.split(',');return int(h)*3600+int(m)*60+int(s)+int(ms)/1000
out=[]
for b in srt:
    l=b.split("\n");a,e=l[1].split(" --> ");s=sec(a);v='N'
    for (st,d,_,vv) in starts:
        if st-0.01<=s<st+d+0.01: v=vv
    out.append({"s":s,"e":sec(e),"text":" ".join(l[2:]),"v":v})
open(f"{D}/subs.js","w").write("const SUBS="+json.dumps(out,ensure_ascii=False)+";")
print(len(out))
