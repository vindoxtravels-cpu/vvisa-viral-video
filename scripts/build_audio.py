#!/usr/bin/env python3
"""Synthesises every SFX + three music beds, places SFX from design/storyboard.json, ducks the music under the voice,
and writes out/mix.wav (-14 LUFS). Pure Python + ffmpeg (no numpy).  Usage: python3 scripts/build_audio.py [--sfx-only]

Outputs: sfx/<type>.wav, sfx/music_{tense,neutral,hopeful}.wav, sfx/cues.json, out/mix.wav
Royalty-free music: drop tense|neutral|hopeful .wav/.mp3 into sfx/music/ and re-run; those replace the synthesised beds.
"""
import array, glob, json, math, os, random, re, struct, subprocess, sys, wave

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
SFX = os.path.join(ROOT, "sfx"); OUT = os.path.join(ROOT, "out")
WORK = os.path.join(SFX, "_work"); os.makedirs(WORK, exist_ok=True); os.makedirs(os.path.join(SFX, "music"), exist_ok=True); os.makedirs(OUT, exist_ok=True)
SR = 48000
TAU = 2 * math.pi
rnd = random.Random(7)

# ---------------------------------------------------------------- DSP helpers
def N(sec): return int(sec * SR)
def zeros(sec): return [0.0] * N(sec)
def peak_norm(x, p=0.9):
    m = max((abs(v) for v in x), default=0) or 1
    return [v * p / m for v in x]
def noise(sec): return [rnd.uniform(-1, 1) for _ in range(N(sec))]
def sine(f, sec, ph=0.0): return [math.sin(TAU * f * i / SR + ph) for i in range(N(sec))]
def sweep(f0, f1, sec, expo=True):
    n = N(sec); ph = 0.0; out = []
    for i in range(n):
        u = i / max(1, n - 1)
        f = f0 * (f1 / f0) ** u if expo else f0 + (f1 - f0) * u
        ph += TAU * f / SR; out.append(math.sin(ph))
    return out
def decay(x, tau, attack=0.002):
    a = max(1, N(attack)); return [v * min(1, i / a) * math.exp(-i / SR / tau) for i, v in enumerate(x)]
def shape(x, pts):
    """piecewise-linear amplitude envelope; pts = [(t_frac, gain), ...]"""
    n = len(x); out = []; k = 0
    for i, v in enumerate(x):
        u = i / max(1, n - 1)
        while k < len(pts) - 2 and u > pts[k + 1][0]: k += 1
        (u0, g0), (u1, g1) = pts[k], pts[k + 1]
        g = g0 + (g1 - g0) * min(1, max(0, (u - u0) / max(1e-9, u1 - u0)))
        out.append(v * g)
    return out
def lp(x, fc):
    a = 1 - math.exp(-TAU * fc / SR); y = 0.0; out = []
    for v in x: y += a * (v - y); out.append(y)
    return out
def hp(x, fc):
    l = lp(x, fc); return [v - w for v, w in zip(x, l)]
def bp(x, lo, hi): return lp(hp(x, lo), hi)
def lp_sweep(x, f0, f1):
    n = len(x); y = 0.0; out = []
    for i, v in enumerate(x):
        fc = f0 * (f1 / f0) ** (i / max(1, n - 1)); a = 1 - math.exp(-TAU * fc / SR)
        y += a * (v - y); out.append(y)
    return out
def mix(*xs, gains=None):
    n = max(len(x) for x in xs); out = [0.0] * n
    for k, x in enumerate(xs):
        g = gains[k] if gains else 1.0
        for i, v in enumerate(x): out[i] += v * g
    return out
def at(x, t, total):
    out = [0.0] * N(total); s = N(t)
    for i, v in enumerate(x):
        if s + i < len(out): out[s + i] += v
    return out
def delay(x, t): return [0.0] * N(t) + x
def reverb(x, tail=0.5, wet=0.3):
    out = x + [0.0] * N(tail)
    for d, g in ((0.029, 0.5), (0.043, 0.4), (0.067, 0.3), (0.101, 0.2)):
        s = N(d)
        for i in range(len(x)): out[i + s] += x[i] * g * wet
    return out
def fade_ends(x, a=0.005):
    n = N(a); out = list(x)
    for i in range(min(n, len(out))): out[i] *= i / n; out[-1 - i] *= i / n
    return out
