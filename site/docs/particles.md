# Particle Studio

Particle Studio makes effects out of many small particles: fire, smoke, sparks, magic, explosions, rain, snow,
dust and confetti. You change numbers and see the effect move at once, then use it in your game.

Open it with the command **Open Particle Studio**, or from the scene editor's Toolbox (**Make assets > Particle
Studio**). **Open a particle effect** opens a `.particles` file.

## The window

- **Presets** on the left: ready-made effects to start from.
- **The preview** in the middle: the effect, playing live. **Drag** in it to move the emitter, **click** it to fire
  a burst. **Dark** and **Light** change the background behind it, to see how it looks in a night level or a
  bright one.
- **The settings** on the right, in three parts: **Emitter**, **Motion** and **Look**.

**Ctrl+Z** and **Ctrl+Y** undo and redo.

## Presets

| Preset | Good for |
| --- | --- |
| **Embers** | Glowing bits rising from a fire |
| **Fireflies** | Soft lights drifting at night |
| **Fire** | A torch, a campfire, a burning barrel |
| **Smoke** | Chimneys, after an explosion |
| **Explosion** | One big burst |
| **Sparkles** | Coins, pickups, magic |
| **Rain**, **Snow** | Weather over the level |
| **Magic** | Spells, portals |
| **Dust** | Landing, running, a door opening |
| **Confetti** | Winning, a level done |
| **Blood** | Hits |
| **Bubbles** | Under water |
| **Trail** | Behind a fast thing, like a dash |

Pick the closest one, then change it.

## Emitter: where particles come from

| Setting | What it does |
| --- | --- |
| **Shape** | **point** (one spot), **circle** (anywhere in a circle), **ring** (on its edge), **box** (in a rectangle), **line** (along a line) |
| **Radius** | The circle or ring's size |
| **Width**, **Height** | The box's or line's size (a wide box over the level makes rain) |
| **Per second** | How many particles a second, for a steady flow |
| **Burst** | How many come at once, all together |
| **Loop** | Keeps going. Off: it plays once |
| **Stop after (s)** | For a flow that ends by itself |
| **Max particles** | The most at one time, to keep the game fast |

**Fire one burst** shows a burst now.

> A flow (fire, smoke, rain): **Per second** above 0, **Loop** on. A one-shot (explosion, coin pop): **Per
> second** 0, **Burst** 20 to 60, **Loop** off.

## Motion: how they move

| Setting | What it does |
| --- | --- |
| **Life (s)** | How long each particle lives, from a shortest to a longest |
| **Speed** | How fast they start, from a slowest to a fastest |
| **Direction** | Which way they go, in degrees: -90 is up, 90 is down, 0 is right |
| **Spread** | How far from that direction they may go: 0 is a beam, 360 is every way |
| **Gravity** | Pulls them down (above 0) or up (below 0) |
| **Drag** | Slows them down over time, like air |
| **Wind** | Pushes them sideways |
| **Turbulence** | Makes them wander, like smoke |
| **Spin (deg/s)** | How fast each particle turns |

## Look: how they look

| Setting | What it does |
| --- | --- |
| **Particle** | **square**, **circle**, **spark**, **star**, or a **Picture** (any picture or Pixel Studio sprite) |
| **Size start / end** | Big to small (or small to big) over a particle's life |
| **Size variety** | Some bigger, some smaller |
| **Colour over life** | Colour stops from birth (0) to the end (1): yellow to red for fire. **Add a stop** for more |
| **Fade over life** | How see-through it is over its life: fade in, hold, fade out |
| **Blend** | Normal, or glowing (light adds up where particles overlap: fire, magic, sparks) |

> Glowing blend looks best on a dark background and with the scene's lighting on.

**Choose a picture for the particles** uses your own: a leaf, a star, a petal. The picture must be inside the
game's folder; Particle Studio tells you when it is not, so you can copy it into `assets/`.

## Save and use

1. Type a **Name**.
2. Click **Add to game**: it saves into the open game's `assets/effects/` folder. (**Save**, **Ctrl+S**, saves it
   anywhere.)
3. Use it:
   - **In the level**: **Insert > Particles**, then pick your effect as its **Effect**. It plays live in the
     editor too. **On** starts and stops it.
   - **From a script**: play it once.

```aes
# at this node: a puff of your effect, 12 particles
func puff():
  burst("sparks", 12)

# anywhere in the level
func boom(x, y):
  game.burst("Explosion", x, y)

# when a coin is taken
on collide(other):
  if other.tag == "player":
    burst("Sparkles")
    destroy()
```

An effect's name is its file name without the ending (`assets/effects/sparks.particles` is `"sparks"`), or a
preset's name.

A Particles node can also be the child of a moving node: put a Fire effect inside a torch the player carries, or
a Trail inside a fast enemy, and it moves with it.

## Ideas

| Effect | How |
| --- | --- |
| **Torch** | Fire preset, point shape, Per second 40, small Size, a Light node beside it with Flicker |
| **Landing dust** | Dust preset, Burst 10, Loop off, Direction -90, Spread 160, low Speed. `burst("Dust")` on landing |
| **Rain** | Rain preset, box shape as wide as the view, Direction 100, high Speed, Max particles 600 |
| **Coin pop** | Sparkles, Burst 15, Loop off, glowing blend, yellow to white |
| **Magic portal** | Magic preset, ring shape, Turbulence, purple to blue, glowing blend |
| **Hit flash** | Explosion with a short Life (0.2 s), small, white to orange |

## The file

A `.particles` file is JSON, so you can also write it as text:

```json
{ "aether": "particles", "version": 1, "name": "sparks",
  "shape": "point", "radius": 20, "w": 120, "h": 40, "rate": 30, "burst": 0, "loop": true, "duration": 0, "max": 800,
  "life": [0.6, 1], "speed": [60, 140], "angle": -90, "spread": 60, "gravity": 200, "drag": 0, "wind": 0,
  "turbulence": 0, "spin": [0, 0], "size": [5, 0], "sizeJitter": 0.3,
  "colors": [[0, "#ffd166"], [1, "#ff6b81"]], "alpha": [[0, 1], [0.7, 1], [1, 0]],
  "particle": "square", "sprite": "", "blend": "normal" }
```

Pairs like `life` and `speed` are a lowest and a highest; `size` and `spin` are a start and an end. `colors` and
`alpha` are stops: a time from 0 to 1, and a value. `blend` is `normal` or `add` (glowing).
