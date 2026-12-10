# Sound Studio

Sound Studio makes the sounds and music for your games, with nothing recorded and nothing to download. It has two
parts:

| Part | Makes | Saves as |
| --- | --- | --- |
| **SFX Studio** | Sound effects: jumps, coins, lasers, hits, explosions, clicks | `.sfx` (and `.wav`) |
| **Music Studio** | Songs made of tracks: level, menu and boss music | `.song` (and `.wav`) |

Click **SFX** in the dock, or use the commands **SFX Studio** and **Open Music Studio**. A switch at the top goes
between **Music** and **Sound effects**. Only one song or sound plays at a time, **Space** plays and stops, and
**Ctrl+Z** and **Ctrl+Y** undo and redo.

Both are made by Aether's own synthesizer from numbers, so a sound is a tiny file you can keep changing, and what
you hear in the studio is exactly what the game plays.

## SFX Studio

### Start from a preset

The presets are grouped by kind of game. Click one to load it, then make it your own.

| Group | Presets |
| --- | --- |
| **Platformer** | Jump, Double jump, Land, Coin, Gem, Power-up, 1-up, Stomp, Hurt, Game over, Spring |
| **Action** | Laser, Heavy laser, Blaster, Gunshot, Shotgun, Explosion, Small explosion, Missile, Shield hit, Reload, Punch |
| **RPG** | Sword swing, Sword hit, Magic cast, Fireball, Ice, Heal, Level up, Chest open, Footstep, Door, Potion |
| **UI** | Click, Hover, Confirm, Back, Error, Notification, Typewriter, Toggle |
| **Sci-fi** | Teleport, Warp, Scanner, Alarm, Robot, Computer, Engine hum |
| **Horror** | Heartbeat, Drone, Creak, Jump scare, Whisper |
| **Nature** | Wind, Water drop, Splash, Thunder, Bird, Fire crackle |
| **Retro** | Blip, Select, Pickup, 8-bit hit, Victory |

That is 64 presets. **New** in a group makes a fresh sound of that kind (a little different each time), and
**Vary** makes a small random change to the sound you have. **This session** keeps the sounds you made, so you can
go back to one you liked.

### Layers

A sound has up to **four layers** that play together. A tone and a noise burst together make a punch, a hit or a
gunshot. **Add a layer** adds one, the switch on each turns it on or off, and **Remove** takes it away.

Each layer has:

| Setting | What it does |
| --- | --- |
| **Wave** | The kind of sound: square, pulse, saw, triangle, sine, noise, pink (soft noise), brown (rumble), metal |
| **Start**, **End** | The pitch at the start and the end (Hz): a slide. Up for jumps and power-ups, down for hits and falls |
| **Slide** | **curved** (natural) or **straight** |
| **Melody** | Notes in order instead of a slide, like `C5 E5 G5` (`_` is a rest), each a **step** long. For coins, fanfares and menus |
| **Duty**, **Duty sweep** | A square's width: 0.125 is thin and nasal, 0.5 is full; the sweep changes it over time |
| **Delay** | Seconds before the layer starts |
| **Attack**, **Sustain**, **Decay** | The volume's shape: fade in, hold, fade out (seconds) |
| **Punch** | A louder start |
| **Volume** | The layer's volume |
| **Vibrato**, its speed | A wobble in pitch (0.05 gentle, 0.25 wild) |
| **FM**, **FM ratio** | Bell and metal tones (FM 2 to 5) |
| **Repeat** | Plays the slide again this many times (alarms, power-ups) |
| **Low-pass**, its end, **Resonance** | Cuts the high part, and can sweep; resonance makes it ring |
| **High-pass** | Cuts the low part: thinner and clickier |
| **Drive** | Grit and distortion |
| **Bits**, **Rate** | Lo-fi: fewer bits and a lower sample rate sound like an old console |

A layer can also be a recorded voice (sounds that have one keep it).

**Effects** (for the whole sound): **echo** with its time and feedback, **reverb**, the volume, and **normalize**,
which makes every sound equally loud (keep it on).

### Quick recipes

| Sound | Try |
| --- | --- |
| **Jump** | Square, 220 up to 660 Hz in 0.2 s |
| **Coin** | Square with the melody `B5 E6`, short steps |
| **Hit** | Saw, 520 down to 140 Hz, a little vibrato |
| **Explosion** | Noise with a low-pass that falls, plus a low sine layer |
| **Laser** | Saw, 1500 down to 160 Hz |
| **Click** | A very short noise or square blip, with a high-pass at 800 |
| **Footstep** | Brown noise for 0.06 s, low-pass 900 |

> Lower pitch sounds bigger; a shorter decay sounds snappier. Keep effects short: most game sounds are 0.05 to 1
> second.

### Save and use

- **Save** (**Ctrl+S**) keeps the `.sfx`, so you can open it later and keep changing it.
- **Export a WAV file** makes a `.wav` for anything else.
- **Add to game** saves the WAV and the `.sfx` into the open game's `assets/sounds` folder.

## Music Studio

A song is made of **tracks**, like a small music studio. Each track is one instrument playing its notes on a grid.

### Compose