def square(f, sec): return [1.0 if math.sin(TAU * f * i / SR) >= 0 else -1.0 for i in range(N(sec))]
def saw(f, sec): return [2 * ((f * i / SR) % 1.0) - 1 for i in range(N(sec))]
def bell(f, sec, tau=0.9, parts=((1, 1), (2.76, .5), (5.4, .25), (8.9, .12))):
    return decay(mix(*[sine(f * r, sec) for r, _ in parts], gains=[g for _, g in parts]), tau)

# ---------------------------------------------------------------- SFX recipes (all return mono lists, peak-normalised)
def tick(f=2400): return peak_norm(mix(decay(hp(noise(0.03), 1500), 0.004), decay(sine(f, 0.03), 0.006), gains=[1, .6]))
def tock(): return tick(1500)
def click(): return peak_norm(mix(decay(bp(noise(0.05), 500, 3500), 0.008), decay(sine(900, 0.05), 0.01), gains=[1, .5]))
def lock_click(): return peak_norm(mix(click(), delay(click(), 0.08), gains=[1, .8]))
def pop(): return peak_norm(decay(sweep(750, 200, 0.12), 0.03))
def bubble_pop(): return peak_norm(decay(sweep(300, 1100, 0.09), 0.035))
def chime(): return peak_norm(bell(784, 1.6, 0.7))
def bright_chime(): return peak_norm(bell(1175, 1.6, 0.55))
def success(): return peak_norm(mix(bell(659, 1.5, .6), delay(bell(988, 1.6, .65), 0.14), gains=[.8, 1]))
def ding(): return peak_norm(decay(mix(sine(1568, 1.0), sine(3136, 1.0), gains=[1, .25]), 0.35))
def bell_ding(): return peak_norm(bell(1046, 1.8, 0.8))
def whoosh(): return peak_norm(shape(lp_sweep(noise(0.7), 250, 5000), [(0, 0), (.45, 1), (1, 0)]))
def whoosh_low(): return peak_norm(shape(lp_sweep(noise(0.9), 120, 1400), [(0, 0), (.5, 1), (1, 0)]))
def swipe(): return peak_norm(shape(bp(noise(0.4), 600, 5000), [(0, 0), (.3, 1), (1, 0)]))
def riser(): return peak_norm(shape(mix(lp_sweep(noise(0.5), 300, 9000), sweep(180, 1400, 0.5), gains=[1, .5]), [(0, 0), (.85, 1), (1, .9)]))
def tone_rise(): return peak_norm(shape(mix(sweep(130, 420, 0.8, False), sweep(131, 422, 0.8, False)), [(0, 0), (.7, 1), (1, 0)]))
def tone_fall(): return peak_norm(decay(sweep(520, 110, 0.7), 0.3))
def sub_hit():
    x = mix(decay(sweep(110, 42, 0.8), 0.28), decay(lp(noise(0.8), 180), 0.08), gains=[1, .6]); return peak_norm(x)
def impact(): return peak_norm(reverb(mix(sub_hit(), decay(lp(noise(0.5), 1800), 0.12)), 0.7, 0.5))
def thud(): return peak_norm(mix(decay(sweep(120, 55, 0.3), 0.08), decay(lp(noise(0.3), 400), 0.03), gains=[1, .5]))
def dull_thud(): return peak_norm(decay(lp(sweep(90, 50, 0.35), 200), 0.1))
def stamp(): return peak_norm(mix(thud(), delay(tick(1200), 0.0), decay(lp(noise(0.2), 900), 0.03), gains=[1, .4, .5]))
def buzz(): return peak_norm(shape(lp(mix(square(110, 0.4), square(165, 0.4), gains=[1, .5]), 1500), [(0, 0), (.05, 1), (.85, 1), (1, 0)]))
def alarm_ping(): return peak_norm(mix(decay(sine(1760, 0.3), 0.08), delay(decay(sine(1760, 0.3), 0.08), 0.18), gains=[1, .9]))
def coin(): return peak_norm(mix(decay(sine(2637, 0.4), 0.09), decay(sine(3520, 0.4), 0.07), decay(hp(noise(0.02), 3000), 0.004), gains=[1, .6, .4]))
def cash(): return peak_norm(mix(tick(1800), delay(ding(), 0.07), gains=[1, .8]))
def rustle():
    x = bp(noise(0.55), 1500, 7000); out = []
    g = 0.0
    for i, v in enumerate(x):
        if i % 700 == 0: g = rnd.uniform(.2, 1)
        out.append(v * g * math.sin(math.pi * i / len(x)))
    return peak_norm(out)
