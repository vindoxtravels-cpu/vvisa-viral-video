# /sfx

- `<name>.wav` - 53 synthesised sound effects (mono, 48 kHz). 40 are used in the storyboard.
- `music_tense.wav`, `music_neutral.wav`, `music_hopeful.wav` - synthesised looping beds (10-12 s, seamless).
- `cues.json` - every SFX placement (time in seconds, sound, scene, source text from storyboard.json).
- `_work/` - envelope files used by the mix (safe to delete; rebuilt by the script).

## Using your own royalty-free music
Put one file per mood in `sfx/music/` named exactly: `tense.wav|mp3`, `neutral.wav|mp3`, `hopeful.wav|mp3`
(tense = acts 1, 3, 7; neutral = acts 2, 4; hopeful = acts 5, 6, 8, 9 incl. the end card).
Then run `python3 scripts/build_audio.py`. Your file replaces the synthesised bed and is looped to length, so
use a seamless loop of 8-30 s (or a longer track, which will simply loop at its end).
The mix level is set relative to the voice, so no gain adjustment is needed for typical mastered music.

Rebuild everything: `python3 scripts/build_audio.py --rebuild-beds`. SFX only: `--sfx-only`.
