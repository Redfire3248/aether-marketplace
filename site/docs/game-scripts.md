# Scripting your game

Everything an Aether game does is a script: how the player runs and jumps, what a coin does when you take it, how
an enemy walks, when you win. Scripts are short [Aether Script](aether-script.md) files (`.aes`), easy to read and
change. This guide shows where scripts live, every word a game script can use, the starter scripts line by line,
and recipes you can copy.

If you are new to Aether Script itself (names, `if`, loops, lists), read the first parts of the
[Aether Script guide](aether-script.md) too.

## Contents

1. [Where scripts live](#where-scripts-live)
2. [The shape of a game script](#the-shape-of-a-game-script)
3. [vars: values per node](#vars-values-per-node)
4. [The game loop: on blocks](#the-game-loop-on-blocks)
5. [The node: me](#the-node-me)
6. [Input](#input)
7. [Move and collisions](#move-and-collisions)
8. [The game: game](#the-game-game)
9. [Score, time, winning and losing](#score-time-winning-and-losing)
10. [The starter scripts, line by line](#the-starter-scripts-line-by-line)
11. [Recipes](#recipes)
12. [Server and Local scripts](#server-and-local-scripts)
13. [Editor tools](#editor-tools)
14. [JavaScript scripts](#javascript-scripts)
15. [When a script goes wrong](#when-a-script-goes-wrong)

## Where scripts live

| Folder | Runs | Good for |
| --- | --- | --- |
| `scripts/` | On every node whose script it is (its **class**) | A coin, an enemy, a door, a goal |
| `scripts/client/Character/` | On the player (the node tagged `player`), by itself | Movement, health, the player's feel |
| `scripts/client/` | Once, on every player's screen | The HUD, the camera, music, input |
| `scripts/server/` | Once for the whole game, on the host | Rules, round timers, scores, spawning waves |
| `tools/` | As buttons in the scene editor | Building levels: a row of coins, a maze |

In the scene editor, a node's script is its **class**. Pick a node and look under **Class** in Properties:
**New class** makes one, **Edit** opens it. One script can be the class of many nodes: all coins share
`scripts/coin.aes`.

A node can also have more than one script. Its `script` is the main one, and a `scripts` list adds more that run
too. In the scene file it looks like this:

```json
{ "name": "Coin 1", "type": "sprite", "sprite": "assets/coin.apx", "tag": "coin",
  "script": "scripts/coin.aes", "vars": { "value": 5 } }
```

### Making a script

The scene editor's **Code** button (or **New class** on a node) opens a card:

1. Pick what it is for: **New class** (this node), **Whole game** (a Server script), **Each player** (a Local
   script) or **Editor tool**.
2. Pick the language: **Aether Script** or **JavaScript**.
3. Type a name, and pick a starting point: an empty script, a platformer player, a patrolling enemy, a
   collectible, and more.
4. Click **Create and open**. Or pick a script you already have under "Or use one you already have".

## The shape of a game script

```aes
# coin.aes: a coin that adds to the score
var value = 1                  # a var: shows in Properties, can differ per node

on ready:                      # once, when the scene starts
  me.start_y = y

on update(dt):                 # every frame
  y = me.start_y + sin(game.time * 3) * 4

on collide(other):             # touching another node
  if other.tag == "player":
    game.score += value
    destroy()

func bonus():                  # a func of your own
  return value * 2
```

A game script has only these at the top: `var` lines, `const` lines, `on` blocks and `func` blocks. Lines that do
something at the top level would make it a program instead (see the [Aether Script guide](aether-script.md)).

> The Python way works too: `def ready():`, `def update(dt):`, `self.left = 0`, `True` and `elif`.

## vars: values per node

A `var` is a value the node keeps, with a starting value:

```aes
var speed = 240
var jump = 620
var message = "You win!"
var can_fly = false
```

- Every var shows in Properties under the node's class, so you can change it without opening the script.
- Each node can have its own value. Two slimes can share `slime.aes` and walk at 70 and 140.
- Inside the script, use the name on its own: `speed`, not `me.speed`.
- Other scripts reach it through the node: `player.speed *= 1.5`.

> A var's name is also a value on the node. Don't call a var `hp`, `x` or `tag`: use `hearts`, `start_x`,
> `kind`.

`const` is a value that never changes and does not show in Properties:

```aes
const SPEEDS = {"slow": 60, "fast": 180}
```

## The game loop: on blocks

| Block | Runs | Gets |
| --- | --- | --- |
| `on ready:` | Once, when the scene starts (or when the node is spawned) | |
| `on update(dt):` | Every frame, about 60 times a second | `dt`: the seconds since the last frame |
| `on collide(other):` | Every frame this node overlaps another (also `on touch(other)`) | `other`: the node it touches |
| `on event(name, data, sender):` | When something sends an event | the event's name, its data and who sent it |
| `on draw(g, view):` | Every frame, after the game is drawn | `g`: a canvas to draw on, `view`: its size (`view.W`, `view.H`) |

Use `dt` for everything that moves, so the game runs the same on a fast or slow PC:

```aes
on update(dt):
  x += 120 * dt          # 120 pixels a second, on any PC
```

Events let scripts talk. `emit("name", data)` sends one to every script. The engine sends some by itself:

| Event | When |
| --- | --- |
| `win`, `lose` | The game was won or lost |
| `net:join`, `net:leave` | A player joined or left (multiplayer) |
| `net:<name>` | A message from another player (multiplayer) |
| A button's event | A screen button with **Send an event to scripts** |

```aes
# coin.aes sends it when it is taken
on collide(other):
  if other.tag == "player":
    emit("collected", me)
    destroy()

# another script hears it
on event(name, data, sender):
  if name == "collected":
    game.camera.shake(1.5, 0.08)
```

## The node: me

`me` is the node the script runs on. Its own values need no `me.` inside `on` and `func` blocks:

| Value | What it is |
| --- | --- |
| `x`, `y` | Where it is (its middle), in the level or its parent |
| `vx`, `vy` | Its speed, in pixels a second (your scripts use them) |
| `scale`, `rotation` | Its size and turn (degrees) |
| `alpha`, `visible` | See-through (0 to 1), shown or hidden |
| `name`, `tag`, `id` | Its name, tag and number |
| `anim` | The animation it plays (`"Walk"`) |
| `flip_x`, `flip_y` | Mirrored across or down |
| `on_floor` | True when `move()` put it on something Solid |
| `world` | Where it is in the level: `world.x`, `world.y` (also for children) |
| `rect` | Its box: `rect.x`, `rect.y`, `rect.w`, `rect.h` |
| `text`, `color`, `size` | A text node's words, colour and size |
| `hp`, `max_hp` | Hearts (the health script sets them; the HUD shows them) |

Anything else you write with `me.` stays on the node: `me.dir = 1`, `me.start_x = x`. Other scripts can read it.

What a node can do:

| Func | What it does |
| --- | --- |
| `move(dx, dy)` | Moves, stopping at Solid things. Gives back `hit.bottom`, `hit.top`, `hit.left`, `hit.right` |
| `me.play("Attack")` | Plays an animation (from the start, if it was not playing) |
| `me.tween({"y": 100, "alpha": 0}, 0.4)` | Slides values to new ones over 0.4 seconds |
| `destroy()` | Takes the node out of the game |
| `touching("coin")` | True when it overlaps a node with that tag (or a node you give) |
| `distance_to(other)` | How far another node is, in pixels |
| `spawn("bullet", x, y)` | Makes a prefab there and gives it back |
| `burst("Sparkles", 12)` | Plays a particle effect once, here |
| `me.sound("hit")` | Plays a sound from here: quieter far from the camera |
| `after(2, func)` | Calls a func once, 2 seconds from now |
| `every(1, func)` | Calls a func every second |
| `me.emit("name", data)` | Sends an event, from this node |
| `me.equip("Sword")`, `me.unequip()`, `me.drop()` | Holds, puts away or drops a Tool node |

Timers belong to their node: when the node is destroyed, its `after` and `every` stop.

## Input

| Func | What it gives |
| --- | --- |
| `key("left")` | True while the key is held |
| `pressed("jump")` | True only in the frame the key went down |
| `released("jump")` | True only in the frame the key came up |
| `axis("left", "right")` | -1, 0 or 1: which of two keys is held |

Key names:

| Name | Keys |
| --- | --- |
| `left`, `right`, `up`, `down` | The arrows, and A, D, W, S |
| `jump` | Space, Up, W |
| `action` | Enter, E, Z |
| `shoot` | X, J |
| `space`, `enter`, `escape` (or `esc`), `shift`, `ctrl`, `alt`, `tab`, `backspace`, `delete` | That key |
| `arrow_left`, `arrow_right`, `arrow_up`, `arrow_down` | Only the arrow |
| `a` to `z`, `0` to `9` (also `key_a`...) | That letter or number |

On a phone, the on-screen joystick and buttons press the same names, so the same script works on both.

The mouse and gamepad are in `game.input`:

```aes
on update(dt):
  m = game.input.mouse                # m.x, m.y (in the level), m.down, m.pressed
  if m.pressed:
    spawn("spark", m.x, m.y)
  if game.input.clicked(me):          # this node was clicked
    say("Ouch!")
  if game.input.wheel != 0:           # -1 or 1 when the wheel turned
    game.camera.zoom += game.input.wheel * -0.1
  pad = game.input.gamepad            # None, or lx, ly, rx, ry, lt, rt, buttons
  if pad:
    vx = pad.lx * 240
```

## Move and collisions

`move(dx, dy)` is how things move in a level with walls:

```aes
on update(dt):
  vy += 1500 * dt                     # gravity
  hit = move(vx * dt, vy * dt)        # move, stopping at Solid things
  if hit.bottom or hit.top:
    vy = 0                            # landed, or bumped your head
  if hit.left or hit.right:
    say("A wall!")
```

- A node is a wall or a floor when **Solid (wall or floor)** is ticked in Properties.
- `move()` sets `on_floor`.
- Changing `x` and `y` straight away moves through walls: fine for coins, ghosts and moving platforms.

`on collide(other)` runs every frame two nodes overlap, on both of them. So guard things that should happen once:

```aes
on collide(other):
  if other.tag == "player" and not me.used:
    me.used = true
    say("Got it!")
```

`destroy()` also stops it, since a destroyed node no longer touches anything.

### other.hurt

The player's `health.aes` has a func called `hurt`. Funcs of a script can be called on the node from other
scripts, so an enemy hurts the player like this:

```aes
on collide(other):
  if other.tag == "player":
    if hasattr(other, "hurt"):
      other.hurt(1)          # the player loses a heart
    else:
      restart()              # no health script: start the level again
```

`hasattr(other, "hurt")` asks whether the node has it, so the enemy works in games with and without hearts.
`hurt` waits until the player stops blinking before it takes another heart, so the enemy can call it every frame.

## The game: game

`game` is the whole game. Its words are in snake_case.

| Value or func | What it does |
| --- | --- |
| `game.score` | The score (`{score}` in UI text) |
| `game.time` | Seconds since the level started |
| `game.data` | A dictionary of your own: `game.data["coins"]` (`{data.coins}` in UI text) |
| `game.width`, `game.height` | The level's size |
| `game.scene` | The scene's file |
| `game.paused` | True while paused; set it to pause |
| `game.fall_line` | Below this, the player fell out of the level |
| `game.find("Boss")`, `find("Boss")` | A node by name, tag or id (or None) |
| `game.find_all("enemy")`, `find_all("enemy")` | Every node with that name or tag |
| `game.spawn("bat", x, y)` | A prefab, anywhere |
| `game.add({"type": "box", "x": 100, "y": 50, "w": 20, "h": 20, "color": "#f44"})` | A new node from a description |
| `game.emit("name", data)`, `emit(...)` | Sends an event to every script |
| `game.message("Hi", 2)`, `say("Hi", 2)` | Shows words on the screen for 2 seconds |
| `log(...)`, `print(...)` | Writes in the Play tab's log |
| `game.sound("coin", {"volume": 0.8, "pitchVariation": 0.15})`, `sound("coin")` | Plays a sound |
| `game.music("level")`, `music("level")` | Plays a song; a new one crossfades |
| `game.stop_music(1)` | Fades the music out over 1 second |
| `game.volume.master`, `.music`, `.sfx` | Volumes, 0 to 1 |
| `game.burst("Explosion", x, y)` | A particle effect anywhere |
| `game.camera` | The camera: `x`, `y`, `zoom`, `shake()`, `follow()`, `move_to()`, `zoom_to()`, `use()` |
| `game.show("Shop")`, `game.hide(...)`, `game.toggle(...)` | Shows or hides a screen by name |
| `game.hit_stop(0.06)` | Freezes for a moment on a big hit |
| `game.slowmo(0.35, 0.6)` | Slow motion for a moment |
| `game.time_scale` | 1 is normal speed, 0.5 half |
| `game.screen_fx = {"preset": "Retro CRT"}` | A screen effect (Retro CRT, Film grain, Vivid, Noir, Warm dusk, Chunky, Dreamy), or None |
| `game.lighting` | `time` (0 midnight, 0.5 noon), `ambient`, `enabled`, `is_night`, `set({...})` |
| `game.save()`, `game.load()`, `game.has_save()`, `game.delete_save()` | Keeps `game.data` on this computer (see [Saving](#saving)) |
| `game.cutscene("Intro")`, `game.skip_cutscene()` | Plays a cutscene the game has |
| `game.input` | The mouse, wheel and gamepad (see [Input](#input)) |
| `game.net` | Multiplayer (see [Server and Local scripts](#server-and-local-scripts)) |

## Score, time, winning and losing

| Func | What it does |
| --- | --- |
| `game.score += 1` | Adds to the score |
| `win("You win!")` | Wins: shows the win screen (or the words), sends the `win` event |
| `lose("Game over")` | Loses: shows the lose screen (or the words and "Press Enter to try again") |
| `restart()` | Starts the level again |
| `goto("scenes/level2.scene")` | Goes to another scene at once |
| `game.go("scenes/level2.scene", "fade", 0.6)` | Goes with a transition: `"fade"`, `"wipe"` or `"circle"` |

A timer that counts down:

```aes
# timer.aes on a group (or a Local script): 60 seconds to finish
var seconds = 60

on ready:
  game.data["left"] = seconds
  every(1, tick)

func tick():
  game.data["left"] -= 1
  if game.data["left"] == 10:
    say("10 seconds left!", 2)
  if game.data["left"] <= 0:
    lose("Out of time")
```

Show it in the HUD with a text node: `Time: {data.left}`.

## The starter scripts, line by line

A new game's scripts do everything the game does. Here is each one, with what every part means.

### movement.aes (platformer)

`scripts/client/Character/movement.aes`. It is in Local > Character, so it runs on the player.

```aes
var speed = 240
var jump = 620
var gravity = 1500
```

Three vars: how fast the player runs (pixels a second), how hard it jumps, and how strongly it falls. Change them
in Properties on the player.

```aes
on ready:
  me.safe_x = x
  me.safe_y = y
```

When the level starts, remember where the player stands: a safe place to come back to.

```aes
on update(dt):
  vx = axis("left", "right") * speed
```

Every frame: `axis` is -1 while left is held, 1 for right, 0 for neither. So `vx` is the running speed, or 0.

```aes
  vy += gravity * dt
  if pressed("jump") and on_floor:
    vy = -jump
```

Gravity pulls the player down a little more each frame. Pressing jump while standing on something sends it up (up
is a minus `vy`).

```aes
  hit = move(vx * dt, vy * dt)
  if hit.bottom or hit.top:
    vy = 0
```

`move()` moves by this frame's share of the speed and stops at Solid things. Landing (`hit.bottom`) or bumping a
ceiling (`hit.top`) stops the fall.

```aes
  if vx != 0:
    flip_x = vx < 0
  anim = "Walk" if vx != 0 else "Idle"
```

Face the way you run, and play Walk while moving, Idle while still.

```aes
  if on_floor:
    me.safe_x = x
    me.safe_y = y
  if y > game.fall_line:
    x = me.safe_x
    y = me.safe_y
    vy = 0
    if hasattr(me, "hurt"):
      me.hurt(1)
    else:
      restart()
```

Every frame on solid ground is a new safe place. Falling below the level's lowest ground puts the player back on
it and costs a heart, or restarts the level when there is no health script.

### movement.aes (top-down)

```aes
var speed = 200

on update(dt):
  ax = axis("left", "right")
  ay = axis("up", "down")
  move(ax * speed * dt, ay * speed * dt)
  if ax != 0:
    flip_x = ax < 0
  anim = "Walk" if ax != 0 or ay != 0 else "Idle"
```

No gravity: two axes, one for across and one for up and down, and `move()` slides along walls.

> Walking on a slant is faster than straight, since both axes add up. To fix it, divide both by
> `sqrt(ax * ax + ay * ay)` when it is not 0.

### movement.aes (3D first person)

```aes
var speed = 100        # pixels a second
var turn_speed = 2.6   # how fast it turns

on ready:
  me.facing = me.facing or 0

on update(dt):
  me.facing += axis("left", "right") * turn_speed * dt
  step = axis("down", "up") * speed * dt
  move(cos(me.facing) * step, sin(me.facing) * step)
```

The player has **First person (3D)** on, so the game is seen through its eyes, looking along `me.facing` (an angle
in radians). Left and right turn; up and down walk along that angle. `cos` and `sin` turn the angle and the step
into an x and a y.

### health.aes

```aes
var hearts = 3

on ready:
  me.max_hp = hearts
  me.hp = hearts
  me.safe_time = 0
```

The player starts with full hearts. `me.hp` and `me.max_hp` are what the HUD's `{hp}` and `{maxhp}` (and a bar
that shows `hp`) read.

```aes
on update(dt):
  if me.safe_time > 0:
    me.safe_time -= dt
    alpha = 0.3 if int(me.safe_time * 10) % 2 == 0 else 1
  else:
    alpha = 1
```

Just after a hit the player blinks: `alpha` flips between faint and solid ten times a second until `safe_time`
runs out.

```aes
func hurt(amount):
  if me.safe_time > 0:
    return
  me.hp -= amount
  me.safe_time = 1.2
  vy = -320
  game.camera.shake(6, 0.2)
  emit("hurt", me)
  if me.hp <= 0:
    lose("Out of hearts")
```

`hurt` is what enemies call. While blinking, it does nothing. Otherwise: take the hearts, blink for 1.2 seconds,
hop up, shake the camera, tell other scripts (`hurt` event), and lose at 0.

### coin.aes

```aes
var value = 1
var bob = 4      # how far it floats up and down (0: it stays still)

on ready:
  me.start_y = y

on update(dt):
  y = me.start_y + sin(game.time * 3) * bob

on collide(other):
  if other.tag == "player":
    game.score += value
    emit("collected", me)
    destroy()
```

It floats: `sin` goes smoothly from -1 to 1 and back, so `y` moves `bob` pixels up and down around where it
started. When the player touches it, the score goes up by `value`, a `collected` event goes out (the platformer's
`player.aes` shakes the camera a little on it), and the coin goes.

### slime.aes

```aes
var speed = 70
var distance = 90

on ready:
  me.start_x = x
  me.dir = 1

on update(dt):
  x += speed * me.dir * dt
  if x > me.start_x + distance:
    me.dir = -1
  else if x < me.start_x - distance:
    me.dir = 1
  flip_x = me.dir < 0
  anim = "Walk"

on collide(other):
  if other.tag == "player":
    if hasattr(other, "hurt"):
      other.hurt(1)
    else:
      restart()
```

`me.dir` is 1 (right) or -1 (left). The slime walks until it is `distance` pixels from where it started, then
turns. Touching the player costs a heart.

### ghost.aes

```aes
var speed = 90
var sight = 220     # how close the player must come

on update(dt):
  player = find("player")
  d = distance_to(player) if player else sight
  if d < sight and d > 1:
    step = speed * dt / d
    move((player.world.x - world.x) * step, (player.world.y - world.y) * step)
    flip_x = player.world.x < world.x
    anim = "Walk"
  else:
    anim = "Idle"
```

When the player comes within `sight`, the ghost moves straight at it: the gap between them, divided by the
distance, is a step of length 1 in the right direction, times the speed.

### goal.aes

```aes
var message = "You win!"
var next_scene = ""      # a scene to go to instead, like "scenes/level2.scene"

on collide(other):
  if other.tag == "player":
    if next_scene:
      goto(next_scene)
    else:
      win(message)
```

With `next_scene` empty, the goal wins the game. Set it in Properties to chain levels.

### player.aes (platformer)

```aes
on ready:
  log("Ready! Collect the coins and reach the flag.")
  me.was_on_floor = true
  me.fall = 0

on update(dt):
  if on_floor and not me.was_on_floor and me.fall > 380:
    game.camera.shake(3, 0.12)
    burst("Dust")
  me.fall = vy
  me.was_on_floor = on_floor

on event(name, data, sender):
  if name == "collected":
    game.camera.shake(1.5, 0.08)
```

The juice: it remembers last frame's speed, and when the player lands after a fast fall, it shakes the camera and
puffs dust. Small touches like this make a game feel good.

## Recipes

Each recipe is a whole script. Save it in `scripts/`, then pick it as a node's class (or replace a starter
script). Every recipe here was checked with Aether's compiler.

### Double jump

Replace `scripts/client/Character/movement.aes` with this. It also plays Jump and Fall animations.

```aes
var speed = 240
var jump = 620
var gravity = 1500
var air_jumps = 1      # jumps in the air (2 for a triple jump)

on ready:
  me.jumps_left = air_jumps

on update(dt):
  vx = axis("left", "right") * speed
  vy += gravity * dt
  if pressed("jump"):
    if on_floor:
      vy = -jump
      sound("jump")
    elif me.jumps_left > 0:
      me.jumps_left -= 1
      vy = -jump * 0.85
      burst("Dust")
  hit = move(vx * dt, vy * dt)
  if hit.bottom or hit.top:
    vy = 0
  if on_floor:
    me.jumps_left = air_jumps
  if vx != 0:
    flip_x = vx < 0
  if not on_floor:
    anim = "Jump" if vy < 0 else "Fall"
  else:
    anim = "Walk" if vx != 0 else "Idle"
```

(Keep the starter's safe-ground lines too if you want falling out of the level to cost a heart.)

### Jumps that feel fair: coyote time and a jump buffer

Players press jump a moment too late (just off a ledge) or too early (just before landing). Give them 0.1 seconds
either way, and let go of jump early for a short hop:

```aes
var speed = 240
var jump = 620
var gravity = 1500
var grace = 0.1

on ready:
  me.coyote = 0
  me.buffer = 0

on update(dt):
  vx = axis("left", "right") * speed
  vy += gravity * dt
  me.coyote = grace if on_floor else me.coyote - dt
  me.buffer = grace if pressed("jump") else me.buffer - dt
  if me.buffer > 0 and me.coyote > 0:
    vy = -jump
    me.buffer = 0
    me.coyote = 0
  if released("jump") and vy < 0:
    vy *= 0.5            # let go early: a short hop
  hit = move(vx * dt, vy * dt)
  if hit.bottom or hit.top:
    vy = 0
```

### Enemy patrol you can stomp

Walks back and forth, turns at walls, falls with gravity, and is beaten by jumping on it:

```aes
var speed = 80
var distance = 120
var stomp_bounce = 420

on ready:
  me.start_x = x
  me.dir = 1

on update(dt):
  vy += 1500 * dt
  hit = move(speed * me.dir * dt, vy * dt)
  if hit.bottom:
    vy = 0
  if hit.left or hit.right or abs(x - me.start_x) > distance:
    me.dir = -me.dir
  flip_x = me.dir < 0
  anim = "Walk"

on collide(other):
  if other.tag != "player":
    return
  if other.vy > 0 and other.world.y < world.y:
    other.vy = -stomp_bounce          # falling onto it from above: a stomp
    burst("Explosion")
    game.camera.shake(3, 0.1)
    game.score += 5
    destroy()
  elif hasattr(other, "hurt"):
    other.hurt(1)
  else:
    restart()
```

Give the enemy the tag `enemy`.

### Enemies with hit points

Add this to an enemy (as a second script, or inside its own) so bullets and swords can hurt it:

```aes
var hit_points = 3
var points = 10

on ready:
  me.max_hp = hit_points
  me.hp = hit_points

func hurt(amount):
  me.hp -= amount
  burst("Sparkles", 6)
  alpha = 0.3
  after(0.1, unflash)
  if me.hp <= 0:
    game.score += points
    burst("Explosion")
    destroy()

func unflash():
  alpha = 1
```

### A health bar

For the player, no script is needed: the health script sets `me.hp` and `me.max_hp`.

1. **Screen UI > Screen (a menu)**. Set **Shows** to **Always (HUD)**.
2. Inside it, **Screen UI > Bar**. Set **Anchor** to Top left, **x** 24, **y** 24, **Width** 200, **Height** 20.
3. **Shows**: `hp`. **Out of**: `maxhp`. Tick **Slides to a new value**.
4. **Inside**: a red, **Behind**: a dark see-through colour, **Corners**: 10. **Text**: `{hp} / {maxhp}`.

For hearts instead of a bar: set **Pieces** to the most hearts (3), **Gap** to 4, and pick a heart sprite for
**Inside** and a grey heart for **Behind**.

For a bar over an enemy: give it the "Enemies with hit points" script, add a **Billboard GUI** inside it
(Insert > Inside the selection), and a **Bar** inside that with **Shows** `hp` and **Out of** `maxhp`. In a
billboard, `hp` means that enemy's own.

### Pickups

A heart that heals:

```aes
var heal = 1

on collide(other):
  if other.tag == "player" and hasattr(other, "hurt") and other.hp < other.max_hp:
    other.hp = min(other.max_hp, other.hp + heal)
    sound("heal")
    burst("Sparkles")
    destroy()
```

A speed boost for 5 seconds. It hides at once, but stays until the boost ends, because its timer goes when it does:

```aes
var boost = 1.5
var seconds = 5

on ready:
  me.used = false

on collide(other):
  if other.tag == "player" and not me.used:
    me.used = true
    me.who = other
    other.speed *= boost
    visible = false
    say("Speed up!", 1)
    after(seconds, done)

func done():
  me.who.speed /= boost
  destroy()
```

`other.speed` is the movement script's `speed` var: vars are values on the node, so other scripts can change them.

### Doors and keys

A key the player picks up (give it a `colour` in Properties):

```aes
var colour = "gold"

on update(dt):
  rotation = sin(game.time * 4) * 10

on collide(other):
  if other.tag == "player":
    game.data[colour] = true
    say(f"You found the {colour} key", 2)
    sound("pickup")
    destroy()
```

A door that opens for the right key. Tick **Solid** on it, so the player can not walk through until it opens.
Since a Solid door stops the player before they overlap, it checks the distance instead of `on collide`:

```aes
var colour = "gold"
var reach = 48

on update(dt):
  player = find("player")
  if not player or distance_to(player) > reach:
    me.told = false
    return
  if game.data.get(colour, false):
    sound("door")
    burst("Dust")
    destroy()
  elif not me.told:
    me.told = true
    say(f"Locked. Find the {colour} key.", 2)
```

A door to another scene, entered by pressing Up while touching it (an **Area** node works well):

```aes
var scene = "scenes/level2.scene"

on collide(other):
  if other.tag == "player" and pressed("up"):
    game.go(scene, "fade", 0.6)
```

> `game.data` lasts while the game plays, also from scene to scene, so a key found in one room opens a door in the
> next. Save it with `game.save()` to keep it after the game closes.

### Camera follow

The easy way: **Insert > Camera** and leave **Follows** empty (it follows the player). **Smooth** sets how softly.

A camera that looks ahead of where the player faces, as a Local script (`scripts/client/camera.aes`, no Camera
node):

```aes
var ahead = 90
var softness = 4

on update(dt):
  player = find("player")
  if not player:
    return
  look = -ahead if player.flip_x else ahead
  k = min(1, softness * dt)
  game.camera.x += (player.world.x + look - game.camera.x) * k
  game.camera.y += (player.world.y - 40 - game.camera.y) * k
```

Each frame the camera moves part of the way to where it should be, so it glides.

### Saving

`game.save()` keeps `game.data` on this computer; `game.load()` brings it back. This Local script keeps a best
score and how many times you played:

```aes
on ready:
  if game.has_save():
    game.load()
  game.data["best"] = game.data.get("best", 0)
  game.data["runs"] = game.data.get("runs", 0) + 1
  game.save()

on event(name, data, sender):
  if name == "win" or name == "lose":
    if game.score > game.data["best"]:
      game.data["best"] = game.score
      say("New best!", 2)
    game.save()
```

Show it in the HUD with `Best: {data.best}`. Saves have slots: `game.save("slot2")`, `game.load("slot2")`,
`game.has_save("slot2")`, `game.delete_save("slot2")`. A save stays on the computer (and the browser) that played.

### Shooting

On the player (a second script in Local > Character). It needs a `bullet` prefab:

```aes
var bullet_speed = 600
var cooldown = 0.25

on ready:
  me.wait = 0

on update(dt):
  me.wait -= dt
  if key("shoot") and me.wait <= 0:
    me.wait = cooldown
    b = spawn("bullet", x, y)
    b.vx = -bullet_speed if flip_x else bullet_speed
    sound("laser")
```

The bullet's own script (a small Box saved as `prefabs/bullet.prefab`):

```aes
var life = 1.5
var damage = 1

on ready:
  after(life, destroy)

on update(dt):
  hit = move(vx * dt, 0)
  if hit.left or hit.right:
    burst("Dust", 4)
    destroy()

on collide(other):
  if other.tag == "enemy" and hasattr(other, "hurt"):
    other.hurt(damage)
    destroy()
```

### Moving platform

A Solid box or block that glides back and forth:

```aes
var dx = 160       # how far across
var dy = 0         # how far up and down
var speed = 1

on ready:
  me.home_x = x
  me.home_y = y

on update(dt):
  t = sin(game.time * speed)
  x = me.home_x + t * dx
  y = me.home_y + t * dy
```

### Spikes, lava and other hazards

```aes
on collide(other):
  if other.tag == "player":
    if hasattr(other, "hurt"):
      other.hurt(1)
    else:
      restart()
```

### A spawner

On an empty Area: makes a prefab now and then, up to a most:

```aes
var prefab = "bat"
var every_seconds = 3
var most = 8

on ready:
  every(every_seconds, make_one)

func make_one():
  if len(find_all("enemy")) < most:
    spawn(prefab, x + randint(-100, 100), y)
```

### Someone to talk to

On an Area by a character: press the action key (Enter, E or Z) to hear the next line:

```aes
var lines = "Hello!|The cave is to the east.|Take care."

on ready:
  me.said = 0

on collide(other):
  if other.tag == "player" and pressed("action"):
    parts = lines.split("|")
    say(parts[me.said % len(parts)], 2.5)
    me.said += 1
```

### Drawing your own HUD

`on draw(g, view)` draws over the game with a canvas, in snake_case:

```aes
on draw(g, view):
  g.font = "700 18px system-ui"
  g.text_align = "right"
  g.fill_style = "#ffffff"
  g.fill_text(f"Best {game.data.get('best', 0)}", view.W - 20, 30)
```

## Server and Local scripts

**Local** scripts (`scripts/client/`) run once on every player's screen. **Server** scripts (`scripts/server/`)
run once for the whole game, on the host (alone, you are the host). Neither is attached to a node; use them for
things that belong to the whole game. Make one with the **+** beside Server or Local in the Explorer.

A server script with a round timer:

```aes
on ready:
  me.time_left = 90
  every(1, tick)

func tick():
  me.time_left = max(0, me.time_left - 1)
  game.net.to_clients("time", me.time_left)
  if me.time_left == 0:
    game.net.to_clients("over", "Time is up!")

on event(name, data, sender):
  if name == "net:hello":
    log(f"Player {sender} says hi")
```

A Local script that shows it:

```aes
on ready:
  me.left = 0

on event(name, data, sender):
  if name == "net:time":
    me.left = data
  if name == "net:over":
    say(data, 2)

on draw(g, view):
  g.font = "700 18px system-ui"
  g.text_align = "right"
  g.fill_style = "#fff"
  g.fill_text(f"Time {me.left}", view.W - 20, 30)
```

| `game.net` | What it is |
| --- | --- |
| `connected`, `online` | Playing with others; online (not Wi-Fi) |
| `id`, `players`, `is_server` | This player's number, how many play, whether this one hosts |
| `me`, `list` | This player (`uid`, `name`, `admin`) and everyone |
| `send(name, data, to)` | A message to every player (or one) |
| `to_server(name, data)` | A message to the host |
| `to_clients(name, data)` | A message from the host to everyone |

Messages arrive in every script's `on event` as `"net:" + name`, with the sender's number.

## Editor tools

An editor tool is a script that runs in the scene editor, as a button, to build levels. It starts with
`tool Name` and has `on run(editor)`:

```aes
tool Coin row

on run(editor):
  for i in range(10):
    editor.add({"name": f"Coin {i + 1}", "type": "sprite", "sprite": "assets/coin.apx", "anim": "Spin",
                "x": 100 + i * 48, "y": 200, "scale": 3, "tag": "coin", "script": "scripts/coin.aes"})
  editor.log("Added a row of coins")
```

`editor.add({...})` puts a node in the scene, `editor.nodes` lists them, `editor.selected` is the picked one,
`editor.find("name")` finds one, `editor.remove(node)` takes one out and `editor.log("...")` writes in the
Output. **Ctrl+Z** undoes what a tool did. Tools are saved in `tools/`.

## JavaScript scripts

Scripts can also be JavaScript (`.js`). They do the same things with the engine's camelCase names:

```js
Aether.script('player', {
  vars: { speed: 240, jump: 620 },
  update(dt) {
    const x = this.game.input.axis('left', 'right');
    this.vx = x * this.speed;
    if (this.game.input.pressed('jump') && this.onFloor) this.vy = -this.jump;
  },
  onCollide(other) {
    if (other.tag === 'coin') { this.game.score++; other.destroy(); }
  }
});
```

Aether Script compiles to the same thing, so both kinds can be in one game.

## When a script goes wrong

- A mistake while reading the script shows in the editor, with the line.
- A mistake while the game plays shows over the game in the Play tab, with the node's name, the script and the
  line, and in **Show the log**. **Try again** starts over.
- `log("x is", x)` writes in the log, to see what a value is while the game plays.

| You see | What to check |
| --- | --- |
| `there is no "speeed" here` | The spelling, or give it a value first |
| `this is none, so it has no "x"` | `find()` gave None: check the name or tag, and use `if player:` |
| Something happens many times | `on collide` runs every frame: guard it with `me.used` |
| The player falls through the floor | Tick **Solid** on the floor, and move with `move()` |
| The player walks through walls | Use `move()`, not `x +=`, for the player |
| A var does not change | A node's own value in Properties wins over the script's starting value |

> Change one thing, press **Ctrl+F5**, and check. Small steps find mistakes fast.