def creak():
    n = N(0.8); ph = 0.0; out = []
    for i in range(n):
        f = 95 + 60 * (i / n) + 6 * math.sin(i / SR * 45); ph += TAU * f / SR
        out.append((2 * ((ph / TAU) % 1) - 1) * (0.6 + 0.4 * math.sin(i / SR * 60)))
    return peak_norm(shape(lp(out, 900), [(0, 0), (.1, 1), (.8, .8), (1, 0)]))
def swell():
    pad = mix(*[saw(f, 2.4) for f in (220, 329.6, 440, 523.3)], gains=[.4, .3, .3, .2])
    return peak_norm(shape(lp(pad, 1600), [(0, 0), (.55, 1), (1, 0)]))
def crowd():
    n = lp(noise(2.0), 2400); out = []
    for i, v in enumerate(n):
        pop_ = 1 + (3 if rnd.random() < 0.002 else 0); out.append(v * pop_)
    return peak_norm(shape(out, [(0, 0), (.5, 1), (1, 0)]), 0.8)
def sparkle():
    xs = [delay(decay(sine(rnd.choice([2637, 3136, 3520, 4186, 5274]), 0.4), 0.12), i * 0.07) for i in range(7)]
    return peak_norm(mix(*xs))
def shimmer(): return peak_norm(reverb(mix(sparkle(), bell(1568, 1.4, .6), gains=[1, .4]), 0.6, 0.4))
def footsteps(): return peak_norm(mix(*[delay(dull_thud(), i * 0.32) for i in range(4)], gains=[1, .8, 1, .8]))
def keyboard():
    t = 0.0; xs = []
    for _ in range(7): xs.append(delay(tick(rnd.choice([1800, 2200, 2600])), t)); t += rnd.uniform(.06, .13)
    return peak_norm(mix(*xs))
def engine(): return peak_norm(shape(lp(mix(saw(62, 1.0), saw(93, 1.0), noise(1.0), gains=[1, .5, .2]), 500), [(0, 0), (.2, 1), (.85, 1), (1, 0)]))
def glass_crack(): return peak_norm(mix(decay(hp(noise(0.3), 3500), 0.05), decay(sine(4200, 0.3), 0.08), delay(decay(hp(noise(0.2), 5000), 0.04), 0.05), gains=[1, .4, .6]))
def squeal():
    n = N(0.45); ph = 0.0; out = []
    for i in range(n):
        f = (1900 - 800 * i / n) + 25 * math.sin(i / SR * 40); ph += TAU * f / SR; out.append(math.sin(ph))
    return peak_norm(shape(out, [(0, 0), (.1, 1), (.8, .8), (1, 0)]), 0.7)
def heartbeat(): return peak_norm(mix(dull_thud(), delay(dull_thud(), 0.22), delay(dull_thud(), 0.9), delay(dull_thud(), 1.12), gains=[1, .7, 1, .7]))
def beep(): return peak_norm(mix(shape(sine(1000, 0.1), [(0, 0), (.1, 1), (.9, 1), (1, 0)]), delay(shape(sine(1250, 0.1), [(0, 0), (.1, 1), (.9, 1), (1, 0)]), 0.13)))
def blip(): return peak_norm(shape(sine(820, 0.06), [(0, 0), (.15, 1), (.7, 1), (1, 0)]))
def pin_drop(): return peak_norm(mix(pop(), delay(decay(sine(1200, 0.2), 0.05), 0.0), delay(dull_thud(), 0.1), gains=[1, .3, .6]))
def paper_tear(): return peak_norm(shape(hp(noise(0.45), 2500), [(0, 0), (.1, 1), (.9, .5), (1, 0)]))
def rewind():
    n = N(0.7); ph = 0.0; out = []
    for i in range(n):
        f = (2200 * math.exp(-3 * i / n)) * (1 + 0.1 * math.sin(i / SR * 60)); ph += TAU * f / SR; out.append(math.sin(ph) * 0.6 + (rnd.uniform(-1, 1)) * 0.2)
    return peak_norm(shape(out, [(0, 0), (.1, 1), (1, 0)]), 0.8)
def whoosh_thunk(): return peak_norm(mix(whoosh(), delay(thud(), 0.45), gains=[.8, 1]))
def crackle():
    out = [0.0] * N(0.8)
    for i in range(N(0.8)):
        if rnd.random() < 0.003: out[i] = rnd.uniform(-1, 1)
    return peak_norm(bp(out, 1000, 5000))
