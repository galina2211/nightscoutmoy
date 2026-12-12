cd /home/user/nightscoutmoy/series/perekup/yt && python3 build.py >/dev/null && python3 - <<'PY'
import re
h=open('scene.html').read()
open('/tmp/claude-0/s/409969616839/scratchpad/chk.js','w').write(re.findall(r'<script>(.*?)</script>',h,re.S)[0])
PY
node --check /tmp/claude-0/s/409969616839/scratchpad/chk.js && echo SYNTAX_OK
