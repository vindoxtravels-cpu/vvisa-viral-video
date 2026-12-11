"""Re-time corrected.srt from word timestamps (whisper-cli, 30 s chunks, no context).
Aligns corrected words to the re-transcribed words by text, interpolates between matches."""
import json, re, sys, difflib, bisect
SRC, WORDS, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
def t(s):
    h,m,r=s.split(':'); sec,ms=r.split(','); return int(h)*3600+int(m)*60+int(sec)+int(ms)/1000
def f(x):
    x=max(x,0); ms=round(x*1000); return f"{ms//3600000:02d}:{ms//60000%60:02d}:{ms//1000%60:02d},{ms%1000:03d}"
norm=lambda w: re.sub(r"[^a-z0-9']","",w.lower())
cues=[]
for b in open(SRC).read().strip().split('\n\n'):
    l=b.split('\n'); cues.append((l[0],' '.join(l[2:])))
cw=[]; owner=[]
for ci,(_,txt) in enumerate(cues):
    for w in txt.split():
        n=norm(w)
        if n: cw.append(n); owner.append(ci)
ws=json.load(open(WORDS)); nw=[norm(w[2]) for w in ws]
sm=difflib.SequenceMatcher(None,cw,nw,autojunk=False)
MINRUN=3
anchors=[(0,ws[0][0])]
for a,b,n in sm.get_matching_blocks():
    if n>=MINRUN:
        for k in range(n): anchors.append((a+k,ws[b+k][0]))
anchors.append((len(cw),ws[-1][1]))
# keep strictly increasing times
clean=[anchors[0]]
for x in anchors[1:]:
    if x[1]>clean[-1][1] and x[0]>clean[-1][0]: clean.append(x)
# drop anchors that imply an implausible speech rate (words/s) -- false text matches
LO,HI=2.5,8.0
changed=True
while changed:
    changed=False
    for k in range(len(clean)-1):
        dw=clean[k+1][0]-clean[k][0]; dt=clean[k+1][1]-clean[k][1]
        if dw>=6 and not (LO<=dw/dt<=HI) or dw<6 and dt>0 and dw/dt>HI*1.5:
            drop=k+1 if k+1<len(clean)-1 else k
            if drop==0: drop=1
            del clean[drop]; changed=True; break
anchors=clean; ai=[x[0] for x in anchors]
def tm(i):  # time of corrected word i by interpolating (by word count) between anchors
    j=min(bisect.bisect_right(ai,i)-1,len(anchors)-2)
    a0,t0=anchors[j]; a1,t1=anchors[j+1]
    return t0+(i-a0)*(t1-t0)/(a1-a0)
first={}; last={}
for i,c in enumerate(owner):
    first.setdefault(c,i); last[c]=i
starts=[tm(first[c]) for c in range(len(cues))]
ends=[tm(last[c]+1) for c in range(len(cues))]
# cues are contiguous in speech: close small gaps, never overlap
for c in range(len(cues)-1):
    ends[c]=starts[c+1] if starts[c+1]-ends[c]<1.0 else ends[c]
out=[f"{cues[c][0]}\n{f(starts[c])} --> {f(ends[c])}\n{cues[c][1]}" for c in range(len(cues))]
open(OUT,'w').write("\n\n".join(out)+"\n")
matched=sum(n for _,_,n in sm.get_matching_blocks())
print(f"cues {len(cues)}, corrected words {len(cw)}, matched {matched} ({matched/len(cw):.0%}), last end {f(ends[-1])}")
