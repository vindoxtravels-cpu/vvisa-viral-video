"""Appends storyboard blocks 81-90 (end of act 6, start of act 7) to design/storyboard.json. Re-runnable: replaces ids 81-90."""
import json
blocks={b['id']:b for b in json.load(open('transcript/blocks.json'))}
T={1:"Slide push",2:"Hazard wipe",3:"Iris",4:"Cut with flash",5:"Zoom through",6:"Bar reveal",7:"Fade through ink",8:"Counter morph"}
def S(id,layout,headline,L,C,R,mi,hold,mo,tr,sfx,inten,counters=None):
    b=blocks[id]; A="6 Choose smart" if id<=82 else "7 New hurdles"
    d=dict(id=id,start=b['start'],end=b['end'],act=A,narration=b['narration'],headline=headline,layout=layout,
      graphic=dict(left=L,centre=C,right=R),motion_in=mi,hold=hold,out=mo,
      transition_to_next=dict(id=tr,name=T[tr]),sfx=sfx,music_intensity=inten)
    if counters: d['counters']=counters
    return d
new=[
S(81,"description-box-team","Details in the description.","Browser-style description box (Signal outline) with text lines writing in and a LINK row highlighted (Amber)","","Three team avatar circles (Line colour, no faces, initials only) with a chat bubble TALK TO MY TEAM (Signal)","Box slides up from the bottom (Out); text lines write in; avatars pop in 3 frames apart","Link row glows; the chat bubble types in; the avatars bob in sequence","Slide push to the left",1,"Keyboard ticks, soft pop for each avatar, warm chime on the link",4),
S(82,"resume-send-badge","Send resume. Not a consultant.","Resume sheet (Signal outline) with lines and a photo-less header block, flying toward the right","Dashed path with a paper-plane icon","Badge NOT AN ADMISSION CONSULTANT (Amber) stamped in a ring; a small hourglass with a cross, meaning time is not wasted","Sheet slides in from the left (Out); plane draws the path","Sheet flies along the path at 0.8 s; the stamp lands with Snap at 1.6 s; the hourglass is crossed out","Bar reveal",6,"Paper whoosh, stamp thud, a soft reassuring chime",4),
S(83,"vault-up-arrow","Blocked account: requirement increased.","Vault door (line, Signal) with a keyhole, centred left","Up arrow (Alarm) rising beside the vault","Label BLOCKED ACCOUNT (Amber) and a small tag INCREASED (Alarm)","Vault scales in with Snap (Out); the arrow grows upward","Vault wheel turns; the arrow rises and pulses; the tag slams in at 1.4 s","Iris closes on the vault",3,"Heavy vault clunk, a rising tension tone, a hit on the tag",6),
S(84,"two-counters-split","Show 12,000 euros. 992 monthly.","Large counter 0 to 12,000 EUR (Amber) with the label SHOW","Thin vertical divider (Line colour)","Large counter 0 to 992 EUR (Signal) with the label PER MONTH","Both counters start at 0 and run for 36 frames (Out)","Counters land with a ring pulse; the left counter glows; the divider draws","Fade through Ink",7,"Cash-register tick run, a hit on each landing",6,[{"from":0,"to":12000,"unit":"EUR","display":"12,000"},{"from":0,"to":992,"unit":"EUR per month","display":"992"}]),
S(85,"coin-drop-question","Deposit once. Why ask?","Piggy-bank-free coin slot box (line, Signal) with a single coin dropping in, labelled ONCE","","Large question mark (Amber) with the words WHY ASK? typing next to it","Box slides in from the left (Out); the coin drops with Snap","Coin lands with a ring pulse; the question mark scales in and wobbles; the text types in","Cut with flash",4,"Coin drop, soft question-mark blip",5),
S(86,"expense-ticks","Germany wants spenders.","Receipt strip (Mist outline) unrolling with three lines RENT, FOOD, TRANSPORT","","Germany flag-free map pin (Signal) with a wallet icon and a green tick for spending, and a faint cross on a dormant empty wallet","Receipt unrolls in 14 frames (Out); the pin drops in","Ticks draw down the receipt one by one; the active wallet pulses; the empty wallet fades with a cross","Counter morph",8,"Paper tear, three ticks, a calm chime",4),
S(87,"rent-tag-house","Rent is very expensive.","House icon (line, Mist) with a price tag swinging from its door","","Big up arrow (Alarm) with a EUR sign badge and a thin bar chart climbing","House scales in (Out); the tag swings in with Snap","Bars climb and the badge pulses; the price tag number flickers upward","Zoom through",5,"Wooden knock, rising tick sounds on the bars",6),
S(88,"berlin-pin-rent-bars","Berlin: even higher rent.","Berlin pin (Amber) with the label BERLIN on a simple map shape","","Three bars rising: OTHER CITY (Mist, short), GOOD AREA (Amber), BERLIN (Alarm, tallest)","Map shape draws in and the pin drops (Out); the bars rise 5 frames apart","The Berlin bar overshoots and settles; the label pulses; a red glow rises","Slide push to the left",1,"Pin drop, three rising bar thuds, a low alarm swell",6),
S(89,"listings-slip-away","Not the first place you see.","Stack of three apartment listing cards (Line colour), the top card sliding away","Hand-free cursor arrow (Amber) chasing it","Card with a SOLD tag (Alarm) stamped across the top card and a LATE label","Cards slide in as a stack (Out); the cursor enters","The first card slips off to the right; the cursor misses it; the SOLD tag stamps; the next card slides up","Hazard wipe",2,"Card slide, stamp thud, a soft miss tone",5),
S(90,"price-tag-markup","Advertised rent. Higher in practice.","Price tag A labelled ADVERTISED (Mist) with a flat number bar","Big arrow between the tags","Price tag B labelled YOU PAY (Alarm) larger and glowing, with a rising bar","Tag A swings in (Out); the arrow draws","Tag B grows from tag A with Snap; its bar rises; a red pulse","Bar reveal",6,"Tag rustle, rising whoosh, a thud on the larger tag",6),
]
sb=[s for s in json.load(open('design/storyboard.json')) if s['id']<81]+new
for i,s in enumerate(sb):
    assert len(s['headline'].split())<=6,(s['id'],s['headline'])
    if i:
        assert s['layout']!=sb[i-1]['layout'],('layout',s['id'])
        assert s['transition_to_next']['id']!=sb[i-1]['transition_to_next']['id'],('tr',s['id'])
json.dump(sb,open('design/storyboard.json','w'),indent=2,ensure_ascii=False)
print(len(sb),'scenes; last id',sb[-1]['id'],[s['transition_to_next']['id'] for s in new])
