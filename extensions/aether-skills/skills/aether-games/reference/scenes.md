# Aether game files

All of these are JSON. Paths inside them are relative to the game folder and use `/`. The `aether_guide` MCP tool
prints the newest lists of node types and behaviours, straight from the installed engine.

## The folder

```
My Game/
  My Game.aether          the project file
  scenes/main.scene       levels and menus (one scene each)
  scripts/                node scripts (.js or .aes); scripts/server/, scripts/client/, scripts/client/Character/
  tools/                  editor buttons (Aether.tool)
  assets/                 sprites (.apx, .png), tilesets, sounds (.sfx, .wav, .ogg, .mp3), music (.song)
  prefabs/*.prefab        things to spawn (bullets, enemies, pickups)
  effects/*.particles     particle effects made in Particle Studio
  export/                 what Export makes (web/, windows/, android/): never edit by hand
```

## The project file (`<Name>.aether`)

```json
{ "aether": "game", "version": 1, "name": "My Game", "engine": "aether", "language": "web",
  "mode": "2d", "main": "scenes/main.scene",
  "platforms": { "pc": true, "phone": true }, "orientation": "landscape",
  "multiplayer": { "enabled": false, "maxPlayers": 4 } }
```

`mode` is `"2d"` or `"3d"`. For online play, `multiplayer.mode` is `"online"` (Firebase, set up in Aether's Game
settings) or `"wifi"` (players on the same network).

## A scene (`scenes/*.scene`)

```json
{ "aether": "scene", "version": 2, "name": "Level 1", "width": 1280, "height": 720,
  "background": "#1b1d2b", "grid": 16,
  "lighting": { "enabled": false, "ambient": 0.35, "color": "#060814", "dayNight": false, "dayLength": 120,
                "startTime": 0.3, "day": 1, "night": 0.12, "bloom": 0, "vignette": 0.25, "tint": "#000000", "tintAmount": 0 },
  "entities": [ ...nodes ] }
```

x goes right, y goes down, in pixels; a node's `x`, `y` is its centre. Children (`"parent": <id>`) are placed
relative to their parent and move with it.

### Every node

```json
{ "id": 6, "name": "Player", "type": "sprite", "x": 96, "y": 560, "scale": 3, "rotation": 0, "visible": true,
  "tag": "player", "parent": null, "behaviours": [ { "type": "platformer", "speed": 240, "jump": 620, "gravity": 1500 } ],
  "script": "scripts/player.js", "vars": { "speed": 240 } }
```

Tags the engine knows: `player` (the one the behaviours and camera mean), `enemy`, `coin`. Any other tag is yours
(`find_all("crate")`).

### Node types

| type | what it is | its own fields |
|---|---|---|
| `sprite` | a picture, animated | `sprite` (`assets/x.apx` or `.png`), `anim` (`Idle`), `flipX` |
| `block` | one tile of a tileset | `tileset` (`assets/tiles.apx`), `tileIndex`, `tile` (16) |
| `tilemap` | a grid of tiles | `tileset`, `tile`, `cols`, `rows`, `data` (tile index or -1, row by row), `solid` |
| `box` | a coloured rectangle | `w`, `h`, `color` |
| `text` | words in the world | `text`, `size`, `color`, `hud` (true: stays on screen) |
| `area` | an invisible zone | `w`, `h`; can look like a sprite (`sprite`) or a block (`tileset`, `tileIndex`) |
| `particles` | an emitter | `effect` (a preset or `effects/x.particles`), or its own fields (`rate`, `life`, `speed`, `spread`, `angle`, `gravity`, `size`, `sizeEnd`, `color`, `color2`, `emitting`, `shape`) |
| `sound` | a sound in the world | `sound`, `autoplay`, `loop`, `music`, `volume` |
| `light` | light in a dark scene | `radius`, `color`, `intensity` (0 to 2), `flicker` (0 to 1) |
| `group` | holds others | `screen: true` makes it screen UI (below) |
| `camera` | a fixed camera | |
| `model` | a 3D model (3D games) | used with the `thirdPerson` behaviour |
| `billboard`, `surface` | GUIs in the world | |
| `tool`, `attachment`, `highlight`, `uigradient` | held items, attach points, outlines, UI gradients | |

