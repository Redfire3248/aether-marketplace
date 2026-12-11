# Whole games, step by step

Each recipe starts from `new_game` (or Aether's File > New game) and builds on its template. After each step:
`check_game`, then `test_game` with inputs that prove the step works.

## Platformer

1. `new_game` with mode `2d`, template `platformer`. It has a player (`platformer` + `health`), ground blocks
   (`solid`), coins (`collectible` + `bob`), a slime (`enemy`), a goal area and a HUD.
2. Level shape: a `Level` group of `block` nodes (`solid`, scale 2, 32 px apart on screen). Leave gaps the player can
   jump: with `jump` 620 and `gravity` 1500 the player rises about 128 px and crosses about 190 px at speed 240.
   Put coins along the path the player should take, a little above it.
3. Hazards: spikes (blocks or sprites with `hazard`), a moving platform (`mover` + `solid`, `dx` 160).
4. A second level: copy the scene to `scenes/level2.scene`, change it, and set the goal's `next` to it.
5. Feel: the template's `scripts/client/Character/player.aes` shakes and puffs dust on hard landings. Add a jump
   sound (`jumpSound` on the platformer behaviour), a coin sound (`sound` on collectible), music, `glow` on coins.
6. Test: `test_game` holding right for 3 s with jumps at gaps; the result should show score > 0 and the player alive.

## Top-down adventure

1. `new_game` template `topdown`: a player with `move`, walls, coins, a HUD with a health bar.
2. Rooms as scenes linked with `sceneLink` areas at the doors (`"scene": "scenes/cave.scene"`).
3. Enemies with `chase` (`range` 220) and `health`; the player gets `shooter` with a bullet prefab
   (`projectile`), or a sword: a script that spawns a short-lived hitbox prefab in front of the player on `action`.
4. A cave scene with `lighting` (`enabled`, `ambient` 0.15), torches (`light` with `flicker` 0.3, `particles` with
   the `Fire` preset) and a lantern light as a child of the player.
5. NPC talk: an `area` with `trigger` (`event` "talk_oldman") and a script whose `onEvent` shows a screen UI dialog.

## Arena shooter (waves)

1. Top-down template. Remove the coins. The player gets `shooter` (`prefab` "bullet", `key` "x" or the mouse in a
   script: aim with `game.input.mouse`).
2. `prefabs/bullet.prefab` (a small `box` with `projectile`) and `prefabs/bat.prefab` (a sprite with `chase` and
   `health` hp 2, `score` 10).
3. `scripts/server/waves.js`: every 8 s spawn `2 + wave` bats at the edges; show `Wave {data.wave}` in the HUD.
4. Feel: `game.hitStop(0.04)` and `game.camera.shake(4, 0.15)` when a bat is beaten, `Explosion` burst, a hit sound
   with `pitchVariation` 0.15 so it never sounds the same twice.
5. Lose screen with the score and an Again button (`"action": "restart"`); `game.save()` the best score.

## Endless runner

1. Platformer template; the player script sets `vx` to a speed that grows with `game.time`.
2. A server script spawns ground pieces and obstacles ahead of the camera and destroys those far behind.
3. Score = distance (`game.score = floor(player.x / 10)`), best score kept with `game.save()`.

## Puzzle (grid)

1. A scene of `box` or `sprite` nodes on a 64 px grid. A script on a `group` keeps the grid in `game.data`.
2. Moves on `input.pressed('left')`... with `tween({ x, y }, 0.12)` so pieces slide, a sound per move.
3. Check the goal after each move; `game.win()` and `game.go('scenes/level2.scene', 'circle', 0.8)`.

## 3D first-person

1. `new_game` mode `3d`, template `fps`: the level is the `Map` group's blocks (each one a wall with its tile's
   picture), the player has `firstPerson` and `health`, coins and a goal area are sprites shown as billboards.
2. Make a maze by placing blocks on the 16 px grid (x and y multiples of 16 + 8 for the centre); leave corridors
   wide enough (one tile).
3. Atmosphere: `sky`, `floor` and `fog` on `firstPerson`; enemies with `chase` (they show as billboards).

## 3D third-person

A `model` node (a .glb character) with `thirdPerson`: W/S walk, A/D turn, Shift runs, Space jumps, the mouse
looks around; it plays the model's Idle, Walk, Run, Jump and Fall clips by itself.

## Online multiplayer

1. Game settings: multiplayer on, mode `online` (Firebase: Aether walks the person through it) or `wifi`.
2. The player controller goes in `scripts/client/Character/`; it runs for each player on their own screen.
3. Rules and spawning in `scripts/server/` (runs once on the host). Send with `game.net.toClients('round', data)`,
   receive in `onEvent('net:round', data, from)`.
4. Add the `admin` package (`add_package`) for kick, ban and commands, and `chat` for a chat box.

## A game people come back to

- A start screen with the title, Play, and the best score (`{data.best}`).
- Three to five short levels that each teach one new thing, then mix them.
- A reason to replay: stars per level (time, coins, no hits), saved with `game.save()`.
- Sound everywhere, music per mood, and the feel list in SKILL.md.
- Export for the web and publish it (the `aether-publish` skill) so friends can play it from a link.