def pencil():
    x = bp(noise(0.55), 2500, 8000); return peak_norm([v * (0.5 + 0.5 * math.sin(i / SR * 38)) ** 2 * math.sin(math.pi * i / len(x)) for i, v in enumerate(x)])
def ticks_up(): return peak_norm(mix(*[delay(tick(1600 + 350 * i), i * 0.11) for i in range(5)]))
def clock(): return peak_norm(mix(tick(2600), delay(tick(1900), 0.5), gains=[1, .8]))
def ocean(): return peak_norm(shape(lp(noise(1.8), 700), [(0, 0), (.5, 1), (1, 0)]), 0.6)
def key_unlock(): return peak_norm(mix(lock_click(), delay(bright_chime(), 0.12), gains=[1, .6]))
def megaphone(): return peak_norm(shape(bp(mix(noise(0.6), saw(300, 0.6), gains=[1, .6]), 700, 3000), [(0, 0), (.1, 1), (.9, 1), (1, 0)]))
def scan(): return peak_norm(shape(mix(sweep(600, 1800, 0.5, False), sweep(1800, 600, 0.5, False)), [(0, 0), (.1, 1), (.9, 1), (1, 0)]), 0.6)
def drone_hit(): return peak_norm(shape(lp(saw(55, 1.2), 400), [(0, 0), (.2, 1), (1, 0)]))

RECIPES = {n: f for n, f in list(globals().items()) if callable(f) and n in (
    "tick tock click lock_click pop bubble_pop chime bright_chime success ding bell_ding whoosh whoosh_low swipe riser tone_rise tone_fall sub_hit impact thud dull_thud stamp buzz alarm_ping coin cash rustle creak swell crowd sparkle shimmer footsteps keyboard engine glass_crack squeal heartbeat beep blip pin_drop paper_tear rewind whoosh_thunk crackle pencil ticks_up clock ocean key_unlock megaphone scan drone_hit").split()}
# relative level of each sound (dB re the SFX ceiling); ticks/clicks are quieter, hits at the ceiling
LEVEL = dict(tick=-9, tock=-9, click=-7, lock_click=-6, pop=-6, bubble_pop=-7, chime=-4, bright_chime=-5, success=-3, ding=-5, bell_ding=-4, whoosh=-6,
             whoosh_low=-5, swipe=-8, riser=-5, tone_rise=-6, tone_fall=-6, sub_hit=0, impact=0, thud=-2, dull_thud=-3, stamp=-1, buzz=-6, alarm_ping=-5,
             coin=-7, cash=-6, rustle=-9, creak=-8, swell=-8, crowd=-9, sparkle=-9, shimmer=-7, footsteps=-7, keyboard=-9, engine=-9, glass_crack=-5,
             squeal=-8, heartbeat=-5, beep=-8, blip=-8, pin_drop=-5, paper_tear=-8, rewind=-7, whoosh_thunk=-3, crackle=-10, pencil=-10, ticks_up=-8,
             clock=-8, ocean=-12, key_unlock=-5, megaphone=-8, scan=-10, drone_hit=-4)

