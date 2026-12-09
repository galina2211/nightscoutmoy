import json,subprocess,time,os,sys
LANG=os.environ.get('EP_LANG','uk'); SUF='' if LANG=='uk' else '_'+LANG
os.makedirs('audio'+SUF,exist_ok=True)
d=json.load(open(f'lines{SUF}.json'))
for k,who,t in d['lines']:
    f=f"audio{SUF}/{k}.mp3"
    if os.path.exists(f) and os.path.getsize(f)>2000: continue
    for attempt in range(8):
        st=1.0 if who=="PROF" else 0.5
        body=json.dumps({"text":t,"model_id":"eleven_v3","language_code":"ru" if LANG=="ru" else None,"voice_settings":{"stability":st}})
        r=subprocess.run(["curl","-s","-o",f,"-w","%{http_code}","-X","POST",
          f"https://api.elevenlabs.io/v1/text-to-speech/{d['voices'][who]}?output_format=mp3_44100_128",
          "-H","xi-api-key: dummy","-H","Content-Type: application/json","-d",body],capture_output=True,text=True)
        print(k,r.stdout,flush=True)
        if r.stdout=="200": break
        time.sleep(3+attempt*3)
