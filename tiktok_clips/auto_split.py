import json,sys
d=json.load(open(sys.argv[1])); keep=json.load(open(sys.argv[2])); out=sys.argv[3]
w=[x for x in d['words'] if x['type']=='word']
total=sum(b-a for a,b in keep)
def c2s(c):  # content time -> source
    for a,b in keep:
        if c<=b-a: return a+c
        c-=b-a
    return keep[-1][1]
def s2c(s):
    acc=0
    for a,b in keep:
        if s<a: return None
        if s<=b: return acc+s-a
        acc+=b-a
    return None
# candidate boundaries: gaps between words inside a keep segment
cands=[]
for i in range(1,len(w)):
    g0,g1=w[i-1]['end'],w[i]['start']
    c=s2c(w[i-1]['end']); c2=s2c(w[i]['start'])
    if c is None or c2 is None or c2-c<0: continue
    if c2-c>g1-g0+0.01: continue  # crosses a cut
    sent=w[i-1]['text'].rstrip()[-1:] in '.?!…'
    cands.append((c, c2, g1-g0, sent, g0, g1))
N=round(total/300); target=total/N
print('total',total/60,'N',N)
bounds=[0.0]; prev=0.0
for k in range(1,N):
    t=prev+target if k>1 else target
    t=k*target
    best=max([x for x in cands if t-35<=x[0]<=t+35], key=lambda x:(x[3], x[2]))
    bounds.append((best[4]+best[5])/2)  # source time midpoint of gap
    prev=best[0]
# map to pieces in source time
parts=[]; srcb=[0.0]+bounds[1:]+[keep[-1][1]]
for k in range(N):
    s0,s1=srcb[k],srcb[k+1]
    pcs=[[max(a,s0),min(b,s1)] for a,b in keep if min(b,s1)>max(a,s0)]
    pcs=[[round(a,3),round(b,3)] for a,b in pcs]
    parts.append({'label':f'ЧАСТЬ {k+1}','pieces':pcs})
    print(k+1, round(sum(b-a for a,b in pcs)/60,2), pcs[0][0], pcs[-1][1])
json.dump(parts,open(out,'w'),ensure_ascii=False,indent=1)
