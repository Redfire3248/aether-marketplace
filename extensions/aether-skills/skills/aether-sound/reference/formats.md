# .sfx and .song

## A sound effect (`.sfx`)

```json
{ "aether": "sfx", "version": 1, "name": "coin",
  "layers": [
    { "wave": "square", "notes": "B5 E6", "step": 0.07, "sustain": 0.12, "decay": 0.25, "duty": 0.5, "vol": 0.6 }
  ],
  "fx": { "echo": 0, "echoTime": 0.12, "echoFeedback": 0.35, "reverb": 0, "vol": 0.8, "normalize": true } }
```

Up to four layers play together (a tone and a noise burst make a punch, a hit, a gunshot). Every field has a
default, so a layer only needs what differs:

| field | default | what it does |
|---|---|---|
| `on` | true | the layer plays |
| `wave` | `"square"` | `square`, `pulse`, `saw`, `triangle`, `sine`, `noise`, `pink` (soft noise), `brown` (rumble), `metal` |
| `freq`, `end` | 440, 440 | pitch in Hz at the start and the end: a slide (up for jumps and power-ups, down for hits and falls) |
| `curve` | `"exp"` | how it slides: `exp` (natural) or `lin` |
| `notes`, `step` | `""`, 0.08 | a little melody instead (`"C5 E5 G5 C6"`), `step` seconds each: coins, fanfares, menus |
| `duty`, `dutySweep` | 0.5, 0 | the square's width (0.125 thin and nasal, 0.5 full); sweep changes it over time |
| `delay` | 0 | seconds before the layer starts |
| `attack`, `sustain`, `decay` | 0, 0.08, 0.2 | the volume's shape in seconds: fade in, hold, fade out |
| `punch` | 0 | a louder start |
| `vol` | 0.6 | the layer's volume |
| `vib`, `vibSpeed` | 0, 6 | wobble in pitch (0.05 gentle, 0.25 wild) and how fast |
| `fm`, `fmRatio` | 0, 2 | bell and metal tones (fm 2 to 5) |
| `repeat` | 0 | replays the slide this many times (alarms, power-ups) |
| `lp`, `lpEnd`, `res` | 20000, 20000, 0 | a low-pass filter (Hz) that can sweep; `res` makes it ring |
| `hp` | 0 | a high-pass filter (Hz): thinner, clickier |
| `drive` | 0 | grit and distortion (0 to 1) |
| `bits`, `rate` | 16, 1 | lo-fi: fewer bits, a lower sample rate (8 and 0.5 sound like an old console) |

`fx`: `echo` (0 to 1), `echoTime` (s), `echoFeedback`, `reverb` (0 to 1), `vol`, `normalize` (makes every sound
equally loud; keep it on).

Quick shapes: **jump** square 220 to 660 Hz in 0.2 s. **hit** saw 520 to 140 Hz with a little vib. **explosion**
noise with a falling `lp` plus a low sine. **laser** saw 1500 to 160 Hz. **click** a 1 ms noise or square blip
with `hp` 800. **footstep** brown noise 0.06 s with `lp` 900.

## A song (`.song`)

```json
{ "aether": "song", "version": 1, "name": "level", "bpm": 150, "bars": 8, "steps": 16, "swing": 0, "loop": true,
  "master": { "volume": 0.8, "reverb": 0.18 },
  "tracks": [
    { "name": "Lead", "instrument": "chip", "volume": 0.75, "pan": 0.15,
      "notes": [ { "s": 0, "n": 71, "l": 1, "v": 0.8 }, { "s": 1, "n": 74, "l": 1, "v": 0.8 } ] },
    { "name": "Bass", "instrument": "bass", "volume": 0.8, "pan": 0, "notes": [ { "s": 0, "n": 38, "l": 2, "v": 0.9 } ] },
    { "name": "Drums", "instrument": "drums", "volume": 0.7, "pan": 0,
      "notes": [ { "s": 0, "n": 36, "v": 0.9 }, { "s": 4, "n": 38, "v": 0.8 }, { "s": 2, "n": 42, "v": 0.4 } ] }
  ] }
```

- Time is in **steps**: `steps` per bar (16 means sixteenth notes in 4/4), `bars` long. A note's `s` is its step
  from the start (bar 2 beat 1 is step 16), `l` its length in steps, `n` a MIDI note (60 is middle C, 69 is A
  440, +12 an octave up), `v` its velocity (0 to 1).
- Instruments: `lead` (square), `pluck`, `chip` (arpeggio), `bass`, `sawbass`, `pad`, `strings`, `bell`, `organ`,
  `flute`, `drums`, and `sample` (one of your sounds: `"sample": "assets/sounds/meow.sfx"`, played at any pitch).
- Drums: `n` picks the drum: 36 kick, 38 snare, 39 clap, 42 hi-hat, 46 open hat, 45 low tom, 48 high tom, 49 crash.
- A track can change its instrument's sound with `"synth": { "cutoff": 1200, "a": 0.01, "r": 0.3 }`.
- `loop: true` songs loop without a gap (the echo tail wraps to the start).

Writing music: pick a key and stay in it (C major: C D E F G A B, A minor for darker), chords that move every bar
or two (I V vi IV), the bass on the chord's root on beats, drums with a kick on 1 and 3 and a snare on 2 and 4, and
a lead that repeats a short idea with small changes. Or start with `sound.js song <style>` and rework it.