# ---------------------------------------------------------------- storyboard text -> cues
# ordered (regex, sound). First match wins per fragment. 'None' means a music/ambience note handled by the beds.
RULES = [
    (r"\b(music|tail|silence)\b", None), (r"reverb|echo", None),
    (r"riser|rising tone|rising tension|rising whoosh|tension build|^build|build\b", "riser"),
    (r"clock-rewind|rewind", "rewind"), (r"clock|tick-tock|ticking", "clock"),
    (r"whoosh-thunk", "whoosh_thunk"), (r"sub-hit", "sub_hit"), (r"drone", "drone_hit"),
    (r"vault|clunk", "impact"), (r"impact|hard .*hit|strike|slam", "impact"),
    (r"stamp|press", "stamp"), (r"heavy|dull|knock|thud|weight|metal|clang", "thud"),
    (r"alarm|alert|warning|siren", "alarm_ping"), (r"buzz|miss|rejected|descending|falling tone|sinking", "buzz"),
    (r"glass|crack|shatter|crunch", "glass_crack"), (r"squeal|brake", "squeal"), (r"engine|motor|hum|whir", "engine"),
    (r"crumple|crackle|megaphone", "crackle"), (r"creak|door|wood", "creak"), (r"footstep", "footsteps"), (r"heartbeat", "heartbeat"),
    (r"cash-register|cash", "cash"), (r"coin|clink", "coin"), (r"lock-on|lock click|clasp|lock|click|snap|latch", "lock_click"),
    (r"unlock", "key_unlock"), (r"keyboard|typing|type", "keyboard"), (r"pencil|scratch|pen\b|writing", "pencil"),
    (r"paper|page|rustle|parchment|shuffle|sheet|envelope|falling-paper|tear", "rustle"),
    (r"scanner|scanning|beep|needle", "scan"), (r"blip|ping|notification", "blip"),
    (r"bubble|glass-bubble|question-mark", "bubble_pop"), (r"pop|bounce|drop|lands|landing|pin\b|pins|pin-drop", "pop"),
    (r"success|confirmation|sum-chime|relief|unlock chime|positive|confident|reassuring", "success"),
    (r"ding|bell", "bell_ding"), (r"chime|bright", "chime"),
    (r"sparkle|confetti|shimmer|glint", "sparkle"), (r"applause|crowd|murmur", "crowd"), (r"ocean|ambience", "ocean"),
    (r"swell|pad|arpeggio|warm|hopeful|calm", "swell"),
    (r"rising|rise|climb|run|up\b|fills|speeds|build", "ticks_up"),
    (r"whoosh|swipe|slide|flyby|plane|sweep|dissolve|flips|wipe|shift|passes|enters|route", "whoosh"),
    (r"tone", "tone_fall"), (r"tick|tap|ui|mouse|slot|pitch", "tick"),
]
NUM = {"two": 2, "three": 3, "four": 4, "five": 5, "nine": 9}
PLURAL = re.compile(r"ticks|clicks|pops|clinks|thuds|footsteps|dots|chips|steps|taps|hits")
def classify(frag):
    f = frag.lower().strip()
    for rx, name in RULES:
        if re.search(rx, f): return name
    return "__none__"
def cues_for(s):
    t0 = s["start"]; frags = [x for x in re.split(r"[;,]| then | and | as | when | while ", s["sfx"]) if x.strip()]
    items = []
    for fr in frags:
        name = classify(fr)
        if name in (None, "__none__"): continue
        cnt = 1
        for w, v in NUM.items():
            if re.search(rf"\b{w}\b", fr.lower()): cnt = v
        if cnt == 1 and (re.search(r"\b(each|per)\b", fr.lower()) or PLURAL.search(fr.lower())) and name in ("tick", "pop", "bubble_pop", "lock_click", "thud", "coin", "ticks_up", "blip", "click"): cnt = 3
        if name in ("ticks_up", "keyboard", "footsteps", "heartbeat", "clock", "sparkle", "crowd"): cnt = 1
        items.append((fr, name, min(cnt, 5)))
    if not items: items = [("(default)", "tick", 1)]
    cues = []; n = len(items)
    for k, (fr, name, cnt) in enumerate(items):
        fl = fr.lower()
        if name == "riser": t = 2.5
        elif re.search(r"\bexit|closes|out\b|dissolve", fl): t = 2.55
        elif re.search(r"\blast|final|lands|landing|banner|chime on|success", fl): t = min(2.2, 0.4 + 1.8 * (k + 1) / n)
        elif name in ("sub_hit", "impact", "stamp") and k == 0: t = 0.35
        else: t = 0.3 + 1.9 * k / max(1, n)
        for c in range(cnt): cues.append(dict(t=round(t0 + t + c * 0.2, 3), name=name, scene=s["id"], text=fr.strip()))
    tr = s["transition_to_next"]["id"]
    TR = {1: "whoosh", 2: "swipe", 3: "pop", 5: "whoosh", 6: "swipe", 8: "tick"}
    if tr in TR and s["id"] < 114: cues.append(dict(t=round(t0 + 2.62, 3), name=TR[tr], scene=s["id"], text=f"transition {tr}", quiet=True))
    if s["id"] in (109, 110): cues = [c for c in cues if c["name"] != "tick"]
    return cues

# ---------------------------------------------------------------- music beds (seamless loops)
def bed_loop(L, bpm_beats, builder):
    n = N(L); buf = [0.0] * n
    def add(x, t, g=1.0):
        s = int(t * SR)
        for i, v in enumerate(x): buf[(s + i) % n] += v * g
    builder(buf, add, L); return buf
