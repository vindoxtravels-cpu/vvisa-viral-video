"""Appends storyboard blocks 31-40 to design/storyboard.json (31-34 act 3, 35-40 act 4). Re-runnable: replaces ids 31-40."""
import json
blocks={b['id']:b for b in json.load(open('transcript/blocks.json'))}
T={1:"Slide push",2:"Hazard wipe",3:"Iris",4:"Cut with flash",5:"Zoom through",6:"Bar reveal",7:"Fade through ink",8:"Counter morph"}
A3="3 The shift"; A4="4 The fork"
def S(id,act,layout,headline,L,C,R,mi,hold,mo,tr,sfx,inten,counters=None):
    b=blocks[id]
    d=dict(id=id,start=b['start'],end=b['end'],act=act,narration=b['narration'],headline=headline,layout=layout,
      graphic=dict(left=L,centre=C,right=R),motion_in=mi,hold=hold,out=mo,
      transition_to_next=dict(id=tr,name=T[tr]),sfx=sfx,music_intensity=inten)
    if counters: d['counters']=counters
    return d
new=[
S(31,A3,"flood-left-wall-right","Not another Canada.","A river of small student dots (Mist) flowing in from the left edge, label ALL APPLYING (Mist, 30 px)","","A tall wall bar on the right filling from the bottom with Alarm and the label FULL","Dots stream in from the left in 12 frames; the wall rises (Out)","Dots keep flowing and pile up against the wall; the fill reaches the top at 1.5 s and the wall pulses","Hazard stripe sweeps across",2,"Crowd murmur swell; low hit when the wall hits FULL",8),
S(32,A3,"scale-balance","Quality, not quantity.","Left pan piled with many small grey dots, rising (light)","Balance beam with a pivot; the beam tilts and settles","Right pan holding one large Signal shield, sinking (heavy)","Beam draws in and tilts from level to the right in 18 frames (Snap)","The right pan settles; beam rocks 2 degrees; grey dots tremble","Four vertical bars wipe up",6,"Metal creak of the scale, soft weight thud when it settles",8),
S(33,A3,"three-step-pipeline","Quality? Through a test.","Step 1 node QUALITY (Mist ring with a shield icon)","Step 2 node TEST (Amber ring with an exam sheet icon), connected by an arrow","Step 3 node ENTRANCE (Signal ring with a door icon), connected by an arrow","Nodes pop in left to right 5 frames apart; arrows draw between them (Out)","A bright pulse travels along the arrows from node 1 to node 3 and lights each ring in turn","Iris closes on node 3",3,"Three rising ticks, one for each node, then a soft chime",7),
S(34,A3,"sheet-to-letter","Pass the test. Get admission.","Exam sheet with a Signal tick drawing in at the top","Arrow arcing from the sheet to the letter","Admission letter (envelope with a seal in Amber) sliding in and opening","Sheet slides in from the left; tick draws in 8 frames; letter slides in (Out)","Tick glows; letter flap opens and a card rises out; seal pulses","Cut with a 3-frame flash into the visa warning",4,"Stamp tick, paper slide, a bright rise that stops sharply on the flash",7),
S(35,A4,"letter-vs-visa-split","Admission isn't a visa.","Small admission letter with a Signal tick, a grey diagonal line through the word ENOUGH","Divider with VS in Mist","Visa card (rounded rectangle with a photo-less chip frame) with an Alarm stamp NO VISA","Both sides slide in from their edges (Out) with 3 frames between them","The stamp slams in at 1 s with an 8 px shake and the card tilts 6 degrees; the letter dims","Everything slides left (push)",1,"Soft paper sound, then a heavy stamp thud with a short sting",6),
S(36,A4,"fork-split","Private or public?","Left path labelled PRIVATE (Amber) leading off to the left","A road that splits at a fork; a big question mark floats over the junction","Right path labelled PUBLIC (Signal) leading off to the right","The single road draws up from the bottom in 12 frames, then splits into two (Out)","Question mark bobs; a dot (student) walks up the road and hesitates at the fork; both paths glow in turn","Zoom through into the next scene",5,"Footsteps on the road, a hesitation beat, two soft tones for the paths",5),
S(37,A4,"question-centre-chips","Why go private at all?","Chip PRIVATE UNIVERSITY (Amber outline) orbiting the question mark","Giant question mark inside a dashed ring","Chip GERMANY (Mist outline) orbiting on the opposite side","Question mark scales in with Snap; chips glide in on their orbits","Chips orbit slowly; the question mark pulses once per second; ring rotates","Fade through Ink",7,"Low 'thinking' pad note, soft orbit whoosh",5),
S(38,A4,"signpost-left-headline-right","I don't know.","Signpost with three blank arrow signs that swing on the post, one pointing nowhere","","Headline in two lines, 'know' in Amber, with a shrug-style small caption WHY PAY FOR IT? (Mist)","Signpost grows from the ground in 12 frames; headline types in word by word","Signs swing in opposite directions; caption fades in at 1.2 s; post sways 2 degrees","Four vertical bars wipe up",6,"Wood creak of the signs, quiet beat of silence on the headline",5),
S(39,A4,"price-tag-centre","Free education in Germany.","Small label PUBLIC UNIVERSITY (Mist) top left","Large price tag (Signal outline) with EUR 0 TUITION, the tag swings on its string and a small sparkle sweeps across","Small chip HIGH CGPA (Amber) arriving from the right at 1.5 s","Tag drops in on its string with a swing (Snap)","Tag swings 8 degrees, sparkle sweeps across at 1 s; the CGPA chip slides in","Counter morph: EUR 0 morphs into the CGPA meter",8,"Cash-register ding reversed into a soft chime, sparkle sound",5,[{"from":4000,"to":0,"unit":"EUR tuition","display":"EUR 0"}]),
S(40,A4,"meter-left-building-right","High CGPA, public university.","Vertical CGPA meter filling to HIGH (Signal) with tick marks and a label CGPA","Arrow from the meter to the building","University building icon (columns and a pediment, Signal) with the door opening and a green glow","Meter bar fills in 20 frames (Out); the arrow draws; the building pops in with Snap","Meter reaches HIGH at 1 s, building door opens and glows; small grade chips (A, A, A) float up","Hazard stripe sweeps across",2,"Rising tone as the meter fills, door-open chime",5),
]
sb=[s for s in json.load(open('design/storyboard.json')) if s['id']<31]
sb+=new
for i,s in enumerate(sb):
    assert len(s['headline'].split())<=6,(s['id'],s['headline'])
    if i:
        assert s['layout']!=sb[i-1]['layout'],('layout',s['id'])
        assert s['transition_to_next']['id']!=sb[i-1]['transition_to_next']['id'],('tr',s['id'])
json.dump(sb,open('design/storyboard.json','w'),indent=2,ensure_ascii=False)
print(len(sb),'scenes; last id',sb[-1]['id'],[s['transition_to_next']['id'] for s in new])
