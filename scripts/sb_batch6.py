"""Appends storyboard blocks 61-70 (act 5: the map) to design/storyboard.json. Re-runnable: replaces ids 61-70."""
import json
blocks={b['id']:b for b in json.load(open('transcript/blocks.json'))}
T={1:"Slide push",2:"Hazard wipe",3:"Iris",4:"Cut with flash",5:"Zoom through",6:"Bar reveal",7:"Fade through ink",8:"Counter morph"}
A="5 The map"
def S(id,layout,headline,L,C,R,mi,hold,mo,tr,sfx,inten,counters=None):
    b=blocks[id]
    d=dict(id=id,start=b['start'],end=b['end'],act=A,narration=b['narration'],headline=headline,layout=layout,
      graphic=dict(left=L,centre=C,right=R),motion_in=mi,hold=hold,out=mo,
      transition_to_next=dict(id=tr,name=T[tr]),sfx=sfx,music_intensity=inten)
    if counters: d['counters']=counters
    return d
new=[
S(61,"rung-highlight-tags","Applied sciences: this level.","Ladder with three rungs; the middle rung highlighted in Amber and labelled APPLIED SCIENCES","","Two tags: PRIVATE (Mist, dimmed with a dashed outline) and PUBLIC (Signal, glowing), with a spotlight moving from PRIVATE to PUBLIC","Ladder draws in 10 frames; the Amber rung lights up (Out); tags slide in from the right","Spotlight sweeps from the dim PRIVATE tag to the PUBLIC tag at 1.2 s; the PUBLIC tag pulses","Slide push to the left",1,"Soft click on the rung, a gentle swell as the spotlight moves",4),
S(62,"degree-scroll-badge","The public applied sciences degree.","Rolled diploma scroll (Amber outline) unrolling from the left with a ribbon","","Badge PUBLIC (Signal seal) stamped on the scroll and a tag APPLIED SCIENCES (Amber)","Scroll unrolls in 14 frames (Out); the seal drops on it with Snap at 0.6 s","Ribbon sways; seal glows; the scroll text lines write in one by one","Four vertical bars wipe up",6,"Parchment unroll, soft stamp thud",4),
S(63,"toolbox-open","They teach you the job.","Wrench icon flying out of the box and landing on the left","Open toolbox (line, Signal) in the centre with the lid opening","Laptop and gear icons flying out and landing on the right","Toolbox slides up from the bottom, lid opens (Snap) at 0.4 s","Tools rise out one by one 6 frames apart and hover with a gentle bob; gear rotates","Iris closes on the toolbox",3,"Tool clinks, lid creak, soft whoosh for each tool",4),
S(64,"skills-to-briefcase","Skills in. Job out.","Three skill chips (Amber) stacked on the left: PRACTICE, TOOLS, TEAMWORK","Arrows from the chips toward the briefcase","Briefcase icon (Signal) that opens and shows a tick, with a small ghosted flask crossed out below it","Chips slide in from the left 4 frames apart (Out); briefcase pops in with Snap","Chips travel along the arrows into the briefcase; the lid opens, the tick draws; the flask fades with a cross","Fade through Ink",7,"Three soft clicks as chips enter, a success chime when the tick draws",4),
S(65,"ghost-flask-question","Don't want research?","Large ghosted flask icon (Mist outline, dashed) with a thin cross over it","","Question text DON'T WANT TO GO THERE? (Amber) that types in, with a soft check mark underneath","Flask fades in from 60 % scale (Out); text types in word by word","Cross draws over the flask at 1 s; the flask gently fades; the check mark draws at 1.6 s","Slide push to the left",1,"Gentle falling tone as the cross draws, soft relief chime on the check",3),
S(66,"card-swap-arrow","No problem. Skip the technical one.","Card TECHNICAL (Mist outline) dimming with a diagonal strike","Curved arrow from the left card to the right card","Card APPLIED SCIENCES (Signal outline) glowing, with a check and the words NO PROBLEM","Left card slides in from the left; the arrow draws in 12 frames; the right card slides in (Out)","Strike draws across TECHNICAL at 0.8 s while the right card glows and its check draws","Four vertical bars wipe up",6,"Soft whoosh as the arrow draws, a calm chime on the check",3),
S(67,"wallet-shield-left-text-right","Public applied sciences: no spending.","Wallet icon (line, Mist) with a shield (Signal) over it, closed; coins stay inside","","Headline 'You don't have to spend' in two lines with 'spend' in Signal; below it a caption PUBLIC UNIVERSITY (Mist)","Wallet scales in with Snap; the shield slides over it; the text types in word by word","Shield pulses; a coin tries to leave the wallet and bounces back; caption fades in","Iris closes on the wallet",3,"Wallet clasp click, shield chime, coin bounce",4),
S(68,"note-one-globe-later","First thing to remember.","Note card (Amber outline) with a big badge 1 (counter 0 to 1) and a pin at the top","","Ghosted small globe (Line colour) in the corner with a tag LATER and a dashed arrow from the note","Note drops in on a pin with a swing (Snap); the counter ticks to 1","The note sways; a dashed arrow draws to the globe at 1.2 s; the globe tag fades in","Fade through Ink",7,"Paper pin, a soft chime for the 1, a distant whoosh for the globe",3,[{"from":0,"to":1,"unit":"first thing","display":"1"}]),
S(69,"check-grid","All public universities are good.","Grid of nine university icons (three by three) with Mist outlines","","Each icon in turn gets a Signal check; at the end a banner NO JOB WORRY (Signal) slides in below","Icons pop in with a 2-frame stagger; the grid centres (Out)","Checks draw one per 5 frames in a wave, then all icons glow; the banner slides in at 1.8 s","Slide push to the left",1,"Nine rising ticks, a warm chime on the banner",4),
S(70,"podium-top3-centre","Pick technical. Top ranked.","Podium step 2 (Mist)","Podium step 1 (Signal), tallest, with a technical-university icon on top and a counter TOP 3 above","Podium step 3 (Mist)","Podium steps rise from the ground in a 4-frame stagger (Out); counter runs 0 to 3","Counter lands on TOP 3 with a ring pulse; the icon bounces on the first step; confetti-style dots drift","Iris closes on the first step",3,"Rising bar ticks, bright chime on TOP 3, soft confetti sparkle",4,[{"from":0,"to":3,"unit":"top ranked","display":"TOP 3"}]),
]
sb=[s for s in json.load(open('design/storyboard.json')) if s['id']<61]
sb+=new
for i,s in enumerate(sb):
    assert len(s['headline'].split())<=6,(s['id'],s['headline'])
    if i:
        assert s['layout']!=sb[i-1]['layout'],('layout',s['id'])
        assert s['transition_to_next']['id']!=sb[i-1]['transition_to_next']['id'],('tr',s['id'])
json.dump(sb,open('design/storyboard.json','w'),indent=2,ensure_ascii=False)
print(len(sb),'scenes; last id',sb[-1]['id'],[s['transition_to_next']['id'] for s in new])
