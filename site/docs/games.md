# The game engine

The Aether Engine is built into Aether Game Maker, with nothing to install. You build a level in the scene
editor, give its nodes short scripts, and play it at once. This guide covers scenes, every kind of node, the
scene editor, and how lights, sounds, screens, 3D and multiplayer work.

New here? Start with [Start with Game Maker](game-maker.md). For the scripts themselves, see
[Scripting your game](game-scripts.md).

## How a game is built

| Part | What it is | Where it lives |
| --- | --- | --- |
| **Project** | The game's name, 2D or 3D, its first scene, PC and phone, multiplayer | `<Name>.aether` |
| **Scene** | One level or menu: its size, background, lighting and nodes | `scenes/*.scene` |
| **Node** | One thing in a scene: a sprite, a block, a light, a button... | inside a scene |
| **Script** | What a node (or the whole game) does | `scripts/*.aes` or `*.js` |
| **Prefab** | A node (and what is inside it) saved to place again or spawn from a script | `prefabs/*.prefab` |
| **Assets** | Sprites, tilesets, sounds, music, effects, screens | `assets/`, `ui/` |

> **Games are made of scripts.** The player, a coin, an enemy and the goal each have a short Aether Script you
> can read and change. Walls and floors are **Solid**, and first person is a setting. Games made with older
> versions of Aether used ready-made behaviours; see [Older games](#older-games-turn-into-scripts).

### The project file

```json
{ "aether": "game", "version": 1, "name": "My Game", "engine": "aether", "language": "web",
  "mode": "2d", "main": "scenes/main.scene",
  "platforms": { "pc": true, "phone": true }, "orientation": "landscape",
  "multiplayer": { "enabled": false, "maxPlayers": 4 } }
```

| Field | What it means |
| --- | --- |
| `mode` | `"2d"` or `"3d"` |
| `main` | The scene the game starts in |
| `platforms` | `pc` and `phone`: phones get on-screen controls |
| `orientation` | `"landscape"` or `"portrait"` on phones |
| `multiplayer` | `enabled`, `maxPlayers`, and `mode`: `"wifi"` or `"online"` |

## Scenes

A scene is one level, menu or room. With nothing picked, Properties shows the scene's own settings:

| Setting | What it does |
| --- | --- |
| **Name** | The scene's name (`{scene}` in UI text shows it) |
| **Width**, **Height** | The size of the level, in pixels |
| **Background** | The colour behind everything |
| **Grid** | The grid that Snap and Shift+arrow use (16 by default) |
| **Window width**, **Window height** | How much of the level the game window shows |
| **Lighting (darkness, lights)** | Turns lighting on (see [Light and darkness](#light-and-darkness)) |

The level's x goes right and y goes down, in pixels. A node's `x` and `y` is its middle.

To make another level: in the Toolbox or File Explorer, copy `scenes/main.scene` to `scenes/level2.scene`, open
it and change it. A script moves to it with `goto("scenes/level2.scene")`, and the starter goal does it for you
when you set its `next_scene`.

## The scene editor

Open a `.scene` file (from the Engine page, the Toolbox or Files). The editor has four parts.

### The bar at the top

| Control | What it does |
| --- | --- |
| **Play** | Plays the game (**Ctrl+F5**) |
| **Select** (**Ctrl+1**) | Click to pick, drag to move |
| **Move** (**Ctrl+2**) | Arrows on the picked node: drag one to move along it, or the middle to move freely |
| **Scale** (**Ctrl+3**) | Handles: a side changes the width or height, the corner changes the size |
| **Rotate** (**Ctrl+4**) | A ring: drag it to turn the node; with Snap on it turns in 15 degree steps |
| **Paint** (**B**) | Shows when a tilemap is picked: left button paints the picked tile, right button erases |
| **Snap to the grid** | Moving lands on the grid |
| **Show the whole level** | Zooms to fit the level |
| **Show the screen UI over the level** | Shows or hides the HUD and menus |
| **Show the lighting** | Shows the level as the game will light it (when lighting is on) |
| **Insert** | Adds a node in the world (below) |
| **Screen UI** | Adds a screen or a UI node (below) |
| **Code** | New code: a class for the picked node, or a script for the whole game, each player, or an editor tool |
| **Save**, **Undo**, **Redo** | **Ctrl+S**, **Ctrl+Z**, **Ctrl+Y** |
| **Group**, **Ungroup**, **Duplicate**, **Delete** | **Ctrl+G**, **Ctrl+Shift+G**, **Ctrl+D**, **Del** |
| **Connect Claude** | Lets Claude Code build and test this game with you |
| The zoom (like `100%`) | Click to show the whole level |

### Working in the level

| Do this | To |
| --- | --- |
| Click | Pick a node. **Ctrl**+click adds to the picked ones |
| Drag | Move what is picked |
| Mouse wheel | Zoom |
| Middle button drag, or **Space** and drag | Look around |
| Arrow keys | Move the picked nodes 1 pixel (**Shift**: one grid step) |
| **F** | Show the picked node (or the whole level) |
| **Esc** | Pick nothing, stop painting |
| **Ctrl+A** | Pick everything |

The gizmo (the Move arrows, the Scale handles and the Rotate ring) shows on the picked node. The corner of the
level view says the scene's size.

### Insert

**Insert** adds a node in the middle of the view: **Box**, **Text**, **Sprite**, **Block**, **Tilemap**,
**Area (trigger zone)**, **Particles**, **Sound**, **Light**, **Camera** and **Group**.

Under "Inside the selection" it adds a node inside the picked one: **Highlight**, **UI Gradient**, **Attachment**,
**Billboard GUI** and **Surface GUI**.

### Screen UI

**Screen UI** adds the game's menus and HUD: **Screen (a menu)**, **Frame**, **Text**, **Button**, **Image**,
**Bar**, **List layout** and **Grid layout**. See [Screens and UI](#screens-and-ui).

### The Explorer

The Explorer (left) lists every node, as a tree, in two sections:

- **Workspace**: the world (sprites, blocks, lights...).
- **GUI**: the screens and their UI.

Drag a node onto another to put it inside; children move, turn and scale with their parent. A **+** on a node
adds something inside it. Type in **Filter the Explorer** to find a node by name. Right-click a node for
**Rename**, **Show it in the level**, **New class** (or **Edit its class**), **Save as prefab**,
**Duplicate**, **Group**, **Ungroup** and **Delete**.

Below the nodes are the game's own scripts:

- **Server**: scripts that run once for the whole game, on the host (`scripts/server/`).
- **Local**: scripts that run on every player's machine (`scripts/client/`). The player's own scripts are in
  Local > Character.

The **+** beside each makes a new script there.

### The Toolbox

The Toolbox (the second tab on the left) holds **This game's files**:

- **Sprites** (click one to put it in the level), **Sounds**, **Scenes** (click to open), **Scripts**
  (click to open) and **Prefabs** (click to put one in).
- **Make assets**: buttons that open Pixel Studio, Import a picture as sprites (Pixel Import), Particle
  Studio, SFX Studio, Music Studio and GUI Studio.

The refresh button looks for new files in the game folder.

## Properties

Pick a node and Properties (right) shows it in parts.

### Node

| Property | What it does |
| --- | --- |
| **Name** | The node's name. Scripts find it with `find("Name")` |
| **Tag** | A group name: `player`, `enemy`, `coin`, or your own. Scripts check `other.tag == "coin"` |
| **x**, **y** | Where it is (its middle). Inside a parent, from the parent's middle |
| **Size** | How big it is (`scale`): 2 is twice as big |
| **Turn** | Its rotation, in degrees |
| **Visible** | Shown or hidden |
| **On the screen (HUD)** | Text, sprites, boxes and particles that stay put on the screen while the camera moves |
| **Solid (wall or floor)** | Players and anything that moves with `move()` can not go through it |
| **First person (3D)** | On a sprite in a 3D game: the game is seen through its eyes |
| **Opacity** | 0 is see-through, 1 is solid |

Then come the kind's own settings (the next sections), then its **Class**.

### Class: the node's script

A node's script is its class. With none, **New class** makes one. With one, its card shows the file name,
**Edit** (open it) and **x** (take it off the node), and under it the script's `var`s. Each node can have its
own values for them: two coins can share `coin.aes` and still be worth 1 and 5.

A node can have more than one script: a `scripts` list runs too, each shown as its own card ("Also runs while
the game plays"). **Save as prefab** saves the node and what is inside it into `prefabs/`.

**More** shows any other values the node has, so nothing in the file is lost.

## Nodes and their kinds

| Kind | What it is | Its own settings |
| --- | --- | --- |
| **Sprite** | A picture, animated | Sprite, Animation, Flip across, Flip down, Material |
| **Block** | One tile of a tileset | Tileset, Tile, Tile size, Colour, Flip across, Material |
| **Tilemap** | A grid of tiles you paint | Tileset, Tile size, Columns, Rows, Solid |
| **Box** | A coloured rectangle | Width, Height, Colour, Material, Glow, Glow colour |
| **Text** | Words in the world | Text, Size, Colour |
| **Area** | An invisible zone that scripts react to | Width, Height, Picture |
| **Particles** | An effect: fire, smoke, sparks | Effect, On, Rate, Life, Speed, Spread, Angle, Gravity, Size, Colour, Colour at the end |
| **Sound** | A sound in the world | Sound, Plays at the start, Loops, Music, Volume, Quieter far away, Range, Pitch change, Fade |
| **Light** | Light in a dark scene | Radius, Colour, Brightness, Flicker |
| **Camera** | What the game window shows | Zoom, Smooth, Follows, Offset x, Offset y, Active |
| **Group** | Holds other nodes | (a screen when it is screen UI) |
| **Highlight** | An outline round its parent | On, Colour, Width, Look, Opacity, Pulse, Fill, Fill opacity |
| **UI Gradient** | A colour gradient on its parent | On |
| **Attachment** | A point on a node, like a hand that holds a tool | |
| **Tool** | An item a character holds | Sprite, Animation, Can be picked up, Grip x, Grip y, Grip turn |
| **Billboard GUI** | UI that floats over its parent, like a name tag | Width, Height, Where (Above, Below, Middle), Seen from, Grows with zoom |
| **Surface GUI** | UI drawn on its parent, like a sign | Width, Height, Glows |

**Material** gives a sprite, block or box a look: Plastic, Metal, Gold, Glass, Ice, Wood, Stone, Brick, Marble,
Grass, Sand, Neon, Water or Lava. **Glow** (with a glow colour) makes anything shine, which looks best with
lighting on.

## Sprites and animations

A sprite node shows a Pixel Studio sprite (`.apx`), an Art Studio picture (`.art`) or a `.png`. Pick its file in
**Sprite**, or click a sprite in the Toolbox to put a new one in the level.

A Pixel Studio sprite can hold several animations, like Idle, Walk, Jump and Fall. **Animation** is the one it
shows at the start. A script changes it:

```aes
on update(dt):
  if not on_floor:
    anim = "Jump" if vy < 0 else "Fall"
  elif vx != 0:
    anim = "Walk"
  else:
    anim = "Idle"
  if vx != 0:
    flip_x = vx < 0      # face the way it walks
```

`anim = "Walk"` keeps the animation going if it is already playing. `me.play("Attack")` does the same.

> Keep one pixel size for the whole game. The templates draw 16 pixel tiles and sprites at a Size of 2 or 3.

## Tilemaps and blocks

A **tileset** is one picture with tiles side by side, each the same size (a 96 x 16 picture is six 16 pixel
tiles). Tile 0 is the first.

There are two ways to build ground and walls from it:

- **Blocks**: each block is one tile, a node of its own. The templates use a `Level` group of blocks, each
  **Solid**, at Size 2. Pick a block and click a tile under **Tile** to change it. Blocks are easy to move and
  can each have a script.
- **A tilemap**: one node with a grid of tiles. Pick it, pick a tile under **Tile to paint**, then paint in the
  level with the left button (right button erases, **B** stops painting). Changing **Columns** and **Rows** keeps
  the tiles you painted. Tick **Solid** to make every painted tile a wall.

**Turn it into blocks** changes a tilemap into a group of blocks, one per painted tile, so you can move or script
each one.

## Cameras

Without a Camera node, the view stays still (a script can still move it with `game.camera.x` and
`game.camera.y`, the middle of the view). A **Camera** node moves the view by itself:

| Setting | What it does |
| --- | --- |
| **Follows** | The name of a node to follow. Empty: it follows the player |
| **Smooth** | How softly it catches up (0 is at once; 0.12 is gentle) |
| **Zoom** | 2 shows things twice as big |
| **Offset x**, **Offset y** | Look a little ahead or above |
| **Active** | The camera in charge (a scene can have more than one) |

Scripts can move it too:

```aes
game.camera.shake(6, 0.25)          # shake: how much, for how long
game.camera.follow("Boss")          # follow another node
game.camera.zoom_to(1.5, 0.8)       # zoom in over 0.8 seconds
game.camera.move_to(640, 360, 1)    # glide to a place
game.camera.use("Boss cam")         # switch to another Camera node
```

## Moving, physics and Solid

The engine does not move things by itself: scripts do, with `move()`.

- `move(dx, dy)` moves the node and slides it along anything **Solid**, so it stops at walls and lands on
  floors. It sets `on_floor`, and gives back which sides hit: `hit.bottom`, `hit.top`, `hit.left`, `hit.right`.
- Gravity is a line in the movement script: `vy += gravity * dt`.
- `vx` and `vy` are the node's speed; the script decides what to do with them.
- Changing `x` and `y` straight away moves a node through walls. Use it for things that should (a floating coin,
  a ghost).

A node is a wall or a floor when **Solid (wall or floor)** is ticked. A tilemap with **Solid** ticked makes every
tile solid.

**Falling out of the level**: below the lowest solid ground is `game.fall_line`. The starter movement script puts
the player back on the last safe ground and takes a heart (or restarts the level with no hearts).

**Touching**: when two nodes overlap, each node's `on collide(other)` runs, every frame they overlap. Areas,
coins and enemies use it. See [Scripting your game](game-scripts.md#move-and-collisions).

## First person and third person

These are settings on a node, not scripts:

- **First person (3D)**: tick it on the player sprite in a 3D game. The game is seen through its eyes. Its
  settings: **Field of view**, **Sky**, **Floor** (colours), **Fog** (how far you see) and **Facing** (where it
  looks at the start). Its movement script walks and turns it, looking along `me.facing`.
- **Third person**: a 3D model with `"thirdPerson": true` walks with W and S (or the arrows), turns with A and D,
  runs with Shift and jumps with Space, while the camera follows behind. It plays the model's own Idle, Walk,
  Run, Jump and Fall clips. Its settings are `moveSpeed`, `runSpeed`, `turnSpeed`, `jump`, `gravity`,
  `distance`, `height`, `fov`, `sky`, `floor` and `fog`.

## 3D

A 3D game (`"mode": "3d"`) is built on a map. The level is a group named **Map** that holds **Block** nodes: each
block is a wall one tile wide, with its tile's picture on its sides. Sprites (coins, enemies) show as pictures that
always face you.

The scene editor shows a 3D game in 3D, with extra tools in the bar:

| Tool | What it does |
| --- | --- |
| **Walls** | Click the floor to put a block there, or a block's side to build next to it. Drag to keep going |
| **Erase** | Click a block to take it away |
| **Paint** | Click a block to give it the tile picked in Properties |
| **Room** | Drag across the floor: walls all round, floor inside |
| **Map from above** | Switch between the 3D view and the flat map |
| **Start here** | The player starts where you are in the 3D view, looking the same way |

Moving around the 3D view:

| Do this | To |
| --- | --- |
| Right button drag | Look around |
| Middle button drag | Slide the view |
| Mouse wheel | Go forward and back |
| **W A S D** or the arrows | Fly around (**Shift**: faster) |
| **Q** and **E** | Go down and up |

> Leave corridors at least one tile wide, and test that the player fits through every door.

3D games play in your browser when you press Play.

## Light and darkness

Tick **Lighting (darkness, lights)** in the scene's Properties. Then:

- Click a ready-made look: **Day**, **Sunset**, **Night**, **Cave**, **Spooky** or **Day and night**.
- **Light where no lamp is**: how bright the dark parts are (0 is black).
- **Dark edges**: a vignette round the screen.
- **Glow**: bloom round bright things.
- **Tint** and **Tint colour**: a colour over everything.
- **Darkness colour**: the colour of the dark.
- With **Day and night**: **Starts at** (0 midnight, 0.5 noon) and **A day lasts** (seconds).

Put **Light** nodes where it should be bright: a torch (with **Flicker**), a lamp, a lantern inside the player so
it moves with them. Anything with **Glow** shines in the dark.

Scripts can change it: `game.lighting.time = 0.5` (noon), `game.lighting.ambient = 0.2`, and
`game.lighting.is_night` asks.

## Screens and UI

Screen UI is drawn over the game and does not move with the camera. It lives in the Explorer's **GUI** section.

### Screens

A **Screen (a menu)** is a group that holds UI nodes. Its settings:

| Setting | What it does |
| --- | --- |
| **Shows** | **Always (HUD)**, **At the start**, **On a win**, **On a loss** or **When paused** |
| **Pauses the game** | Play stops while it shows (for menus) |

A start screen: a screen that shows **At the start**, pauses the game, and has a title and a **Play** button
whose action is **close**. A win screen shows **On a win** with an **Again** button that restarts.

Scripts show and hide screens by name: `game.show("Shop")`, `game.hide("Shop")`, `game.toggle("Map")`.

### UI nodes

Every UI node has an **Anchor** (Top left, Top, Top right, Left, Middle, Right, Bottom left, Bottom, Bottom
right), **x** and **y** from it, a **Width** and a **Height**. Anchors keep the HUD in the right place on any
screen size.

| Node | Settings |
| --- | --- |
| **Frame** | Fill, Corners, Border, Border colour. A panel that holds others |
| **Text** (label) | Text, Size, Colour, Align |
| **Button** | Text, Size, Fill, Text colour, Corners, When clicked, Screen / scene |
| **Image** | Sprite |
| **Bar** | See below |
| **List layout** | Direction (Down, Across), Align, Gap, Margin, Fill the width: lines up what is inside |
| **Grid layout** | Cell width, Cell height, Gap, Margin, Columns (0: fit), Align |

Text can show live values in `{ }`:

| Write | Shows |
| --- | --- |
| `{score}` | The score |
| `{hp}`, `{maxhp}` | The player's hearts, and how many it can have |
| `{time}` | Seconds since the level started |
| `{players}` | How many are playing |
| `{scene}`, `{fps}`, `{name}`, `{id}` | The scene's name, frames a second, the player's name and id |
| `{data.coins}` | A value a script keeps in `game.data` |
| `{Boss.hp}` | A value of a node, by its name |

For example `Score: {score}` or `{hp} / {maxhp}`.

### Buttons

**When clicked** says what a button does; **Screen / scene** is what it acts on:

| Action | What it does | Screen / scene |
| --- | --- | --- |
| Close this screen (and play) | Closes the screen it is on | |
| Restart the level | Starts the level again | |
| Go to a scene | Goes to another scene | `scenes/level2.scene` |
| Show / Hide / Show-hide a screen | Shows, hides or toggles a screen | the screen's name |
| Pause, Resume | Pauses or carries on | |
| Back to the start screen | Shows the start screen | |
| Play a sound | Plays a sound | the sound's name |
| Send an event to scripts | Every script's `on event` gets it | the event's name |
| Nothing (scripts handle it) | Nothing | |

A button can also have a `clickSound`.

### Bars

A bar shows a value out of a most, like health, time or power.

**What it shows**

| Setting | What it does |
| --- | --- |
| **Shows** | The value: `hp`, `score`, `time`, `data.power`, or `NodeName.prop` (like `Boss.hp`) |
| **Out of** | The most: a number, or a value like `maxhp` |
| **Fills** | From which side: Left to right, Right to left, Bottom to top, Top to bottom |
| **Slides to a new value** | The bar slides instead of jumping |

**Colours**: **Inside** (the filled part), **Behind** (the empty part), **Corners**, **Inside margin** (a gap
between the edge and the fill), **Border** and **Border colour**.

**Pictures (any sprite)**: any sprite of your game can be:

- **Inside**: the picture of the filled part. As the bar empties, the picture is cut, not squashed.
- **Behind**: the picture of the empty bar.
- **Frame on top**: a picture drawn over the whole bar, like an ornate border.
- **Smooth pictures**: off keeps pixel art crisp.

**Pieces (hearts, cells)**: **Pieces** splits the bar into that many equal parts that fill one by one (0 is one
bar), with a **Gap** between them. Five pieces with a heart picture inside and a grey heart behind make a row of
hearts.

**Text**: words over the bar (like `{hp} / {maxhp}`), its **Text size** and **Text colour**.

### UI that follows a node

- **Billboard GUI**: put it inside a node, then UI nodes inside it. It floats **Above**, **Below** or in the
  **Middle** of the node and moves with it: name tags, an enemy's health bar. **Seen from** hides it when the
  camera is far.
- **Surface GUI**: UI drawn on the node itself, like a sign or a screen on a wall.

GUI Studio designs whole screens with shapes, effects and animations, and adds them to the game. See
[GUI Studio](gui.md).

## Sounds and music

A **Sound** node plays a sound in the world:

| Setting | What it does |
| --- | --- |
| **Sound** | A `.sfx`, `.wav`, `.ogg`, `.mp3` or `.song` of the game |
| **Plays at the start** | Starts when the scene starts |
| **Loops** | Plays again and again (rain, wind, a fire) |
| **Music** | Plays as music: a new song fades from the old one |
| **Volume** | 0 to 1 |
| **Quieter far away**, **Range** | It gets quieter and pans with distance from the camera |
| **Pitch change** | A little random pitch each time, so it never sounds the same |
| **Fade** | Seconds to fade music in |

A sound's name is its file name without the ending. From a script: `sound("coin")`, `game.music("level")` and
`game.stop_music(1)`. Make sounds and songs in [Sound Studio](sound.md).

## Particles

A **Particles** node plays an effect, live in the editor too. Pick an **Effect**: a preset (Embers, Fireflies,
Fire, Smoke, Explosion, Sparkles, Rain, Snow, Magic, Dust, Confetti, Blood, Bubbles, Trail) or one of yours made
in [Particle Studio](particles.md). Or set its own **Rate**, **Life**, **Speed**, **Spread**, **Angle**,
**Gravity**, **Size** and colours. **On** starts and stops it.

From a script, `burst("Sparkles")` plays an effect once at the node, and `game.burst("Explosion", x, y)` anywhere.

## Prefabs

A prefab is a node saved to use again: a bullet, an enemy, a pickup.

1. Build it in a scene, with its script and anything inside it.
2. Right-click it in the Explorer > **Save as prefab** (or the button in Properties). It goes in `prefabs/`.
3. Click it in the Toolbox under **Prefabs** to put a copy in the level, or spawn it from a script:

```aes
on update(dt):
  if pressed("shoot"):
    bullet = spawn("bullet", x, y)     # "bullet": prefabs/bullet.prefab
    bullet.vx = -600 if flip_x else 600
```

The spawned node's script starts at once (`on ready`). Open a `.prefab` file to change it in the scene editor.

## Multiplayer

Turn on **Multiplayer over Wi-Fi** when you create the game (or set `multiplayer.enabled` in the project file).

- Each player runs the game on their own screen. The player scripts in Local > Character run for each player.
- Other players show in the game with name tags, moving as they move.
- **Server** scripts (`scripts/server/`) run once, on the host: round timers, scores, spawning.
- **Local** scripts (`scripts/client/`) run on every player's screen: the HUD, the camera, sounds.

To play, open the Play tab's **Play together**: **Host a game** on this PC, **Join** another, or **Play online** in
a room. Scripts talk with messages:

```aes
# a player tells the server (here, when it takes a coin)
on collide(other):
  if other.tag == "coin":
    game.net.to_server("scored", 1)

# the server tells everyone (in a Server script)
func start_round():
  game.net.to_clients("round", {"left": 30})

# anywhere: messages arrive as events named "net:..."
on event(name, data, sender):
  if name == "net:round":
    say(f"{data.left} seconds left")
```

`game.net.connected`, `game.net.id`, `game.net.players` (how many), `game.net.is_server` and `game.net.me`
tell you about the game. Online play (`"mode": "online"`) uses Firebase, which you set up with your own Firebase
project.

## Exporting

| To | How | Notes |
| --- | --- | --- |
| **The web** | Every Play makes `export/web/` | `index.html`, the engine, the game and every sprite and sound. Runs in any browser and on phones (with touch controls when the game has phone on) |
| **One file** | **Save as one file (.aethergame)** | The whole game, to send to someone with Aether |
| **Windows** (.exe) | Coming to Game Maker | A game that starts straight into itself, with its own name and icon |
| **Android** (.apk) | Coming to Game Maker | An app you install by opening it on the phone |

See [Share your game](game-maker.md#share-your-game) to put the web game online.

> Only files inside the game folder go with it. Keep every sprite, sound and script there.

## Older games: Turn into scripts

Games made with earlier versions of Aether gave nodes ready-made **behaviours** (Platformer, Collectible, Enemy,
Goal, Shooter...). They still play. When you open one, Properties says so:

> "This node has ready-made behaviours from an older game." with a **Turn into scripts** button.

**Turn into scripts** writes Aether Scripts that do the same into the game's `scripts/` folder and attaches them,
for the whole scene and its prefabs at once. It is one undo step (**Ctrl+Z** takes it back). A Solid behaviour
becomes the **Solid** setting, and First person becomes the **First person (3D)** setting. After that, the game is
made of scripts you can read and change, like a new one.

New games have no behaviours, and you can not add them: write a short script instead.
[Scripting your game](game-scripts.md#recipes) has ready recipes for what the behaviours did.

## Tips

> Test often. Press **Ctrl+F5** after each small change: it is quicker to find a mistake in one change than in
> ten.

> Name your nodes. `find("Boss")` is easier to read than an id, and the Explorer is easier to search.

> Put things that belong together in a group (**Ctrl+G**): a house and its door, a level's blocks. Moving the
> group moves them all.
