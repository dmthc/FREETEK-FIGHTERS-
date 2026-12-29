import json,sys
# hol.py <Suchtext> <ausgabe>: längstes Bash-Skript aus dem Protokoll zurückholen, das den Text enthält
f='/root/.claude/projects/-home-user-FREETEK-FIGHTERS-/0d3a481a-cd3f-5d4e-a5b4-2859af66d17d.jsonl';best=''
for l in open(f):
    if sys.argv[1] not in l and json.dumps(sys.argv[1])[1:-1] not in l: continue
    try:d=json.loads(l)
    except Exception: continue
    m=d.get('message',{}).get('content')
    if isinstance(m,list):
        for c in m:
            if c.get('type')=='tool_use':
                k=c.get('input',{}).get('command') or ''
                if sys.argv[1] in k and len(k)>len(best): best=k
open(sys.argv[2],'w').write(best);print(len(best))
