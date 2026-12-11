"""Appends storyboard blocks 71-80 (end of act 5, start of act 6) to design/storyboard.json. Re-runnable: replaces ids 71-80."""
import json
blocks={b['id']:b for b in json.load(open('transcript/blocks.json'))}
T={1:"Slide push",2:"Hazard wipe",3:"Iris",4:"Cut with flash",5:"Zoom through",6:"Bar reveal",7:"Fade through ink",8:"Counter morph"}
def S(id,layout,headline,L,C,R,mi,hold,mo,tr,sfx,inten,counters=None,lower=None):
    b=blocks[id]; A="5 The map" if id==71 else "6 Choose smart"
    d=dict(id=id,start=b['start'],end=b['end'],act=A,narration=b['narration'],headline=headline,layout=layout,
      graphic=dict(left=L,centre=C,right=R),motion_in=mi,hold=hold,out=mo,
      transition_to_next=dict(id=tr,name=T[tr]),sfx=sfx,music_intensity=inten)
    if counters: d['counters']=counters
    if lower: d['lower_third']=lower
    return d
new=[
S(71,"magnifier-over-pins","Many are good. Research location.","Row of four small university icons (Signal ticks) fading in one by one","Magnifier (Amber) sweeping across","Map pin with a question mark that the magnifier settles on","Icons pop in 3 frames apart (Out); the magnifier slides in from the left","Magnifier sweeps over the icons then locks onto the pin; pin pulses Amber","Four vertical bars wipe up",6,"Soft ticks per icon, scanning whoosh, a lock-on click",4),
S(72,"germany-map-pins","Germany is a big country.","Scale bar and compass tick (Mist) drawing in","Large simplified Germany outline (Line colour, Signal edge) scaling in from the middle","Five city pins dropping across the map with ripples","Outline draws on in 14 frames (Out); pins drop 4 frames apart with Snap","Ripples expand from each pin; the map slowly zooms 4 %","Slide push to the left",1,"Pencil draw, five soft pin drops",4),
S(73,"remote-pin-empty","Remote area. No employers.","Lone pin (Alarm) far from a cluster of dim city dots","Dashed circle around the lone pin with the label REMOTE (Mist)","Three empty briefcase outlines (Mist, dashed) that never fill","Dots appear; the lone pin drops with Snap (Out); briefcases fade in","Dashed circle pulses; briefcases flicker and stay empty; faint question marks drift","Fade through Ink",7,"Low drone, hollow knock for each empty briefcase",5),
S(74,"fewer-bars-down","Fewer jobs. Fewer interviews.","Bar chart labelled JOBS with bars shrinking (Signal to Alarm)","Large down arrow (Alarm) between the charts","Bar chart labelled INTERVIEWS with bars shrinking (Amber to Alarm)","Both charts grow in 10 frames (Out)","Bars shrink in a stagger; the arrow slides down and pulses; red tint rises on both","Hazard wipe",2,"Descending tone as the bars drop, a dull thud on the arrow",6),
S(75,"split-study-work","There are dual programs.","Book icon (Signal) in the left half of a circle","Circle split by a vertical Amber line with a spinning join","Briefcase icon (Amber) in the right half of the circle","Circle draws in 12 frames and snaps shut (Out)","Left half and right half rock into place; the join glows; tags STUDY and WORK appear","Cut with flash",4,"Two clicks that lock together, a bright chime on the join",5),
S(76,"week-calendar-halves","Study and work part-time.","Calendar week strip, Mon to Fri, with study blocks (Signal)","Brackets joining the days","Work blocks (Amber) filling alternate halves of each day, with a PART-TIME tag","Strip slides up from the bottom (Out); days pop in 3 frames apart","Study and work blocks fill in alternation, day by day; the tag pulses; the Vinoth lower third holds for 3 s","Counter morph",8,"Soft tick for each day, warm swell on the lower third",5,None,"Vinoth | Dual programs (blocks 76, 3 s, holds 3 s)"),
S(77,"contact-card-arrow-down","Reach out. Link below.","Contact card (Signal outline) with a chat bubble and the label ME AND MY TEAM","","Big down arrow (Amber) pointing to a link bar LINK BELOW","Card slides in from the left (Out); the chat bubble pops with Snap","Arrow bounces toward the link bar; the bar glows and a cursor taps it at 1.8 s","Zoom through",5,"Bubble pop, a bounce on the arrow, a tap click",5),
S(78,"gate-public-check","Study in Germany: choose public.","Arch gate (Signal outline) opening with PUBLIC on the lintel","","University icon behind the gate and a check that draws on the gate","Gate draws in; the doors swing open at 0.5 s (Snap)","Light spills through the doors; the check draws; icon rises into view","Slide push to the left",1,"Door creak, warm light swell, a success chime",5),
S(79,"private-crossed-out","Private? Forget that point.","Card PRIVATE (Mist outline) shrinking and dimming","Big cross (Alarm) drawing across the card","Small tag FORGET IT (Alarm) with a trash can that the card drops into","Card slides in from the left (Out); the cross draws at 0.8 s","Card shrinks and drops into the trash can; tag types in; the can lid closes","Bar reveal",6,"Dull thud for the cross, crumple and drop into the can",5),
S(80,"three-cards-row","Applied. Technical. Dual.","Card APPLIED SCIENCES (Signal) rising with a tick","Card TECHNICAL UNIVERSITY (Signal) rising with a tick, with a counter 3 PATHS above","Card DUAL PROGRAM (Signal) rising with a tick","Cards rise 5 frames apart with Snap (Out); counter ticks 0 to 3","Ticks draw one by one; a Signal bar underlines all three; the counter lands on 3","Hazard wipe",2,"Three rising ticks, a confident chime on the counter",5,[{"from":0,"to":3,"unit":"paths","display":"3"}]),
]
sb=[s for s in json.load(open('design/storyboard.json')) if s['id']<71]+new
for i,s in enumerate(sb):
    assert len(s['headline'].split())<=6,(s['id'],s['headline'])
    if i:
        assert s['layout']!=sb[i-1]['layout'],('layout',s['id'])
        assert s['transition_to_next']['id']!=sb[i-1]['transition_to_next']['id'],('tr',s['id'])
json.dump(sb,open('design/storyboard.json','w'),indent=2,ensure_ascii=False)
print(len(sb),'scenes; last id',sb[-1]['id'],[s['transition_to_next']['id'] for s in new])
