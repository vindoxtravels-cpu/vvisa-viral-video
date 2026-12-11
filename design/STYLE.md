# STYLE — "Vinoth" Germany student warning

Rules from BRIEF.md apply: faceless graphics only, 1920x1080, 30 fps, one new frame every 3 s (90 video frames).
Sample look: `design/title_sample.png` (source: `design/title_sample.html`).

**Assumed topic and tone** (the brief fields were blank): a serious, urgent but credible warning for students planning to study in Germany. Palette is my choice. Change any value here and I'll apply it everywhere.

## 1. Palette
| Role | Name | Hex | Use |
|---|---|---|---|
| Background | Ink | `#0B1020` | every frame |
| Surface | Panel | `#131A33` | cards, chart bases |
| Lines / grid | Line | `#26304F` | grid, dividers, ring outlines |
| Text | Snow | `#F4F6FB` | headlines, body |
| Secondary text | Mist | `#9AA4C2` | captions, labels |
| Warning / risk | Alarm | `#FF3B4E` | dangers, "don't", key numbers on risk beats |
| Brand / emphasis | Amber | `#FFB020` | kickers, "Vinoth" mark, highlights |
| Solution / safe | Signal | `#2EE6A6` | the right choice, advice, positive numbers |

Rules: Ink background always. One accent colour per frame (Alarm, Amber or Signal). Text contrast stays above 7:1 on Ink. Add a soft radial glow of the accent at 20-30 % opacity behind the hero graphic.

## 2. Fonts (both free, SIL Open Font License)
- **Space Grotesk** (700 for headlines, 600 for labels). Files: `design/fonts/SpaceGrotesk-Variable.ttf`.
- **Inter** (400-600 for body and captions). Files: `design/fonts/Inter-Variable.ttf`.

## 3. Text sizes and safe area
Canvas 1920x1080. **Safe margin 80 px on all sides**: all text and key graphics stay inside x 80-1840, y 80-1000. Backgrounds and glows may bleed to the edge.

| Style | Font | Size / line height | Notes |
|---|---|---|---|
| Hero title | Space Grotesk 700 | 150 / 1.0, tracking -0.025em | max 3 lines, 6 words per line max |
| Headline | Space Grotesk 700 | 120 / 1.05 | main idea of a scene |
| Big number | Space Grotesk 700 | 220 / 1.0 | "18", "12,000", "992" |
| Subhead | Space Grotesk 600 | 72 / 1.15 | |
| Body | Inter 500 | 48 / 1.3 | max 2 lines, 20 words |
| Label / kicker | Space Grotesk 600 | 34, uppercase, tracking 0.22em | amber |
| Footnote | Inter 500 | 30 (minimum) | never smaller |

Text budget: one headline plus at most one supporting line per 3 s frame. Colour the one key word.

## 4. Icon and shape style
- Geometric, flat, **line icons**: 14 px stroke at 560 px icon size (scale the stroke with size), round caps and joins, no gradients inside icons.
- Light fill only as a 12 % tint of the stroke colour.
- Containers: circles and rounded rectangles (radius 28 px). Circle rings in Line colour; dashed ring (4 on / 22 off) for "scanning / pressure".
- Charts: flat bars and lines, 6 px lines, no 3D, no shadows. Numbers always labelled.
- Background texture: 120 px grid in Line colour at 28 % opacity, masked to fade at the edges.
- Warning motif: Alarm-and-Ink diagonal hazard stripe (135 deg, 24 px bands), used as a small bar only.
- No people, faces or hands. Concepts use symbols: calendar, clock, document, graduation cap, euro, house, map pin, gate, shield-check.

## 5. Easing and motion rules
| Name | Curve | Use |
|---|---|---|
| Out (default entry) | `cubic-bezier(0.16, 1, 0.3, 1)` | things arriving |
| In | `cubic-bezier(0.7, 0, 0.84, 0)` | things leaving |
| In-out | `cubic-bezier(0.65, 0, 0.35, 1)` | moves on screen |
| Snap (alarm) | `cubic-bezier(0.34, 1.56, 0.64, 1)` (small overshoot) | numbers, icons on warning beats, max 6 % overshoot |

- Entry 12-18 frames (0.4-0.6 s), exit 8-10 frames (0.27-0.33 s), stagger 3-4 frames between elements.
- Nothing moves linearly except the slow background drift (grid drifts 20 px over 3 s) and counters.
- Every frame holds still for at least 20 frames after its entry settles, so text can be read.
- No bounce, no spin, no motion blur over text. Shake is used only on Alarm hits, 6 frames, 8 px.
- Reading speed: 3 words per second maximum for on-screen text that is not in the narration.

