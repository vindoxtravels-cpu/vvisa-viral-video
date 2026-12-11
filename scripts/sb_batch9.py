"""Appends storyboard blocks 91-100 (end of act 7, start of act 8) to design/storyboard.json. Re-runnable: replaces ids 91-100."""
import json
blocks={b['id']:b for b in json.load(open('transcript/blocks.json'))}
T={1:"Slide push",2:"Hazard wipe",3:"Iris",4:"Cut with flash",5:"Zoom through",6:"Bar reveal",7:"Fade through ink",8:"Counter morph"}
def S(id,layout,headline,L,C,R,mi,hold,mo,tr,sfx,inten,counters=None):
    b=blocks[id]; A="7 New hurdles" if id<=97 else "8 Resolve"
    d=dict(id=id,start=b['start'],end=b['end'],act=A,narration=b['narration'],headline=headline,layout=layout,
      graphic=dict(left=L,centre=C,right=R),motion_in=mi,hold=hold,out=mo,
      transition_to_next=dict(id=tr,name=T[tr]),sfx=sfx,music_intensity=inten)
    if counters: d['counters']=counters
    return d
new=[
S(91,"sieve-dots-filter","Germany wants quality applicants.","Crowd of small dots (Mist) falling from the top left","Wide sieve bar (Signal outline) in the centre that lets only Signal dots through","Few Signal dots collected in a tray on the right with a small tick","Sieve slides in from the left (Out); dots start falling","Dots drop; Mist dots bounce off the sieve and fade; Signal dots pass into the tray; tick draws","Slide push to the left",1,"Soft patter of dots, a clean chime for each pass",5),
S(92,"stack-grows-second-rule","Bigger deposit. Plus a second rule.","Stack of coins (Amber) growing taller, with the label LARGER (Amber)","Plus sign (Mist) turning in the middle","Rule card 2 (Signal outline) sliding in with a lock icon and the label SECOND RULE","Coin stack builds up coin by coin (Out); the plus spins in","Stack overshoots and settles; the rule card slides in at 1.0 s; the lock clicks shut","Iris closes on the card",3,"Coin clinks rising in pitch, a lock click",6),
S(93,"exam-sheet-gate","Test required to apply.","Exam sheet (Signal outline) with lines and a pencil, ticks drawing down it","","Closed door (Alarm outline) with a padlock and the tag NO TEST, NO APPLICATION (Alarm); the sheet slides to unlock it","Sheet slides in (Out); the door appears on the right","Ticks draw down the sheet; the sheet slides to the door and the padlock opens; the door glows Signal","Fade through Ink",7,"Pencil scratch, lock thud, an unlock chime",5),
S(94,"aps-stamp-check","Plus APS verification.","Stack of three documents (Line colour) with ticks","Large APS stamp (Amber ring) coming down on the stack","Badge VERIFIED (Signal) with a small magnifier scanning a line","Documents fan in (Out); the stamp is lifted above","Stamp slams down with a ring pulse at 0.9 s; the magnifier scans; VERIFIED fades in","Hazard wipe",2,"Paper shuffle, stamp thud, scanning blip",6),
S(95,"scam-shield-block","No fake consultancy scams.","Fake consultancy card (Alarm outline) with a dollar sign and a warning triangle","Shield (Signal) sliding across to block it","Cross over the card and the label CHECKED DOCUMENTS (Signal)","Card slides in from the left (Out); the shield slides in from the right","Shield hits the card with Snap; the cross draws; the card shatters into pieces; the label types in","Cut with flash",4,"Warning blip, shield clang, glass crack",6),
S(96,"roadblock-lanes","Roadblock. Bottleneck.","Four wide lanes (Line colour) with small cars as dots in Mist","Barrier (Alarm, hazard stripes) across the road with a narrow gap","One narrow lane after the barrier where dots queue up","Lanes draw in perspective (Out); dots start moving","Dots bunch at the barrier and squeeze through the gap one by one; the barrier flashes Alarm","Counter morph",8,"Engine hum, a brake squeal, a heavy thud on the barrier",7),
S(97,"path-steps-flag","Still going. More steps.","Traveller dot (Signal) starting on the left","Winding path with four step markers: TEST, APS, ACCOUNT, APPLY (Amber)","Pin flag (Signal) at the end labelled GERMANY","Path draws in 14 frames (Out); markers pop 4 frames apart","The traveller dot walks the path, ticking each step; the flag waves at the end","Zoom through",5,"Footsteps, four ticks, a hopeful swell at the flag",5),
S(98,"before-after-split","It was not like this before.","Left half BEFORE (Signal): a single straight line with one tick, and a light bulb","Divider sliding open","Right half NOW (Amber): a winding path of four steps","Left half slides in then the divider slides right (Out)","Divider sweeps; the straight line contrasts with the winding path; labels fade in","Slide push to the left",1,"Soft record rewind whoosh, a calm tone shift",4),
S(99,"do-dont-columns","How to apply. How not to.","Column HOW TO (Signal) with three ticked lines","Slim divider drawing down","Column HOW NOT TO (Alarm) with three crossed lines","Columns slide up from the bottom (Out)","Lines write in; ticks and crosses draw alternately","Iris closes on the divider",3,"Soft writing ticks, a tick chime and a low thud for the crosses",4),
S(100,"stairs-to-top-university","Get into a top university.","Staircase of five steps (Signal outline) rising from the left","Dot (Amber) climbing the steps","Top university building (Signal) glowing on the top step with a ranking badge TOP","Steps build one by one 4 frames apart (Out)","The dot climbs, step by step; the building lights up and the badge pops with Snap","Hazard wipe",2,"Rising step ticks, a bright chime at the top",6),
]
sb=[s for s in json.load(open('design/storyboard.json')) if s['id']<91]+new
for i,s in enumerate(sb):
    assert len(s['headline'].split())<=6,(s['id'],s['headline'])
    if i:
        assert s['layout']!=sb[i-1]['layout'],('layout',s['id'])
        assert s['transition_to_next']['id']!=sb[i-1]['transition_to_next']['id'],('tr',s['id'])
json.dump(sb,open('design/storyboard.json','w'),indent=2,ensure_ascii=False)
print(len(sb),'scenes; last id',sb[-1]['id'],[s['transition_to_next']['id'] for s in new])
