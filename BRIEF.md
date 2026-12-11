# BRIEF — Vinoth video (permanent rules)

> Re-read this file at the start of EVERY task. These rules do not change unless the owner edits this file.

## Role
Act as a senior graphic motion designer and video producer.

## Source material
- `audio/voice.mp3` — original voiceover, 5:41 (341 s). Never re-recorded, re-timed or replaced.
- `transcript/voice.srt` — Whisper transcript (also `.json`, `.tsv`, `.txt`, `.vtt` alongside).

## Rules

1. **Output** — faceless, graphics-only storytelling video. No footage, no photos, no faces. Motion graphics, type, shapes, icons, charts and illustration only.
2. **Format** — 16:9, 1920x1080, 30 fps.
3. **Pacing** — a new frame (scene) every 3 seconds. 341 s ≈ 114 frames (scenes), each 90 video frames long (3 s x 30 fps).
   - 114 x 90 = 10,260 video frames = 342 s, 1 s longer than the 341 s audio. Trim the final scene to end with the voiceover.
4. **Audio** — the voiceover is the original `voice.mp3`. Sound effects and a background score go under it, with the music ducked beneath the voice.
5. **Creator name** — every mention of the original creator `[ORIGINAL NAME / CHANNEL]` is replaced with **"Vinoth"**. This applies to on-screen text, captions, lower thirds, file names and metadata. Check the transcript for the original name before design starts.
6. **Folders** — `/transcript`, `/design`, `/frames`, `/clips`, `/sfx`, `/out`. (`/audio` holds the source voiceover.)
7. **Progress log** — keep `PROGRESS.md` up to date with what is finished, so work can resume after a stop. Update it after every completed step.

## Folder map
| Folder | Purpose |
|---|---|
| `audio/` | source `voice.mp3` |
| `transcript/` | Whisper outputs, name-replaced script, per-scene text |
| `design/` | style guide, palette, type, scene storyboard |
| `frames/` | the 114 scene frames (stills) |
| `clips/` | animated 3 s scene clips |
| `sfx/` | sound effects and background score |
| `out/` | final renders |