Any node can glow: `"glow": 1, "glowColor": "#ffd166"`.

A tileset is one `.apx` image with the tiles side by side, `tile` pixels each (a 96 x 16 image is six 16 px tiles);
`tileIndex` 0 is the first. Ground made of blocks: one `group` (`"name": "Level"`) holding `block` nodes with the
`solid` behaviour, `scale` 2.

### Screen UI

A `group` with `"screen": true` and `"showOn"` (`always`, `start`, `pause`, `win`, `lose`, `never`), `"pauseGame":
true` to pause play while it shows. Inside it: `frame`, `label`, `button`, `image`, `bar`, `shape`, `uilist`,
`uigrid`, placed by `anchor` (`tl t tr l c r bl b br`) and `x`, `y` (offsets), `w`, `h`.

```json
{ "id": 98, "name": "HUD", "type": "group", "screen": true, "showOn": "always" },
{ "id": 99, "parent": 98, "name": "Score", "type": "label", "anchor": "tl", "x": 24, "y": 20, "w": 280, "h": 40,
  "text": "Score: {score}", "size": 26, "color": "#ffd166", "align": "left" },
{ "id": 100, "parent": 98, "name": "Health bar", "type": "bar", "anchor": "tr", "x": -24, "y": 26, "w": 200, "h": 20,
  "value": "hp", "max": "maxhp", "fill": "#ff6b81", "bg": "#00000088", "radius": 10, "text": "{hp} / {maxhp}", "size": 13, "color": "#ffffff" }
```

Text may use `{score} {hp} {maxhp} {time} {players} {scene} {fps} {name} {id} {data.key}` (`data` is
`game.data`). Style: `size`, `color`, `fill`, `radius`, `borderWidth`, `borderColor`, `align`.

Buttons: `"action"` is a name, `"target"` what it acts on:

| action | does | target |
|---|---|---|
| `close` | close this screen (and play) | |
| `restart` | restart the level | |
| `scene` | go to a scene | `scenes/level2.scene` |
| `show` / `hide` / `toggle` | show / hide / toggle a screen | the screen group's name |
| `pause` / `resume` | pause / resume | |
| `menu` | back to the start screen | |
| `sound` | play a sound | sound name |
| `event` | send an event to scripts (`onEvent`) | event name |
| `none` | nothing (scripts handle it) | |

A button may also have `clickSound`.

A start screen: a `screen` group with `showOn: "start"`, `pauseGame: true`, a `frame` (`anchor: "c"`), a title
`label` and a `button` with `"action": "close"` ("Play"). Win and lose screens the same way with
`showOn: "win"` / `"lose"` and a button with `"action": "restart"` ("Again").

`uilist` (`direction` vertical / horizontal, `align` start / center / end, `gap`, `margin`, `fill`) and `uigrid`
(`cellW`, `cellH`, `gap`, `margin`, `columns`, `align`) line up the UI nodes inside them, in order.

## Behaviours

Put them in a node's `behaviours` list with their params (defaults shown).