**Compose** (a new song in a style) writes a whole song for you: **Adventure**, **Chiptune**, **Dungeon**,
**Cave**, **Boss fight** or **Calm**. Press it again for another. Then change what you like.

### Tracks

**TRACKS** lists the song's tracks. For each one:

- Its **instrument**: Lead (square), Pluck, Chip arp, Bass, Saw bass, Pad, Strings, Bell, Organ, Flute, Drum
  kit, or **My sound** (any `.sfx` or `.wav` of yours, played at any pitch).
- **Mute**, and **Solo** (only the soloed tracks play).
- **Volume**, and **Pan** (left to right).

**Add track** adds one; **Remove** takes away the picked one.

### The piano roll

The picked track's notes are on a grid: time goes across, pitch goes up.

- **Click** to add a note. **Drag** it to move it, or drag its end to make it longer.
- **Right-click** a note to take it away.
- **New notes** sets how loud new notes are.
- **Zoom in** and **Zoom out** to see more or less.

On the Drum kit, each row is a drum: kick, snare, clap, hi-hat, open hat, low tom, high tom and crash.

### The song

| Setting | What it does |
| --- | --- |
| Tempo | Beats a minute (BPM) |
| **Bars** | How long the song is |
| **Steps a bar** | The grid: 16 is sixteenth notes in 4/4 |
| **Swing** | Late off-beats, for a shuffle |
| **Reverb** | Room sound for the whole song |
| **Loop** | Loops with no gap, so level music plays on and on |
| **Volume** | The whole song |

### Writing music that works

- Pick a key and stay in it: C major (C D E F G A B), or A minor for something darker.
- Chords that change every bar or two. I V vi IV (in C: C, G, Am, F) works for most game music.
- The bass plays the chord's root on the beats.
- Drums: a kick on beats 1 and 3, a snare on 2 and 4, hi-hats between.
- A lead that repeats a short idea with small changes.
- 8 bars is enough for a loop.

### Save and use

- **Save** (**Ctrl+S**) keeps the `.song`.
- **Save it as a WAV file** for anything else.
- **Add to game** copies it into the open game's `assets/music` folder.

## Sounds and music in a game

A sound's name is its file name without the ending (`assets/sounds/coin.sfx` is `"coin"`). Games play `.sfx`,
`.song`, `.wav`, `.ogg` and `.mp3`.

| Where | How |
| --- | --- |
| A **Sound** node | Pick the sound; tick **Plays at the start** and **Loops** for rain, wind or a fire |
| A Sound node with **Music** | Plays as music; a new song fades in over the old one |
| Aether Script | `sound("coin")`, `me.sound("hit")` (from the node: quieter far away), `game.music("level")`, `game.stop_music(1)` |
| A screen button | `clickSound`, or the action **Play a sound** |

```aes
# coin.aes: a sound when it is taken
on collide(other):
  if other.tag == "player":
    sound("coin")
    game.score += 1
    destroy()

# a Local script: music for the level, louder sound effects
on ready:
  game.music("level")
  game.volume.music = 0.6
  game.volume.sfx = 1
```

`game.sound("step", {"volume": 0.8, "pitchVariation": 0.15})` changes the pitch a little each time, so sounds that
repeat a lot (steps, hits, shots) never sound the same.

## A game's sound list

Make these, in this order:

1. The player's actions: jump, land, hurt, and the main action (shoot, swing, cast).
2. Rewards: coin or pickup, power-up, level done (a short fanfare), game over.
3. Enemies: hit, beaten (with a small explosion or a squish).
4. UI: click, hover, back.
5. Music: one loop per mood. Menu: Calm. Levels: Adventure or Chiptune. Caves: Cave or Dungeon. Boss: Boss fight.
6. Sounds of the place, where they fit: wind, rain, fire, as looping Sound nodes.

## The file formats

Both are small JSON files, so you can also write or change them as text.

A sound effect: up to four layers and the effects. A layer only needs what differs from the defaults.

```json
{ "aether": "sfx", "version": 1, "name": "coin",
  "layers": [ { "wave": "square", "notes": "B5 E6", "step": 0.07, "sustain": 0.12, "decay": 0.25, "vol": 0.6 } ],
  "fx": { "echo": 0, "reverb": 0, "vol": 0.8, "normalize": true } }
```

A song: tracks of notes. `s` is the step a note starts on, `l` its length in steps, `n` the note (60 is middle C,
+12 an octave up; on drums, 36 kick, 38 snare, 42 hi-hat), and `v` how loud.

```json
{ "aether": "song", "version": 1, "name": "level", "bpm": 150, "bars": 8, "steps": 16, "swing": 0, "loop": true,
  "master": { "volume": 0.8, "reverb": 0.18 },
  "tracks": [
    { "name": "Lead", "instrument": "chip", "volume": 0.75, "pan": 0.15,
      "notes": [ { "s": 0, "n": 71, "l": 1, "v": 0.8 }, { "s": 1, "n": 74, "l": 1, "v": 0.8 } ] },
    { "name": "Drums", "instrument": "drums", "volume": 0.7, "pan": 0,
      "notes": [ { "s": 0, "n": 36, "v": 0.9 }, { "s": 4, "n": 38, "v": 0.8 } ] } ] }
```
