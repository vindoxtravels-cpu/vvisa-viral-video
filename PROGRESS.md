# PROGRESS

Resume point: read BRIEF.md first, then continue from the first unchecked item.

## Setup
- [x] BRIEF.md written
- [x] PROGRESS.md created
- [x] Folders created: transcript, design, frames, clips, sfx, out (audio holds voice.mp3)

## Pipeline
- [x] Search transcript for the original creator name: none spoken in voice.srt (see transcript/rerecord_list.md)
- [x] Correct transcript to transcript/corrected.srt (229 cues, timestamps unchanged)
- [x] Unclear passages logged in transcript/unclear.md
- [ ] Resolve open questions in unclear.md (SRT ends 05:23 vs 5:41 audio; quantised timestamps; Demat/TestAS)
- [x] Split narration into 114 x 3 s blocks: transcript/blocks.json (script: scripts/split_blocks.py). Blocks 109-114 (324 s onward) have no narration because the SRT ends at 05:23
- [x] Timing checked against the audio: original cue timing is accurate (all 17 audio pauses fall within 0.5 s of a cue start, median 0.08 s). A re-time from fresh word timestamps was worse (13/17), so it was rejected (transcript/corrected_retimed_rejected.srt) and corrected.srt keeps the original timestamps. Speech ends at 323 s; 323-341 s is low-level background hum, not missing speech
- [x] Design system written: design/STYLE.md (palette, fonts, sizes, icons, easing, 8 transitions, lower third, end card, act tones). Sample look: design/title_sample.png. Look APPROVED by the owner. Fonts in design/fonts
- [ ] Storyboard all 114 scenes (design/storyboard.json). Done: blocks 1-70 (scripts sb_batch1-6.py). Next: blocks 71-114, appended to the same file
- [ ] Build scene frames: renderer built in frames/ (Remotion; run `node frames/render.mjs --from N --to M --out clips/x.mp4`). Test clips/test.mp4 (blocks 1-3) rendered OK. Bespoke layouts done: centre-hero, timeline-horizontal, left-text-right-card; all other layouts use a generic fallback until built
- [ ] Animate scene clips (clips/). Done: clip_01-clip_06 (blocks 1-60, 0:00-3:00), each 30.0 s, no audio. Next: storyboard blocks 61-70, then layouts and clip_07. Command: node frames/render_batch.mjs (skips clips that exist). Bespoke layouts exist for blocks 1-60 (blocks 61+ not built). Inter font 404 fixed via staticFile
- [ ] Sound effects and background score, ducked under the voice (sfx/)
- [ ] Assemble and render the final 1920x1080 30 fps video (out/)

