# Scripting Aether games

Use behaviours first (see scenes.md); write a script when the game needs something they can't do. A node runs the
script named in its `"script"` field. Scripts can be JavaScript (`.js`) or Aether Script (`.aes`, the engine's own
easy language: see the `aether-script` skill). `write_script` (MCP) checks for syntax errors before it saves.

## Where a script runs

| folder | runs |
|---|---|
| `scripts/x.js` | on every node whose `"script"` is `scripts/x.js` (or just `x`) |
| `scripts/client/Character/` | on the player node, by itself (like Roblox's StarterCharacterScripts): the player's controller and feel |
| `scripts/client/` | once on every player's screen (UI, music, input) |
| `scripts/server/` | once, on the host, for everyone (rules, scores, spawning in multiplayer) |
| `tools/` | as buttons in the editor (`Aether.tool`) |

## Aether Script (`.aes`)

```aes
var speed = 220                 # vars show in the Properties panel, and can differ per node
var jump = 620

on ready:
  me.coins = 0                  # me.anything keeps your own state on the node

on update(dt):
  if pressed("jump") and on_floor:
    vy = -jump
    sound("jump")
  if key("shift"):
    x += speed * 0.5 * dt * (1 if key("right") else 0)

on collide(other):
  if other.tag == "coin":
    other.destroy()
    game.score += 1
    burst("Sparkles")
    game.camera.shake(2, 0.1)

on event(name, data, sender):
  if name == "boss_down":
    game.go("scenes/ending.scene", "fade", 1)
```

The node is `me`; its own things need no `me.`: `x y vx vy scale rotation visible tag anim flip_x on_floor`.
Words: `key pressed released axis say sound music find find_all spawn destroy burst move every after touching
distance_to win lose restart goto log`, and `random randint choice range len str int float abs min max round floor
ceil sqrt sin cos clamp lerp`. `game.` gives everything in the table below (snake_case: `game.find_all`,
`game.camera.zoom_to`, `game.hit_stop`).

## JavaScript (`.js`)

```js
Aether.script('player', {
  vars: { speed: 240, jump: 620 },          // shown in Properties; a node's "vars" override them
  ready() { this.coins = 0; },
  update(dt) {
    const g = this.game, x = g.input.axis('left', 'right');
    this.vx = x * this.speed;
    if (x) this.flipX = x < 0;
    if (g.input.pressed('jump') && this.onFloor) { this.vy = -this.jump; this.sound('jump'); }
    this.play(!this.onFloor ? 'Jump' : x ? 'Walk' : 'Idle');
  },
  onCollide(other) { if (other.tag === 'enemy' && this.vy > 0) { other.destroy(); this.vy = -400; this.game.hitStop(0.05); } },
  onEvent(name, data, from) {},
  draw(g, view) {}                          // optional: draw over the game with a canvas 2D context
});
```

Register exactly one thing per file: `Aether.script`, `Aether.command`, `Aether.tool`, `Aether.admin` or
`Aether.adminTheme`.

## A node (`this` in JavaScript, `me` in Aether Script)

| | |
|---|---|
| position and motion | `x`, `y`, `vx`, `vy`, `rotation`, `scale`, `alpha`, `visible`, `flipX`, `onFloor`, `world` (x, y in the world), `rect` |
| look | `anim`, `play(name)`, `tween({x: 300, alpha: 0}, 0.4, 'out')` |
| tree | `name`, `tag`, `parentNode`, `children`, `find(q)` |
| moving | `move(dx, dy)`: slides along solids, sets `onFloor`, returns which sides hit (`bottom`, `top`, `left`, `right`) |
| hearts | `hp`, `maxHp` (with the `health` behaviour) |
| things | `touching(tag or node)`, `distanceTo(node)`, `has('enemy')` (a behaviour) |
| making and ending | `spawn(prefab, x, y, props)`, `destroy()`, `burst(effect, count)` |
| sound | `sound(name)`: placed in the world, quieter far from the camera |
| time | `after(seconds, fn)`, `every(seconds, fn)` |
| messages | `emit(name, data)` |
| held items | `equip('Sword')`, `tool`, `unequip()`, `drop()` |
| 3D models | `action('Attack')`, `animations` |

## The game (`this.game`, `game`)

| | |
|---|---|
| state | `score`, `time`, `width`, `height`, `data` (your own object, shown in UI as `{data.key}`), `scene`, `nodes`, `paused` |
| finding | `find(name or tag or id)`, `findAll(name or tag)` |
| making | `spawn(prefab, x, y, props)`, `add({ type: 'box', x, y, w, h, color })` |
| ending | `win(text)`, `lose(text)`, `restart()`, `goto(scene)`, `go(scene, 'fade' or 'wipe' or 'circle', seconds)` |
| saying | `message(text, seconds)`, `log(...)` |
| sound | `sound(name, { volume, pitch, pitchVariation, loop })`, `music(name, { fade })`, `stopMusic(fade)`, `volume.master` / `.music` / `.sfx` |
| effects | `burst(effect, x, y, count)`, `camera.shake(amount, seconds)`, `hitStop(seconds)`, `slowmo(scale, seconds)`, `timeScale`, `screenFx = { preset: 'Retro CRT' }` |
| camera | `camera.x`, `.y`, `.zoom`, `.follow(node or name)`, `.moveTo(x, y, secs)`, `.zoomTo(z, secs)`, `.use('Boss cam')` |
| screens | `show(name)`, `hide(name)`, `toggle(name)` (screen UI groups by name) |
| saves | `save(slot, data)` (default: `game.data`), `load(slot)`, `hasSave(slot)`, `deleteSave(slot)` |
| events | `emit(name, data)`: every script's `onEvent` / `on event` gets it |
| cutscenes | `cutscene(name, done)`, `skipCutscene()`, `cutscenePlaying` |
| lighting | `lighting.time` (0 midnight, 0.5 noon), `.ambient`, `.isNight`, `.enabled`, `.set({ ... })` |
| input | `input.down(k)`, `.pressed(k)`, `.released(k)`, `.axis(neg, pos)`, `.mouse` (x, y, down, pressed), `.clicked(node)`, `.wheel`, `.gamepad` (lx, ly, rx, ry, lt, rt, buttons) |
| overlays | `addOverlay(htmlElement, key)`: HTML over the game (a chat box) |
| multiplayer | `net.connected`, `.online`, `.id`, `.players`, `.isServer`, `.me` ({ uid, name, admin }), `.list`, `.send(name, data, to)`, `.toServer(name, data)`, `.toClients(name, data)`; messages arrive as `onEvent('net:<name>', data, from)` |

Key names: `left right up down` (arrows and WASD), `jump` (Space, Up, W), `action` (Enter, E, Z), `shoot` (X, J),
`space enter escape shift ctrl alt tab`, `arrow_left`..., and letters (`a`..`z`, also `key_a`).

## Patterns

- **Stomp enemies**: in the player's `onCollide`, if `other.tag === 'enemy'` and `this.vy > 0`, destroy it and
  bounce (`this.vy = -400`), else let the behaviour hurt the player.
- **Coyote time and jump buffer**: remember `this.lastFloor = game.time` when `onFloor`; allow a jump within 0.1 s
  of it, and remember a jump press for 0.1 s.
- **A boss**: a node with `health` (hp 20), a script that changes pattern by `this.hp` (every 3 s shoot, then
  every 1.5 s below half), `game.camera.use('Boss cam')` when the player enters a `trigger` area.
- **A shop**: `game.data.coins`, a screen UI group with buttons (`"action": "event"`, `"target": "buy_speed"`), a
  script's `onEvent('buy_speed')` that checks and spends coins, `game.save()` after.
- **Saving progress**: `game.save()` on win; in `ready`, `if (game.hasSave()) game.load()`.
- **Spawn waves**: a server script with `this.every(10, () => ...)` spawning more enemies each time.
