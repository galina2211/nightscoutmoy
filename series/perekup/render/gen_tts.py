import json, urllib.request, os, sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from lines import EP
V={"GSELL":"iP95p4xoKVk53GoZ742B","BLOG":"TxGEqnHWrfWFTfGW9XjX","COP":"onwK4e9ZLuTAKqWW03F9","SLBUY":"bIHbv24MWmeRgasZH58o","COLL":"nPczCjzI2devNBz1zQrb","MIKH":"2EiwWnXFnvU5JabPnv8n","RENTER":"TX3LPaxmHKxFdv7VOQHJ","GOSHA":"N2lVS1w4EtoT3dr4eOWO","LADY":"EXAVITQu4vr4xnSDxMaL","N":"JBFqnCBsd6RMkjVDRZzb","SELLER":"cjVigY5qzO86Huf0OWal","BUYER":"IKne3meq5aSn9XLyUdCD","SELLER2":"IKne3meq5aSn9XLyUdCD","BUYER2":"cjVigY5qzO86Huf0OWal","MECH":"cjVigY5qzO86Huf0OWal","MOMBUY":"XrExE9yKIg1WjnnlVkGX","TUNER":"IKne3meq5aSn9XLyUdCD","GIRLBUY":"pFZP5JQG7iQjIQuC4Bku","GRANNY":"pFZP5JQG7iQjIQuC4Bku"}
def st(s,sty,sp):return {"stability":s,"similarity_boost":0.8,"style":sty,"use_speaker_boost":True,"speed":sp}
SET={"GSELL":st(.5,.7,1.0),"BLOG":st(.5,.7,1.1),"COP":st(.5,.3,1.0),"SLBUY":st(.5,.6,1.0),"COLL":st(.45,.55,0.95),"MIKH":st(.45,.6,0.95),"RENTER":st(.3,.6,1.1),"GOSHA":st(.3,.75,1.0),"LADY":st(.35,.65,1.05),"N":st(.4,.45,1.1),"SELLER":st(.3,.65,1.05),"BUYER":st(.35,.55,1.0),"SELLER2":st(.3,.6,1.0),"BUYER2":st(.35,.6,1.05),"MECH":st(.4,.55,1.05),"MOMBUY":st(.4,.5,1.0),"TUNER":st(.25,.8,1.1),"GIRLBUY":st(.4,.55,1.0),"GRANNY":st(.3,.7,0.92)}
for ep,segs in [(k,v) for k,v in EP.items() if len(sys.argv)<2 or str(k) in sys.argv[1:]]:
  d=f"/tmp/claude-0/s/409969616839/scratchpad/pk/ep{ep}";os.makedirs(d,exist_ok=True)
  for i,(v,t) in enumerate(segs,1):
    p=f"{d}/{i:02d}_{v}.mp3"
    if os.path.exists(p):continue
    vs=dict(SET[v])
    if ep>=13: vs["stability"]=0.5;body=json.dumps({"text":t,"model_id":"eleven_v3","language_code":"ru","voice_settings":vs}).encode()
    else: body=json.dumps({"text":t,"model_id":"eleven_multilingual_v2","voice_settings":vs}).encode()
    req=urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{V[v]}?output_format=mp3_44100_128",data=body,headers={"xi-api-key":"proxy-injected","Content-Type":"application/json"})
    data=urllib.request.urlopen(req).read();open(p,"wb").write(data)
  print("ep",ep,"ok")
