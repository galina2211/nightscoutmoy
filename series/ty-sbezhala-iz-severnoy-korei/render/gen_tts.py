import json, urllib.request, os, sys
sys.path.insert(0,os.path.dirname(__file__)); from lines import EP
G="JBFqnCBsd6RMkjVDRZzb";SO="XrExE9yKIg1WjnnlVkGX";NI="pFZP5JQG7iQjIQuC4Bku"
V={"N":G,"MAN":G,"PAK":G,"MOM":NI,"OLD":NI,"LI":SO,"HR":SO}
def st(s,sim,sty,sp):return {"stability":s,"similarity_boost":sim,"style":sty,"use_speaker_boost":True,"speed":sp}
SET={"N":st(.45,.8,.35,.95),"MAN":st(.35,.8,.6,1.0),"PAK":st(.6,.8,.3,.92),"MOM":st(.4,.8,.55,.88),
 "OLD":st(.55,.8,.4,.85),"LI":st(.35,.8,.55,.95),"HR":st(.35,.8,.6,1.0)}
for ep,segs in EP.items():
  d=f"/tmp/claude-0/s/409969616839/scratchpad/kr/ep{ep}";os.makedirs(d,exist_ok=True)
  for i,(v,t) in enumerate(segs,1):
    p=f"{d}/{i:02d}_{v}.mp3"
    if os.path.exists(p):continue
    body=json.dumps({"text":t,"model_id":"eleven_multilingual_v2","voice_settings":SET[v]}).encode()
    req=urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{V[v]}?output_format=mp3_44100_128",data=body,headers={"xi-api-key":"proxy-injected","Content-Type":"application/json"})
    open(p,"wb").write(urllib.request.urlopen(req).read())
  print("ep",ep,"ok",flush=True)