def lf(f, L): return round(f * L) / L  # snap to an integer number of cycles per loop -> seamless
def tense_bed():
    bpm = 70; beat = 60 / bpm; L = beat * 12
    def build(buf, add, L):
        n = len(buf)
        for f, g in ((55, .5), (82.4, .3), (58.3, .12)):
            f = lf(f, L)
            for h, hg in ((1, 1), (2, .5), (3, .3), (4, .15)):
                for i in range(n): buf[i] += g * hg * math.sin(TAU * f * h * i / SR) * (0.8 + 0.2 * math.sin(TAU * i / n))
        kick = decay(sweep(90, 38, 0.5), 0.14)
        for b in range(12): add(kick, b * beat, 0.8 if b % 2 == 0 else 0.5)
        for b in range(0, 12, 4): add(decay(sine(3136, 0.15), 0.03), b * beat + beat * 0.5, 0.08)
        add(decay(lp(noise(L), 600), 3), 0, 0.0)
    return peak_norm(bed_loop(L, 12, build), 0.8)
def neutral_bed():
    bpm = 90; beat = 60 / bpm; L = beat * 16
    notes = [220, 261.6, 293.7, 329.6, 392]
    pat = [0, 2, 3, 2, 0, 3, 4, 3, 2, 0, 2, 3, 4, 3, 2, 1]
    def build(buf, add, L):
        n = len(buf)
        for f, g in ((110, .25), (164.8, .15)):
            f = lf(f, L)
            for i in range(n): buf[i] += g * math.sin(TAU * f * i / SR)
        for k, p in enumerate(pat):
            f = notes[p]; x = decay(mix(sine(f, 0.9), sine(f * 2, 0.9), gains=[1, .25]), 0.18)
            add(x, k * beat, 0.35)
        kick = decay(sweep(110, 48, 0.3), 0.08)
        for b in (0, 4, 8, 12): add(kick, b * beat, 0.45)
        hat = decay(hp(noise(0.06), 6000), 0.012)
        for b in range(16): add(hat, b * beat + beat / 2, 0.12)
    return peak_norm(bed_loop(L, 16, build), 0.8)
def hopeful_bed():
    bpm = 80; beat = 60 / bpm; L = beat * 16
    chords = [[261.6, 329.6, 392.0], [196.0, 246.9, 392.0], [220.0, 261.6, 329.6], [174.6, 220.0, 349.2]]
    def build(buf, add, L):
        for c, ch in enumerate(chords):
            for f in ch:
                x = lp(mix(saw(f, beat * 4 + 1.0), saw(f * 1.004, beat * 4 + 1.0), gains=[.5, .5]), 1100)
                x = shape(x, [(0, 0), (.25, 1), (.8, .9), (1, 0)])
                add(x, c * beat * 4 - 0.0, 0.25)
            for k in range(16):
                f = ch[k % 3] * (2 if k % 6 < 3 else 1); x = decay(mix(sine(f * 2, 0.8), sine(f * 4, 0.8), gains=[1, .15]), 0.22)
                add(x, c * beat * 4 + k * beat / 4, 0.18)
        kick = decay(sweep(100, 45, 0.3), 0.09)
        for b in (0, 8): add(kick, b * beat, 0.25)
    return peak_norm(bed_loop(L, 16, build), 0.8)

