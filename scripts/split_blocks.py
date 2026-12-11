import re, json, math, sys
SRC='transcript/corrected.srt'; OUT='transcript/blocks.json'
BLOCK=3.0; AUDIO=float(sys.argv[1]) if len(sys.argv)>1 else 341.0
def t(s):
    h,m,r=s.split(':'); sec,ms=r.split(','); return int(h)*3600+int(m)*60+int(sec)+int(ms)/1000
cues=[]
for b in open(SRC).read().strip().split('\n\n'):
    l=b.split('\n'); a,e=l[1].split(' --> ')
    cues.append((t(a),t(e),' '.join(l[2:]).split()))
n=math.ceil(AUDIO/BLOCK)
words=[[] for _ in range(n)]
for s,e,w in cues:
    if not w: continue
    d=e-s; k=len(w)
    for i,x in enumerate(w):
        mid=s+d*(i+0.5)/k          # word's midpoint, spread evenly over the cue
        words[min(int(mid//BLOCK),n-1)].append(x)
blocks=[{"id":i+1,"start":i*3,"end":min((i+1)*3,AUDIO),"narration":' '.join(words[i])} for i in range(n)]
json.dump(blocks,open(OUT,'w'),indent=2,ensure_ascii=False)
src=sum(len(c[2]) for c in cues); got=sum(len(w) for w in words)
print(n,"blocks; words",src,got,"empty:",[b["id"] for b in blocks if not b["narration"]])
