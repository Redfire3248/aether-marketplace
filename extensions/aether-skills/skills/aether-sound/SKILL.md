---
name: aether-sound
description: Make sound effects (.sfx) and music (.song) for Aether games with Aether's SFX Studio and Music Studio formats - jumps, coins, lasers, explosions, UI clicks, footsteps, and looping level, menu and boss music - and wire them into the game. Use when an Aether game needs sound or music, when the person mentions SFX Studio, Music Studio, Sound Studio, a .sfx or .song file, or asks for game audio in Aether.
---

# Sound and music for Aether games

Aether makes game audio from numbers, not recordings: a `.sfx` is up to four synth layers plus echo and reverb; a
`.song` is tracks of notes on a step grid, played by Aether's own synth. Both are small JSON files, open in Aether's
**SFX Studio** and **Music Studio** for the person to tweak, and play in games by name.

## Fast path: `scripts/sound.js`

It uses Aether's own synth, so what you make here is exactly what the game plays.

```
node scripts/sound.js list                                   presets by kind of game, and song styles
node scripts/sound.js sfx "Coin" "<game>/assets/sounds/coin.sfx"
node scripts/sound.js song "Chiptune" "<game>/assets/music/level.song" --seed 4 --bars 8
node scripts/sound.js check "<game>/assets/sounds/coin.sfx"  how long and how loud (finds silent or clipping sounds)
node scripts/sound.js wav "<game>/assets/music/level.song" level.wav
```

Presets: Platformer (Jump, Double jump, Land, Coin, Gem, Power-up, 1-up, Stomp, Hurt, Game over, Spring), Action
(Laser, Heavy laser, Blaster, Gunshot, Shotgun, Explosion, Small explosion, Missile, Shield hit, Reload, Punch), RPG
(Sword swing, Sword hit, Magic cast, Fireball, Ice, Heal, Level up, Chest open, Footstep, Door, Potion), Sci-fi,
Horror, Nature, UI (Click, Hover, Confirm, Back, Error, Notification, Typewriter, Toggle) and Retro. Song styles:
Adventure, Dungeon, Boss fight, Calm, Chiptune, Cave.

Start from the closest preset, then change the numbers to make it the game's own (see `reference/formats.md`):
a lower `freq` for something bigger, a shorter `decay` for something snappier, `notes` for a little melody.

## Using them in a game

A sound's name is its file name without the extension, wherever it is under the game folder.

| where | how |
|---|---|
| behaviours | `platformer.jumpSound`, `collectible.sound`, `hazard.sound`, `shooter.sound`: `"coin"` |
| a `sound` node | `"sound": "rain", "autoplay": true, "loop": true, "volume": 0.5` (ambience) |
| Aether Script | `sound("coin")` (placed at the node), `game.music("level")`, `game.stop_music(1)` |
| JavaScript | `this.sound('hit', { volume: 0.8, pitchVariation: 0.15 })`, `this.game.music('boss', { fade: 1 })` |
| UI buttons | `"clickSound": "click"`, or `"action": "sound"` with `"target": "fanfare"` |

`pitchVariation` (0.1 to 0.2) keeps sounds that repeat a lot (steps, hits, shots) from sounding the same.
Sounds from nodes get quieter far from the camera. Volumes: `game.volume.master`, `.music`, `.sfx`.

## A game's sound list (make these, in this order)

1. The player's actions: jump, land, hurt, and the main action (shoot, swing, cast).
2. Rewards: coin or pickup, power-up, level done (short fanfare), game over.
3. Enemies: hit, defeated (with a small explosion or squish).
4. UI: click, hover, back.
5. Music: one loop per mood (menu: Calm, levels: Adventure or Chiptune, caves: Cave or Dungeon, boss: Boss fight),
   8 bars is enough for a loop. `game.music()` crossfades when you switch.
6. Ambience where it fits: wind, rain, fire crackle as looping `sound` nodes.

Check each with `sound.js check`: sound effects mostly 0.05 to 1 s, peak about 0.7, never silent or clipping.

## Rules

- Put sounds in `assets/sounds/` and music in `assets/music/` (any folder under the game works; names must be unique).
- Keep the person's sounds: make new files rather than changing theirs, unless they asked.
- Say which sounds you made and where they play, so the person can open them in SFX Studio or Music Studio.