## Log
- 2026-12-07: Brief and progress log created, folders set up. Stopped as instructed.
- 2026-12-07: corrected.srt, rerecord_list.md and unclear.md saved. No creator name found in the transcript.
- 2026-12-07: blocks.json written (114 blocks, 1499/1499 words assigned).
- 2026-12-07: Re-time tested (scripts/retime.py, model scripts/models/ggml-base.bin) and rejected. blocks.json rebuilt from original-timing corrected.srt (114 blocks, 109-114 have no speech).
- 2026-12-07: STYLE.md and title_sample.png created (assumed tone: serious, urgent but credible; palette my choice). 
- 2026-12-07: Owner approved the look (STYLE.md and title_sample.png). Next: storyboard all 114 scenes.
- 2026-12-07: storyboard.json written for blocks 1-19 (checked: no repeated layout or transition back to back, headlines <= 6 words). Stopped.
- 2026-12-07: Renderer tested: 270 frames (9 s, 1920x1080, 30 fps, h264, no audio) in 21.4 s = 0.079 s/frame including startup. Estimate for all 10,260 frames: about 14 min.
- 2026-12-07: Rendered clip_01.mp4 (blocks 1-10, 900 frames, 30.0 s, no audio) in 29.9 s total = 0.033 s/frame. Skip-if-exists tested. Stopped after this batch.
- 2026-12-07: Built bespoke layouts for blocks 4-10 (three-columns, left-headline-right-lock, number-over-icon-row, grid-left-text-right, diagonal-route, full-width-line-chart, arc-centre), fixed the Inter font loading, and re-rendered clip_01.mp4 (blocks 1-10, 30.0 s, 24.1 s render).
- 2026-12-07: Built bespoke layouts for blocks 11-19 (left-number-right-stack, ring-centre, split-top-bottom, centre-timer, two-cards, loop-centre, quote-left, bubble-cascade, headline-left-map-right) and rendered clip_02.mp4 (blocks 11-19, 810 frames, 27.0 s, no audio) in 23.4 s.
- 2026-12-07: storyboard.json extended to blocks 1-30 (batch 2 = blocks 20-30, act 3 'The shift', script scripts/sb_batch2.py). Rules checked. Next: build layouts for blocks 20-30 and render clip_02 (blocks 11-20) and clip_03 (21-30).
- 2026-12-07: Built layouts for blocks 20-30 and rendered clip_02 (blocks 11-20, re-rendered to 30 s, 25.1 s) and clip_03 (blocks 21-30, 23.8 s). Fixes after review: gauge needle direction, document stack position, arrow lane inside the safe margin.
- 2026-12-07: storyboard.json extended to blocks 1-40 (batch 3 = blocks 31-40; act 3 ends at block 34, act 4 'The fork' starts at block 35). Rules checked. Next: layouts for blocks 31-40 and render clip_04.
- 2026-12-07: Built layouts for blocks 31-40 and rendered clip_04.mp4 (blocks 31-40, 900 frames, 30.0 s, no audio) in 28.9 s. Fixed the envelope cut-off in block 34 after review.
- 2026-12-07: storyboard.json extended to blocks 1-50 (batch 4 = blocks 41-50, act 4). Rules checked. Next: layouts for blocks 41-50 and render clip_05.
- 2026-12-07: Built layouts for blocks 41-50 and rendered clip_05.mp4 (blocks 41-50, 900 frames, 30.0 s, no audio) in 25.4 s. Fixed the tuition counter wrapping in block 42 and the globe labels in block 47 after review.
- 2026-12-07: storyboard.json extended to blocks 1-60 (batch 5 = blocks 51-60; act 4 ends at block 55, act 5 'The map' starts at block 56). Website name shown as a generic placeholder because 'wyamgrad.com' is unconfirmed (unclear.md). Next: layouts for blocks 51-60 and render clip_06.
- 2026-12-07: Built layouts for blocks 51-60 and rendered clip_06.mp4 (blocks 51-60, 900 frames, 30.0 s, no audio) in 32.6 s. Fixed an overlapping label in block 58 after review.
- 2026-12-07: storyboard.json extended to blocks 1-70 (batch 6 = blocks 61-70, all act 5 'The map'). Rules checked. Next: layouts for blocks 61-70 and render clip_07.

- clip_07 done: blocks 61-70 (3:00-3:30). Layouts exist for blocks 1-70. Fixed block 63 toolbox lid/laptop overlapping headline. Storyboard done for 1-70. Next: storyboard blocks 71-80, then layouts and clip_08.

- Storyboard blocks 71-80 done (scripts/sb_batch7.py; block 71 closes act 5, 72-80 are act 6 "Choose smart"; Vinoth lower third at block 76). Storyboard now covers 1-80. Next: layouts for 71-80 and clip_08 on approval, then storyboard 81-90.

- clip_08 done: blocks 71-80 (3:30-4:00), layouts built for 71-80 (Layouts now exist for blocks 1-80; Vinoth lower third now shows its sub-line from the storyboard). Fixed label/legend/tag overlaps on blocks 74, 76, 78. Next: storyboard blocks 81-90, then layouts and clip_09.

- Storyboard blocks 81-90 done (scripts/sb_batch8.py; 81-82 close act 6, 83-90 are act 7 "New hurdles"; counters in block 84: 12,000 and 992 EUR). Storyboard now covers 1-90. Block 90 narration is garbled in the transcript; headline kept to the clear meaning (advertised rent vs what you pay). Next: layouts for 81-90 and clip_09 on approval, then storyboard 91-100.