## 6. Eight transitions for the 3-second cadence
Every transition is 8-12 frames and sits on the frame boundary (frames 80-90 of a scene overlap the next scene's frames 0-10). Vary them: never use the same transition twice in a row.

| # | Name | What happens | Easing | Best for |
|---|---|---|---|---|
| 1 | **Slide push** | New scene pushes the old one left 1920 px | In-out | default, continuing a thought |
| 2 | **Hazard wipe** | Alarm diagonal stripe sweeps across, revealing the next scene | In-out | a warning or "but" |
| 3 | **Iris** | Circle grows from the key icon to fill the frame | Out | focus on a new subject |
| 4 | **Cut with flash** | Hard cut plus 3-frame white 25 % flash | none | shock beats, big numbers |
| 5 | **Zoom through** | Scale 100 to 160 % on the old scene, new scene scales 70 to 100 % | In then Out | moving deeper into a topic |
| 6 | **Bar reveal** | Four vertical bars wipe up in a 3-frame stagger | Out | lists, steps |
| 7 | **Fade through ink** | Old scene dims to Ink, new scene fades up | In-out | calm acts, breath moments |
| 8 | **Counter morph** | A number counts to the next scene's number while the layout cross-slides | Out | money, dates, statistics |

Suggested use: act 1 and 3 mostly 2, 4, 5 (tense); acts 5 and 6 mostly 1, 3, 7 (calm); act 7 mostly 8, 2, 4.

## 7. Lower third: "Vinoth"
- **Position**: bottom-left, 80 px from left and bottom (box x 80-640, y 900-1000).
- **Design**: 100 px high bar in Panel `#131A33` with a 6 px Amber left edge. Inside: a 20 px Amber dot, then "Vinoth" in Space Grotesk 700, 44 px, Snow. Second line (optional): a short role line in Inter 500, 28 px, Mist, such as "Study in Germany".
- **Motion**: edge wipes in 10 frames (Out), text fades in over 8 frames with a 4-frame delay. Holds 4 s. Exits in 8 frames (In).
- **When**: scene 2 (3-6 s) as the introduction, again at 3:47 (block 76, "reach out to me and my team") and at 5:06 (block 103, "find me on Instagram").
- Do not show it over text-heavy scenes: move to bottom-right if the scene's text sits bottom-left.

## 8. End card (5:24 to 5:41, blocks 109-114)
- Layout: Ink background with the grid. Centre: "Vinoth" in Space Grotesk 700 at 150 px with an Amber dot before it. Under it, a line in Mist: "Study in Germany: plan before you go." (Inter 500, 48 px).
- Three Panel cards in a row, each 480 x 160 px with a line icon: **Subscribe**, **Comment "Germany"**, **Link in the description**. The labels follow what is said in the audio.
- Motion: name arrives with Out (18 frames), cards stagger in 4 frames apart. A slow ring pulses behind the name (dashed ring, 6 s loop). Music swells at the card reveal and fades to silence on the last frame.
- Holds still for the final 8 s. Final 15 frames fade to Ink.

## 9. Emotional tone per act (for music and SFX)
Timecodes snap to the 3 s block grid (block 1 = 0:00-0:03). Speech ends at 5:23; 5:24-5:41 is the outro.

| Act | Time | Blocks | Tone | Music | SFX |
|---|---|---|---|---|---|
| 1. Hook: the 18-month trap | 0:00-0:30 | 1-10 | Tense, urgent, uneasy | Low drone, slow pulse at 70 bpm, no melody; sparse high tick | Clock tick, low sub-hit on "18 months" and "Uber Eats", paper rustle |
| 2. Prepare: learn German first | 0:30-0:57 | 11-19 | Firm, instructive | Pulse becomes a steady beat at 90 bpm, tension kept | Soft click on each point, short whoosh on transitions |
| 3. The shift: Germany has changed | 0:57-1:42 | 20-34 | Alarm, rising pressure, peak tension | Beat intensifies; riser at 1:00 ("Demat test"); hard drop on "Canada" | Alarm ping, riser, impact hit, stamp "denied" at 1:43 |
| 4. The fork: private vs public | 1:42-2:45 | 35-55 | Analytical, sceptical, a little dry | Lighter, muted pluck tempo with a thinner beat | Cash-register tick on tuition, UI clicks on research, soft "no" buzz on consultants |
| 5. The map: university types | 2:45-3:33 | 56-71 | Calm, clear, guiding | Music opens up: warm pad plus soft arpeggio, major key | Map-pin pops, gentle whoosh, chime on "top level" |
| 6. Choose smart: location, dual programs, help | 3:33-4:06 | 72-82 | Practical, hopeful | Melody in, bright but quiet | Pin drop, success chime at "dual programs", notification ding at the link |
| 7. New hurdles: money and rent | 4:06-4:51 | 83-97 | Heavy, pressure returns | Back to the dark tone of act 1, lower and slower | Coin clinks, vault thud on "12,000 euros", stamp on "APS" |
| 8. Resolve: the way through | 4:51-5:24 | 98-108 | Confident, warm, reassuring | Full theme, builds toward the finish; drops under speech | Door unlock, checkmark chime, soft applause-like swell on "All the best" |
| 9. End card | 5:24-5:41 | 109-114 | Settled, grateful | Music swells then fades out, tail ends on the last frame | Light shimmer on each card reveal |

Mix notes: music sits 18-20 dB under the voice and ducks a further 6 dB while speech is present (attack 80 ms, release 400 ms). SFX peak 8 dB below the voice. Silence is allowed: leave 0.3 s of space before each major hit.
