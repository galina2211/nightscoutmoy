import hashlib, json, urllib.request, os, sys, time
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from script import EP1
from numwords import spoken
V={"N":"nPczCjzI2devNBz1zQrb","DAVE":"iP95p4xoKVk53GoZ742B","MIA":"EXAVITQu4vr4xnSDxMaL","TONY":"pNInz6obpgDQGcFmaJgB","RICK":"cjVigY5qzO86Huf0OWal","HANK":"bIHbv24MWmeRgasZH58o","BETTY":"XrExE9yKIg1WjnnlVkGX","STER":"onwK4e9ZLuTAKqWW03F9"}
ST={"N":(0.5,0.2,0.94),"DAVE":(0.5,0.6,1.0),"MIA":(0.45,0.6,1.0),"TONY":(0.5,0.7,0.95),"RICK":(0.5,0.6,1.0),"HANK":(0.5,0.6,0.95),"BETTY":(0.45,0.7,0.95),"STER":(0.5,0.6,0.95)}
d="/tmp/claude-0/s/409969616839/scratchpad/yt1";os.makedirs(d,exist_ok=True)
for i,(v,t,_) in enumerate(EP1,1):
  p=f"{d}/{hashlib.md5((v+spoken(t)).encode()).hexdigest()[:10]}_{v}.mp3"
  if os.path.exists(p) and os.path.getsize(p)>3000:continue
  s,sty,sp=ST[v]
  body=json.dumps({"text":spoken(t),"model_id":"eleven_v3","language_code":"en","voice_settings":{"stability":s,"similarity_boost":0.8,"style":sty,"use_speaker_boost":True,"speed":sp}}).encode()
  for k in range(4):
    try:
      req=urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{V[v]}?output_format=mp3_44100_128",data=body,headers={"xi-api-key":"proxy-injected","Content-Type":"application/json"})
      data=urllib.request.urlopen(req).read()
      if len(data)>3000: open(p,"wb").write(data);break
    except Exception as e:
      print("retry",i,e);time.sleep(3)
print("tts done")
