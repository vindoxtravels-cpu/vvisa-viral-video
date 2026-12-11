"""Appends storyboard blocks 41-50 (act 4: the fork) to design/storyboard.json. Re-runnable: replaces ids 41-50."""
import json
blocks={b['id']:b for b in json.load(open('transcript/blocks.json'))}
T={1:"Slide push",2:"Hazard wipe",3:"Iris",4:"Cut with flash",5:"Zoom through",6:"Bar reveal",7:"Fade through ink",8:"Counter morph"}
A="4 The fork"
def S(id,layout,headline,L,C,R,mi,hold,mo,tr,sfx,inten,counters=None):
    b=blocks[id]
    d=dict(id=id,start=b['start'],end=b['end'],act=A,narration=b['narration'],headline=headline,layout=layout,
      graphic=dict(left=L,centre=C,right=R),motion_in=mi,hold=hold,out=mo,
      transition_to_next=dict(id=tr,name=T[tr]),sfx=sfx,music_intensity=inten)
    if counters: d['counters']=counters
    return d
new=[
S(41,"stairs-down-private","No CGPA? Private it is.","Small CGPA meter, low (Alarm fill at about 20 %), label CGPA","Staircase descending from the top-left to the bottom-right; a student dot (Snow) walks down the steps","Amber door labelled PRIVATE at the bottom of the stairs, slightly open","Stairs draw step by step in 12 frames (Out); the dot appears at the top","Dot descends one step every 5 frames, bobbing; the door light brightens as it nears; meter fill flickers","Four vertical bars wipe up",6,"Descending footsteps, a low tone sinking in pitch",5),
S(42,"price-range-centre","15,000-20,000 euros in tuition.","Stack of coins growing (Amber) on the left","Big range counter 15,000 to 20,000 (Alarm, 200 px) with a thin range bar below it showing the low and high ends","Wallet icon (line) on the right, its sides opening","Counter runs from 0 up to 15,000 then slides to the 20,000 end of the range; bar draws left to right","Coins keep stacking; the counter pulses at the high end; wallet flaps open","Iris closes on the counter",3,"Coin clinks that rise in pitch, cash-register ding at 20,000",6,[{"from":0,"to":20000,"unit":"euros per year","display":"15,000-20,000"}]),
S(43,"plus-equation","Study and learn German.","Chip STUDY IN GERMANY (Amber outline) with a book icon","A big plus sign (Snow) between the chips, then an equals sign","Chip LEARN GERMAN (Signal outline) with a speech-bubble icon, and a small result chip +EXTRA COST (Alarm) after the equals sign","Chips slide in from the sides, the plus pops with Snap, the result chip arrives at 1.2 s","The plus rotates 90 degrees once; the result chip pulses; icons bob","Slide push to the left",1,"Two soft clicks for the chips, a sum-chime on the equals sign",5),
S(44,"megaphone-arrows","Consultants pushing private schools.","Megaphone icon (Amber) with sound arcs expanding, label CONSULTANTS","A flow of arrows leaving the megaphone and heading right","Stack of cards labelled PRIVATE UNIVERSITY (Alarm outline) receiving the arrows","Megaphone scales in from the left (Snap); arrows stream out in a 3-frame stagger","Arcs expand and fade repeatedly; arrows keep streaming; the cards pulse each time one lands","Hazard stripe sweeps across",2,"Megaphone crackle, repeating ping as each arrow lands",6),
S(45,"stop-sign-centre","Tell them no.","Cards PRIVATE UNIVERSITY tumbling off to the left and fading","Large octagon stop sign (Alarm) with the word NO and a thin shockwave ring","Small Signal check mark and caption NO BENEFIT (Mist) on the right","Octagon slams in with Snap from 160 % scale (6 frames); cards tumble in from the top","Shockwave rings expand twice; the cards keep falling away; caption fades in at 1.2 s","Cut with a 3-frame flash",4,"Hard impact on the octagon, falling-paper whoosh",6),
S(46,"ledger-rows","No benefit. Just cost.","Row 1: LEARN GERMAN with a red minus","Row 2: PAY MONEY with a red minus","Row 3: BENEFIT with a big red cross and a dashed empty bar","Ledger card slides up (Out); rows enter one by one 5 frames apart; the cross draws last","Minus signs blink; the cross draws at 1.5 s and the bar stays empty; rows breathe","Zoom through",5,"Pen tick for each row, a final dull buzz on the cross",5),
S(47,"globe-pins","UK, US, Canada instead.","Globe outline (Line colour) with latitude and longitude lines slowly rotating","Three pins dropping onto the globe, one at a time","Labels UK, US, CANADA next to the pins (Signal)","Globe draws in 12 frames; pins drop with Snap one every 6 frames","Globe rotates continuously; each pin pulses when it lands; the labels pop out","Four vertical bars wipe up",6,"Soft pin-drop sounds for each country, a gentle ocean-ambience pad",5),
S(48,"chips-row-english","English-speaking countries are open.","Chip UK (Signal)","Chip US, chip CANADA, chip AUSTRALIA in a row, each with a small EN speech bubble, a glow runs along the row","Large Signal check mark at the right end","Chips slide in from below in a 4-frame stagger; Australia arrives last with Snap","The glow travels along the chips; check mark draws at 1.5 s; speech bubbles blink in turn","Iris closes on the check mark",3,"Four rising ticks, a success chime on the check mark",5),
S(49,"echo-cgpa-left-research-right","You need a good CGPA.","Giant CGPA text (Signal) with an echo, a second outlined copy appearing behind it and expanding","","Research icon (flask over an open book, Amber) with a caption PUBLIC UNIVERSITIES DO RESEARCH (Mist)","CGPA text scales in (Snap); the echo copy follows 6 frames later","The echo ripples outward twice (the repeated line in the narration); the flask bubbles; caption fades in","Fade through Ink",7,"Echo/reverb on the first hit, soft bubbling",5),
S(50,"profile-card-slot","No research? No place.","Profile card (rounded rectangle) with name bar, CGPA chip (Signal tick) and a dashed empty slot RESEARCH (Alarm)","","Question label HOW DO YOU DO RESEARCH? (Amber) with a pulsing question mark","Card slides in from the left (Out); the dashed slot blinks; question label types in","Empty slot pulses Alarm every 20 frames; the question mark bobs; a cursor blinks in the slot","Hazard stripe sweeps across",2,"UI card sound, a gentle hollow tone on the empty slot",5),
]
sb=[s for s in json.load(open('design/storyboard.json')) if s['id']<41]
sb+=new
for i,s in enumerate(sb):
    assert len(s['headline'].split())<=6,(s['id'],s['headline'])
    if i:
        assert s['layout']!=sb[i-1]['layout'],('layout',s['id'])
        assert s['transition_to_next']['id']!=sb[i-1]['transition_to_next']['id'],('tr',s['id'])
json.dump(sb,open('design/storyboard.json','w'),indent=2,ensure_ascii=False)
print(len(sb),'scenes; last id',sb[-1]['id'],[s['transition_to_next']['id'] for s in new])