# ---------------------------------------------------------------- IO
def write_wav(path, x, sr=SR):
    with wave.open(path, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
        w.writeframes(struct.pack("<%dh" % len(x), *[int(max(-1, min(1, v)) * 32767) for v in x]))
def read_wav(path):
    with wave.open(path, "rb") as w:
        assert w.getsampwidth() == 2
        d = array.array("h"); d.frombytes(w.readframes(w.getnframes()))
        ch = w.getnchannels(); return [d[i] / 32768 for i in range(0, len(d), ch)], w.getframerate()
def sh(*a, **k):
    r = subprocess.run(a, capture_output=True, text=True, **k)
    if r.returncode: print(r.stderr[-1500:]); raise SystemExit(f"command failed: {' '.join(a[:4])}")
    return r

def main():
    sb = json.load(open(os.path.join(ROOT, "design/storyboard.json")))
    # 1. synthesise sfx
    lib = {}
    for name, fn in RECIPES.items():
        x = fade_ends(fn()); lib[name] = x; write_wav(os.path.join(SFX, f"{name}.wav"), x)
    print(f"{len(lib)} sfx wavs -> sfx/")
    cues = [c for s in sb for c in cues_for(s)]
    json.dump(cues, open(os.path.join(SFX, "cues.json"), "w"), indent=1)
    print(len(cues), "cues placed;", len({c['name'] for c in cues}), "distinct sounds used")
    if "--sfx-only" in sys.argv: return
    # 2. music beds
    beds = {}
    for mood, fn in (("tense", tense_bed), ("neutral", neutral_bed), ("hopeful", hopeful_bed)):
        p = os.path.join(SFX, f"music_{mood}.wav")
        if not os.path.exists(p) or "--rebuild-beds" in sys.argv:
            write_wav(p, fn()); print("bed", mood)
        user = glob.glob(os.path.join(SFX, "music", mood + ".*"))
        beds[mood] = user[0] if user else p
        if user: print("using your music for", mood, "->", user[0])
    # 3. voice
    voice_wav = os.path.join(WORK, "voice48.wav")
    sh("ffmpeg", "-v", "error", "-y", "-i", os.path.join(ROOT, "audio/voice.mp3"), "-ac", "1", "-ar", str(SR), "-c:a", "pcm_s16le", voice_wav)
    v, _ = read_wav(voice_wav); dur = len(v) / SR
    vpeak = max(abs(x) for x in v)
    vrms = math.sqrt(sum(x * x for x in v[::7]) / len(v[::7]))
    print(f"voice {dur:.3f}s peak {20*math.log10(vpeak):.1f} dBFS rms {20*math.log10(vrms):.1f} dBFS")
    # 4. sfx track: peak 8 dB under the voice peak
    ceiling = vpeak * 10 ** (-8 / 20)
    track = [0.0] * (N(dur) + SR)
    for c in cues:
        x = lib[c["name"]]; g = ceiling * 10 ** (LEVEL[c["name"]] / 20) * (0.6 if c.get("quiet") else 1)
        s = N(c["t"])
        for i, val in enumerate(x):
            if s + i < len(track): track[s + i] += val * g
    track = track[:N(dur)]
    write_wav(os.path.join(WORK, "sfx_track.wav"), track)
    # 5. envelopes at 2 kHz: speech ducking, per-scene intensity, mood gates
    E = 2000
    cuetimes = []
    for line in open(os.path.join(ROOT, "transcript/corrected.srt"), encoding="utf8").read().split("\n\n"):
        m = re.search(r"(\d+):(\d+):(\d+),(\d+) --> (\d+):(\d+):(\d+),(\d+)", line)
        if m:
            a = [int(x) for x in m.groups()]; cuetimes.append((a[0] * 3600 + a[1] * 60 + a[2] + a[3] / 1000, a[4] * 3600 + a[5] * 60 + a[6] + a[7] / 1000))
    spans = []
    for a, b in cuetimes:
        if spans and a - spans[-1][1] < 0.6: spans[-1][1] = b
        else: spans.append([a, b])
    n = int(dur * E) + 1
    speech = [0.0] * n
    for a, b in spans:
        for i in range(int(a * E), min(n, int(b * E))): speech[i] = 1.0
    duck = [0.0] * n; y = 0.0; atk = 1 - math.exp(-1 / (0.08 * E)); rel = 1 - math.exp(-1 / (0.4 * E))
    for i in range(n): y += (atk if speech[i] > y else rel) * (speech[i] - y); duck[i] = y
    DUCK_DB = 10
    MOOD = {1: "tense", 3: "tense", 7: "tense", 2: "neutral", 4: "neutral", 5: "hopeful", 6: "hopeful", 8: "hopeful", 9: "hopeful"}
    level = [0.0] * n; gates = {m: [0.0] * n for m in beds}
    for s in sb:
        act = int(s["act"].split()[0]); inten = 0.55 + 0.045 * s["music_intensity"]
        a, b = int(s["start"] * E), min(n, int((s["start"] + 3) * E))
        for i in range(a, b): level[i] = inten; gates[MOOD[act]][i] = 1.0
    for i in range(int((sb[-1]["start"] + 3) * E), n): level[i] = level[i - 1] if i else 0; gates[MOOD[9]][i] = 1.0
    def smooth(x, sec):
        a = 1 - math.exp(-1 / (sec * E)); y = x[0]; out = []
        for v in x: y += a * (v - y); out.append(y)
        return out
    for m in gates: gates[m] = smooth(gates[m], 0.5)
    level = smooth(level, 0.3)
    # music base: open (no speech) = -14 dB re voice rms; speech = -14 - DUCK_DB (= -24)
    base = vrms * 10 ** (-12 / 20)
    final = [0.0] * n
    END = dur
    for i in range(n):
        t = i / E; g = 10 ** (-DUCK_DB * duck[i] / 20)
        # outro swell from the end of speech, tail fades to silence on the last frame
        sw = 1.0 + 0.35 * min(1, max(0, (t - 324) / 3)) * (1 if t < END - 5 else 0)
        fo = min(1.0, max(0.0, (END - t) / 4.0))
        final[i] = level[i] * g * sw * fo * base
    def write_env(path, x):
        with wave.open(path, "wb") as w:
            w.setnchannels(1); w.setsampwidth(4); w.setframerate(E)
            w.writeframes(struct.pack("<%di" % len(x), *[int(max(0, min(1, v)) * 2147483647) for v in x]))
    # gates/level at float scale: pack level in 0..1 (final may exceed 1 only through the swell; clamp via headroom factor)
    HEAD = max(final) or 1
    env_final = os.path.join(WORK, "env_level.wav"); write_env(env_final, [v / HEAD for v in final])
    for m in gates: write_env(os.path.join(WORK, f"gate_{m}.wav"), gates[m])
    # 6. ffmpeg mix
    mus_gain = HEAD * 4.0  # bed peak 0.8 -> bed*rms ratio handled by normalising each bed to its rms below
    # normalise bed loudness: bed rms -> 1.0 reference so `base` (voice-rms-relative) is meaningful
    inputs = []; fc = []
    for k, (m, p) in enumerate(beds.items()):
        inputs += ["-stream_loop", "-1", "-i", p]
    for k, m in enumerate(beds): inputs += ["-i", os.path.join(WORK, f"gate_{m}.wav")]
    inputs += ["-i", env_final, "-i", voice_wav, "-i", os.path.join(WORK, "sfx_track.wav")]
    # bed rms measured via astats would need an extra pass; use a fixed reference: synthesised beds are peak 0.8 (~rms 0.2)
    ref = 0.2
    for k in range(3):
        fc.append(f"[{k}:a]aformat=sample_rates={SR}:channel_layouts=mono,atrim=0:{dur:.3f},asetpts=N/SR/TB[b{k}]")
        fc.append(f"[{3+k}:a]aresample={SR},aformat=channel_layouts=mono,atrim=0:{dur:.3f},asetpts=N/SR/TB[g{k}]")
        fc.append(f"[b{k}][g{k}]amultiply[m{k}]")
    fc.append("[m0][m1][m2]amix=inputs=3:normalize=0[mus0]")
    fc.append(f"[6:a]aresample={SR},aformat=channel_layouts=mono,atrim=0:{dur:.3f},asetpts=N/SR/TB[env]")
    fc.append("[mus0][env]amultiply[mus1]")
    fc.append(f"[mus1]volume={HEAD / ref:.5f},asplit=2[mus][musx]")
    fc.append(f"[7:a]aformat=channel_layouts=mono[voc]")
    fc.append(f"[8:a]aformat=channel_layouts=mono[sfx]")
    fc.append("[voc][sfx][mus]amix=inputs=3:normalize=0,aformat=channel_layouts=stereo,alimiter=limit=0.95[raw]")
    raw = os.path.join(WORK, "raw_mix.wav")
    sh("ffmpeg", "-v", "error", "-y", *inputs, "-filter_complex", ";".join(fc), "-map", "[raw]", "-ar", str(SR), "-c:a", "pcm_s24le", raw, "-map", "[musx]", "-ar", str(SR), "-c:a", "pcm_s16le", os.path.join(WORK, "music_stem.wav"))
    # 7. loudness: two-pass loudnorm to -14 LUFS, true peak -1.5
    r = sh("ffmpeg", "-hide_banner", "-y", "-i", raw, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-")
    j = json.loads(r.stderr[r.stderr.rfind("{"):r.stderr.rfind("}") + 1])
    af = (f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:"
          f"measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true:print_format=summary")
    sh("ffmpeg", "-v", "error", "-y", "-i", raw, "-af", af, "-ar", "48000", "-c:a", "pcm_s24le", os.path.join(OUT, "mix.wav"))
    print("out/mix.wav written; pre-norm", j["input_i"], "LUFS")

if __name__ == "__main__":
    main()
