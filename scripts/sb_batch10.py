"""Appends storyboard blocks 101-110 (end of act 8, start of the end card) to design/storyboard.json. Re-runnable: replaces ids 101-110.
Blocks 109-114 (all added now) are ONE continuous end card (layout 'endcard', absolute frame = (id-109)*90 + local frame), joined by transition id 0 = none."""
import json
blocks={b['id']:b for b in json.load(open('transcript/blocks.json'))}
T={0:"None (continuous end card)",1:"Slide push",2:"Hazard wipe",3:"Iris",4:"Cut with flash",5:"Zoom through",6:"Bar reveal",7:"Fade through ink",8:"Counter morph"}
def S(id,layout,headline,L,C,R,mi,hold,mo,tr,sfx,inten,counters=None,lower=None):
    b=blocks[id]; A="8 Resolve" if id<=108 else "9 End card"
    d=dict(id=id,start=b['start'],end=b['end'],act=A,narration=b['narration'],headline=headline,layout=layout,
      graphic=dict(left=L,centre=C,right=R),motion_in=mi,hold=hold,out=mo,
      transition_to_next=dict(id=tr,name=T[tr]),sfx=sfx,music_intensity=inten)
    if counters: d['counters']=counters
    if lower: d['lower_third']=lower
    return d
new=[
S(101,"admission-letter-seal","You can get admission.","Letter envelope (Signal outline) opening","Letter sliding up out of the envelope with a ADMISSION title bar and text lines","Seal (Signal) pressed on the letter with a tick, plus a small star badge","Envelope slides up from the bottom (Out); flap opens at 0.4 s","Letter rises, lines write in, the seal presses with Snap and the tick draws; the star glints","Slide push to the left",1,"Envelope rustle, seal press, a warm success chime",6),
S(102,"ring-95-gauge","95% success rate. Reach out.","Large ring gauge (Signal) filling to 95 %","Counter 0 to 95 % inside the ring","Pill LINK IN THE DESCRIPTION (Amber) with a small down arrow","Ring draws in 10 frames (Out); the counter starts at 0","Ring fills to 95 % in 36 frames with the counter; the ring pulses on landing; the pill slides in at 1.8 s","Four vertical bars wipe up",6,"Rising tick run, a bright chime on 95, a soft tap on the pill",6,[{"from":0,"to":95,"unit":"% success","display":"95%"}]),
S(103,"social-follow-card","Find me on Instagram.","Camera-outline icon (Amber rounded square with a lens and a dot) in a gradient-free square","Follow button FOLLOW (Signal) with a cursor tap","Small heart and plus icons floating up","Card scales in with Snap (Out); the follow button slides under it","Cursor taps FOLLOW at 1.2 s, the button turns to FOLLOWING (Signal tick); hearts float; the Vinoth lower third holds for 3 s","Iris closes on the card",3,"Pop, a tap click, a soft heart sparkle",5,None,"Vinoth | Follow on Instagram (blocks 103, 3 s, holds 3 s)"),
S(104,"code-cards-stream","Cheat codes for universities.","Stream of small code cards (Panel with a monospace line and a key icon) sliding in from the left","Central key icon (Amber) unlocking a padlock","Mini university icon (Signal) lighting up after each unlock","Cards slide in 4 frames apart (Out)","Cards stream across; the padlock opens at 1.0 s; the university icon lights up with a ring pulse","Fade through Ink",7,"Quick key tick for each card, a lock click, a warm chime",5),
S(105,"comment-bubble-typing","Comment \"Germany\".","Comment box (Signal outline) with a blinking cursor and an avatar circle without a face","The word Germany typing into the comment box","Post button (Amber) that is tapped, a floating bubble with a tick above it","Box slides up from the bottom (Out); the cursor blinks","Germany types in letter by letter; the cursor taps Post at 1.8 s; the bubble pops with a tick","Cut with flash",4,"Keyboard ticks, a tap click, a pop",4),
S(106,"thanks-heart-ring","Thank you for watching.","Soft dashed ring (Line colour) rotating slowly","Large heart (Alarm outline, softly glowing) scaling in the centre","Small words THANK YOU (Mist) fading in below, and tiny sparkles drifting up","Ring draws in (Out); heart pops with Snap","Heart beats gently twice; sparkles drift; the words fade in","Counter morph",8,"Soft heartbeat, warm pad swell",3),
S(107,"subscribe-bell-button","Subscribe. See you again.","Subscribe button (Alarm fill, text SUBSCRIBE) sliding in from the left","Cursor tapping the button, which turns to SUBSCRIBED (Mist)","Bell icon (Amber) ringing with small motion lines","Button slides in with Snap (Out)","Cursor taps at 1.0 s; the button changes to SUBSCRIBED; the bell rings with a swing","Zoom through",5,"Tap click, a bell ding, a soft swell",4),
S(108,"luck-plane-flag","All the best for Germany.","Paper plane (Signal outline) starting low on the left with a dotted trail","Curved flight path rising across the frame","Pin flag (Amber) labelled GERMANY with a sparkle and a thumbs-up-free tick","Plane flies in along the path (Out)","The plane glides along the path leaving a dotted trail; the flag waves; a tick draws; sparkles at 2.0 s","Slide push to the left",1,"Gentle whoosh, a hopeful chime, a sparkle",5),
]
for k,i in enumerate(range(109,115)):
    new.append(S(i,"endcard","Vinoth" if i==109 else "","Dashed ring pulsing behind the name (6 s loop)","Vinoth in Space Grotesk 150 px with an Amber dot before it; under it, the tagline in Mist" if i==109 else "Continuation of the same end card (continuous, absolute frame = (id-109)*90 + local frame)","Three Panel cards in a row: Subscribe, Comment \"Germany\", Link in the description" if i>=110 else "(cards arrive in block 110)",
      "Name arrives with Out in 18 frames" if i==109 else "(continuous)","Holds still; cards staggered in 4 frames apart in block 110" if i==110 else "Holds still","Final 15 frames fade to Ink" if i==114 else "(continuous)",0 if i<114 else 1,"Light shimmer on each card reveal; music swells then fades to silence on the last frame" if i<=110 else "Music tail fades out",3 if i<114 else 1) if True else None)
new=[n for n in new if n]
sb=[s for s in json.load(open('design/storyboard.json')) if s['id']<101]+new
for i,s in enumerate(sb):
    assert len(s['headline'].split())<=6,(s['id'],s['headline'])
    if i and s['id']<=109:
        assert s['layout']!=sb[i-1]['layout'],('layout',s['id'])
        assert s['transition_to_next']['id']!=sb[i-1]['transition_to_next']['id'],('tr',s['id'])
json.dump(sb,open('design/storyboard.json','w'),indent=2,ensure_ascii=False)
print(len(sb),'scenes; last id',sb[-1]['id'],[s['transition_to_next']['id'] for s in sb[100:]])