| type | does | params |
|---|---|---|
| `move` | arrows / WASD in 4 directions (top-down) | `speed` 220 |
| `platformer` | run, jump, gravity, stands on solids | `speed` 220, `jump` 560, `gravity` 1400, `jumpSound` |
| `solid` | nothing walks through it | |
| `collectible` | picked up, adds to the score | `value` 1, `sound` |
| `enemy` | walks back and forth; touching it hurts | `speed` 80, `distance` 120 |
| `chase` | comes after the player when near | `speed` 110, `range` 260 |
| `hazard` | touching it hurts (spikes, lava) | `sound` |
| `mover` | a moving platform (add `solid`) | `dx` 160, `dy` 0, `speed` 1 |
| `goal` | wins, or goes to the next scene | `message`, `next` (a scene) |
| `sceneLink` | a door to another scene | `scene` |
| `shooter` | fires a prefab on a key | `prefab`, `key` "x", `speed` 520, `cooldown` 0.25, `sound` |
| `projectile` | flies, stops at walls, damages | `speed` 520, `life` 1.5, `damage` 1 |
| `health` | hearts on the player; hp on others (score when beaten) | `hp` 3, `score` 1 |
| `spawner` | makes a prefab every few seconds | `prefab`, `every` 2, `max` 10 |
| `trigger` | the player entering sends an event | `event` "entered", `once` 1 |
| `camera` | the camera follows this node | `smooth` 0.12, `zoom` 1 |
| `spin` / `bob` | keeps turning / floats | `speed` 90 / `amount` 6, `speed` 3 |
| `score` | a `text` node showing the score | `prefix` "Score: " |
| `firstPerson` | 3D through the player's eyes (mode 3d) | `fov`, `moveSpeed`, `turnSpeed`, `sky`, `floor`, `fog`, `facing` |
| `thirdPerson` | 3D model walking, running, jumping | `moveSpeed`, `runSpeed`, `turnSpeed`, `jump`, `gravity`, `distance`, `height`, `fov`, `sky`, `floor`, `fog` |

Without `health`, touching an enemy or hazard restarts the level. With it, the player loses a heart.

## Prefabs (`prefabs/*.prefab`)

```json
{ "aether": "prefab", "version": 1, "name": "Bullet",
  "nodes": [ { "id": 1, "name": "Bullet", "type": "box", "w": 10, "h": 4, "color": "#ffd166", "x": 0, "y": 0,
               "behaviours": [ { "type": "projectile", "speed": 620, "life": 1.2, "damage": 1 } ] } ] }
```

Spawn with the `shooter` / `spawner` behaviours (`"prefab": "bullet"`: the file name without `.prefab`),
`spawn("bullet", x, y)` in Aether Script, or `this.spawn('bullet', x, y)` in JavaScript.

## Particle effects (`effects/*.particles`)

```json
{ "aether": "particles", "version": 1, "name": "sparks",
  "shape": "point", "radius": 20, "w": 120, "h": 40, "rate": 30, "burst": 0, "loop": true, "duration": 0, "max": 800,
  "life": [0.6, 1], "speed": [60, 140], "angle": -90, "spread": 60, "gravity": 200, "drag": 0, "wind": 0, "turbulence": 0,
  "spin": [0, 0], "size": [5, 0], "sizeJitter": 0.3,
  "colors": [[0, "#ffd166"], [1, "#ff6b81"]], "alpha": [[0, 1], [0.7, 1], [1, 0]],
  "particle": "square", "sprite": "", "blend": "normal" }
```

`shape`: point, circle, ring, box, line. `particle`: square, circle, spark, star, sprite. `blend`: normal or add
(glowing). Pairs like `life` are [min, max] (or [start, end] for `size` and `spin`). `colors` and `alpha` are
[time 0..1, value] stops. Presets to start from: Embers, Fireflies, Fire, Smoke, Explosion, Sparkles, Rain, Snow,
Magic, Dust, Confetti, Blood, Bubbles, Trail. A one-shot burst: `"loop": false, "rate": 0, "burst": 40`.

## 3D games

`"mode": "3d"` in the project file. The level is a `group` named `Map` holding `block` nodes: each block is a wall
with its tile's picture, on a grid of `tile` pixels. The player node has `firstPerson`; sprites show as billboards
(coins, enemies). For a walking 3D character, a `model` node with `thirdPerson`.

## Packages

A folder with `aether-package.json`:

```json
{ "aetherPackage": 1, "id": "double-jump", "name": "Double jump", "version": "1.0.0", "author": "", "description": "",
  "icon": "", "installTo": "scripts/client/Character", "requires": [], "keep": [] }
```

`installTo` must be inside `scripts/server/`, `scripts/client/`, `scripts/`, `tools/`, `assets/`, `prefabs/` or
`scenes/`. Use the `list_packages`, `add_package` and `make_package` tools. The built-in library has an admin panel,
chat, leaderboards and more.