- clip_09 done: blocks 81-90 (4:00-4:30), layouts built for 81-90 (layouts now exist for blocks 1-90). Next: storyboard blocks 91-100, then layouts and clip_10.

- Storyboard blocks 91-100 done (scripts/sb_batch9.py; 91-97 close act 7 "New hurdles", 98-100 open act 8 "Resolve"). Storyboard now covers 1-100. The unconfirmed exam name stays off screen (block 93 says "the test"); APS is shown because the narration names it. Next: layouts for 91-100 and clip_10 on approval, then storyboard 101-110 (end card 109-114, Vinoth lower third at block 103).

- clip_10 done: blocks 91-100 (4:30-5:00), layouts built for 91-100 (layouts now exist for blocks 1-100). Fixes: block 91 dots loop, 92 label, 100 staircase/building overlap. Next: storyboard blocks 101-110 (Vinoth lower third at block 103, end card 109-114), then layouts and clip_11.

- Storyboard blocks 101-110 done (scripts/sb_batch10.py; 101-108 close act 8 "Resolve", 109-110 start the end card). Vinoth lower third at block 103 ("Follow on Instagram"). Block 102 has a 95% counter. End card design decision: blocks 109-114 are ONE continuous scene (layout "endcard", absolute frame = (id-109)*90 + local frame, transition id 0 = none) so it can hold still as STYLE.md asks; blocks 111-114 are still to be added (storyboard.json covers 1-110). The renderer needs transition id 0 handled when building. No handle name or URL is shown for Instagram (none in the narration). Next: storyboard 111-114, layouts for 101-114 and clips 11-12 on approval, then SFX/score and final assembly.

- clips 11 and 12 done: blocks 101-110 (5:00-5:30) and 111-114 (5:30-5:42). Storyboard now complete: 114 scenes (blocks 111-114 added to sb_batch10.py as continuous end card, transition id 0). Layouts exist for all 114 blocks (EndCard uses absolute frame (id-109)*90+local; fade to Ink ends at end-card frame 508, i.e. 58 frames into block 114). All 12 clips are 90 frames per scene, no audio. NOTE for assembly: block 114 is rendered at full 90 frames; trim the final video to the voiceover length (340.915 s = 10,227.5 frames at 30 fps; 114 scenes = 342 s). Next: SFX and ducked score (sfx/), then final assembly with voice.mp3 and render to out/.

- Audio done (scripts/build_audio.py, pure Python + ffmpeg): 53 SFX wavs in sfx/ (40 used, 413 cues placed from storyboard text, list in sfx/cues.json), three looping beds (sfx/music_{tense,neutral,hopeful}.wav; tense = acts 1,3,7, neutral = 2,4, hopeful = 5,6,8,9), out/mix.wav (48 kHz stereo 24-bit, 340.915 s, voice.mp3 + SFX + music). Music sits ~25 dB under the voice while speech is present (10 dB duck, attack 80 ms, release 400 ms) and ~12-14 dB under in pauses/outro; SFX peaks 8 dB under the voice peak; risers end exactly at each scene boundary; two-pass loudnorm to -14.0 LUFS, true peak -1.5 dBTP. Own music: sfx/music/{tense,neutral,hopeful}.wav|mp3 then rerun (see sfx/README.md). Nothing has been auditioned by ear (no audio playback here) - levels were verified by measurement only. Next: final assembly (clips + out/mix.wav -> out/final.mp4, trimmed to 340.915 s).

- Final assembly done: out/final.mp4 = clips 01-12 concatenated + out/mix.wav, 1920x1080, 30 fps, H.264 (crf 18, yuv420p), AAC 192k stereo 48 kHz, 49 MB. Video 340.933 s (10,228 frames) vs audio 340.915 s: 18 ms difference (within 0.1 s, one frame of padding on the end card's black fade). Frame timestamps regular (every 1/30 s, no gaps or duplicates), both streams start at 0, full file decodes without errors. Sync drift: none measured (audio and video are both on exact frame/sample grids, no re-timing was applied). Not checked by ear/eye: SFX alignment to on-screen motion and the audio content itself.
