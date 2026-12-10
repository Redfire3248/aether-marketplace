# Art Studio and pixel art

Game Maker has two drawing studios and a set of picture tools:

| Tool | Best for | Saves as |
| --- | --- | --- |
| **Art Studio** (**Art** in the dock) | Painted pictures, pixel art with layers, characters with bones and animation | `.art` |
| **Pixel Studio** (**Images** in the dock) | Sprites and tilesets with several animations, frame by frame | `.apx` |
| **Pixel Import** | Turning any picture, GIF or sprite sheet into clean pixel art | `.apx` |
| **Remove a background** | Cutting a picture out of its background | `.png` |
| **AI Image Studio** | Making pictures with AI, on your own graphics card | `.png` |

Games use all of them: a sprite node can show an `.apx`, an `.art` or a `.png`, and it reloads while the game runs
when you save the picture.

## Pixel art in a few rules

Pixel art is the native look of Aether games. These rules make it look good:

- **Small pictures, drawn big.** A player or enemy is 16 x 16 pixels (16 x 24 for a tall person), a coin 8 x 8 to
  12 x 12, a tile 16 x 16. In the scene they show at a Size of 2 or 3.
- **One pixel size for the whole game.** Don't mix a 16 pixel hero with a 64 pixel tree at the same Size.
- **One palette.** 8 to 16 colours for the game. Each object gets a dark, a middle and a light of its colour.
- **Outline in a very dark colour**, not pure black (like `#1b1d2b`), so the shape reads on any background.
- **Light from the top left.** The top and left edges a shade lighter, the bottom and right a shade darker.
- **Silhouette first.** Fill the shape in one colour and check it reads, then shade it, then add details.
- **Contrast.** The player stands out from the level; danger looks dangerous (red, spikes); coins shine (yellow
  with one white pixel).
- **Tiles must tile.** The left and right edges of a ground tile match, so a row of them has no seams.

## Art Studio

Click **Art** in the dock (or the command **Open Art Studio**).

### A new artwork

The start of Art Studio asks what to make:

- **Pixel Art**: crisp pixels, one at a time. For sprites and tiles.
- **Paint**: soft brushes, for smooth art like backgrounds and title screens.
- **Start from a picture**: open a picture and paint on it.

It also lists **Recent** pictures, and **Open an Art Studio picture** opens an `.art` file.

### The tools

| Tool | Key | What it does |
| --- | --- | --- |
| **Brush** | **B** | Paints. In Pixel Art it sets pixels; in Paint it is soft |
| **Eraser** | **E** | Takes away |
| **Fill** | **G** | Fills an area of one colour |
| **Line** | **L** | A straight line |
| **Rectangle** | **U** | A filled box; hold **Alt** for an outline |
| **Ellipse** | **O** | A filled circle or oval; hold **Alt** for an outline |
| **Pick a colour** | **I** | Takes a colour from the picture |
| **Move the layer** | **V** | Drags the whole layer |

The settings above the picture change with the tool:

| Setting | What it does |
| --- | --- |
| **Size** | How big the brush is |
| **Hardness** | A hard edge or a soft one (Paint) |
| **Steady** | How much a line is smoothed as you draw it, so it comes out clean even with a mouse |
| **Spread** | For Fill: how different a colour can be and still be filled |
| **Opacity** | How see-through the paint is |

**COLOURS** has the colour you paint with and a palette to pick from: Endesga 32, PICO-8, Sweetie 16, Aether,
NES, Game Boy, 1-Bit, Grayscale, or **Custom**.

### Layers

**LAYERS** lists the picture's layers, top first:

- **New layer** adds one; **Delete the layer** takes it away (a picture keeps at least one).
- **Show** and **Hide**, and **Opacity** for each layer.
- **Move the layer up** and **down** to change what is in front.
- **Import**: bring in a picture as a new layer.

Paint on a paint layer. A layer of shapes or an item slot can not be painted on: make a paint layer for that.

**Fit the picture in the window** zooms to see all of it. **Ctrl+Z** and **Ctrl+Y** undo and redo.

### Rig: bones for a character

Art Studio can make a character move like a puppet: draw it once, give it bones, then animate the bones. The bar
switches between three modes: **Draw**, **Rig** and **Animate**.

1. **Draw** the character, or import it. Parts that move on their own (arms, legs, head) are best on layers of
   their own. **Cut into parts** splits a one-piece picture into parts on their own layers.
2. Go to **Rig** and make the skeleton:
   - **Make a skeleton** reads the character's outline (standing in a T-pose or A-pose) and places a spine,
     head, arms and legs.
   - Or use the **Bone** tool (**B**): drag from a joint to where the bone ends. Start at a bone's tip to chain
     the next one.
   - **Rig templates**: ready-made rigs for a chibi, a face with EYES and HEAD TURN controls, a four-legged
     animal, a bird, a tail, and hands with fingers.
3. Adjust it with **Pick** (**V**): drag a joint to move it, a bone to turn and size it.
4. **Bind layers**: every layer follows the bone nearest to it. Change it under Layer > **Follows bone**.
5. For parts that bend (a body, a tail), pick the layer and **Bend with the bones (weights)**, then paint how
   much each bone bends it with **Weights** (**W**; **Alt** takes away).

Bones are coloured by side: left blue, right orange, middle gold, face pink. **Bones: thin**, **wide** or
**picked only** changes how they show.

**Controls** are bones that are not part of the drawing, like **LOOK** (a target the eyes follow, with the head
turning a little with it). **Drive another bone** makes one bone turn others, by an amount per degree: for EYES,
a HEAD TURN or a fist.

### Items and skins

An **item slot** holds a swappable thing on a bone, like a sword in a hand or a hat on a head.

1. Click the pin by **Items** to make a slot on a bone (or **Make it a swappable part** on a layer you drew).
2. **Import an item**: a picture, a Pixel Studio sprite or an Art Studio picture.
3. In Rig, drag the item to place it in the hand: **Shift**-drag turns it, **Alt**-drag sizes it. Put finger
   layers above the slot so they wrap round the grip.

A **skin** is a set of items (Sword, Axe...). Every animation is saved once for each skin, and a game picks one
with `me.skin = "Axe"`.

### Animate

1. Go to **Animate** and make a clip with **+** under **Clips** (Idle, Walk, Jump, Attack...). Set its
   **Length**, **Frames / s** and **Loops**.
2. Move the playhead, then pose the character:
   - Drag a bone to turn it, **Shift**-drag to move it.
   - **Ctrl**-drag to squash and stretch it (it keeps its volume); **Ctrl+Shift**-drag only stretches.
   - Drag the end of a limb (a hand, a foot) and the bone above it turns too.
3. **K** adds a key for the picked bone; **Shift+K** keys every bone. **Clear keys here** removes the keys at the
   playhead.
4. **Copy pose** (**Ctrl+C**) and **Paste pose** (**Ctrl+V**) reuse a pose at another time.
5. **Space** plays and pauses. **Onion skin** shows the pose a little before and after, faintly.

**Switches** change a part during a clip: a mouth shape, a hand pose, a blink. A switch holds until the next one.

**Save** (**Ctrl+S**) saves the `.art` file with the frames of every clip baked in. A game uses the file like a
sprite: each clip is an animation (`anim = "Walk"`).

## Pixel Studio

Pixel Studio is for sprites and tilesets made frame by frame. Open it with **Images** in the dock, the command
**Open Pixel Studio**, **New Sprite** (**Ctrl+Alt+P**), or by opening an `.apx` file.

### Start

**New sprite** asks for the size (16 x 16 is the standard for a character). **Start from a picture** opens a
picture as a sprite (a big picture goes through Pixel Import first, which shrinks it). **Open a sprite** opens an
`.apx`.

### The tools

| Tool | Key | What it does |
| --- | --- | --- |
| **Pencil** | **B** | Draws pixels. The right button draws with the second colour |
| **Eraser** | **E** | Takes pixels away |
| **Paint bucket** | **G** | Fills an area. **Shift**: every pixel of that colour |
| **Line** | **L** | A straight line |
| **Rectangle** | **U** | A box. **Shift**: filled |
| **Ellipse** | **Shift+U** | A circle or oval. **Shift**: filled |
| **Eyedropper** | **I**, or hold **Alt** | Takes a colour |
| **Select a box** | **M** | Drag a box; drag inside it to move what is in it |
| **Lasso** | **Q** | Draw round what you want |
| **Magic wand** | **W** | Click a colour to select the area of it |
| **Dither brush** | **D** | Paints a checkerboard of the two colours |
| **Dithered gradient** | **Shift+G** | Drag from the first colour to the second over an area of one colour |
| **Shade** | **Shift+E** | Lightens drawn pixels along the palette; **Shift** or the right button darkens |
| **Spray** | **Shift+B** | Hold to spray pixels |
| **Move the cel** | **V** | Moves the frame's pixels; they wrap round |

With a selection: **Shift** adds to it, **Alt** takes away. **Ctrl+C**, **Ctrl+X** and **Ctrl+V** copy, cut and
paste, **Delete** clears it, **Ctrl+A** selects all, and **Ctrl+D** or **Esc** lets go.

**Mirror X** and **Mirror Y** draw on both sides at once (left and right, or top and bottom): good for faces and
symmetric things.

### Colours

Two colours: the **first** (left button) and the **second** (right button). **X** swaps them. **COLOURS** has
the palette: Endesga 32, PICO-8, Sweetie 16, Aether, NES, Game Boy, 1-Bit, Grayscale or **Custom**. The Shade
tool steps along it, so a good palette makes shading quick.

### Edit

| Command | Key | What it does |
| --- | --- | --- |
| **Flip** left to right | **Shift+H** | What is selected, or the whole layer |
| **Flip** top to bottom | **Shift+V** | |
| **Turn** a quarter | **Shift+R** | |
| **Centre** | **Alt+C** | Puts the drawing (or the selection) in the middle |
| **Outline** | | A 1-pixel border in the first colour round the layer's drawing |

### Layers

**Layers** lists the sprite's layers; every animation shares them. **New layer** (**Shift+N**), **Duplicate**
(**Ctrl+J**), **Merge down** (**Ctrl+E**), **Move up**, **Move down**, **Delete**, and **Opacity** for each.

### Animations and frames

A sprite can hold several animations, like Idle, Walk, Jump and Fall. The engine and the starter scripts use
these names, so use them for a player.

- The animation tabs: **+** adds an animation with the same layers, **Rename this animation**, **Delete this
  animation** (a sprite keeps at least one).
- The frames under the picture: **New frame** (**Alt+N**), **Duplicate the frame** (**Alt+D**), **Move the
  frame left** and **right**, **Delete the frame**.
- **Play the animation** (**Enter**), and the frames a second for each animation.
- **Onion**: see the frame before, faintly, while you draw the next one.
- **Grid**: the pixel grid.

Good frame counts: Idle 2 frames (a one-pixel breath), Walk 4 (legs apart, passing, apart the other way,
passing), Jump and Fall 1 each, Attack 3 (wind up, hit, recover), at 8 to 12 frames a second.

### Save and export

- **Save** (**Ctrl+S**) saves the `.apx`, with its layers and animations. Keep it in the game's `assets/`.
- **Export PNG**: this animation as a PNG, a strip of its frames side by side.
- **Sprite sheet**: every animation in one PNG (a row each), with a `.json` atlas beside it, cut to what is
  drawn.

### A tileset

A tileset is one picture with tiles side by side, all the same size. Make a sprite as wide as all the tiles
(six 16 pixel tiles: 96 x 16), turn on **Grid**, and draw each tile in its own square. In a scene, a Block or
Tilemap uses it with **Tile size** 16; tile 0 is the first.

## Pixel Import

Pixel Import turns any picture into pixel art: a drawing, a photo, an AI picture, a GIF or a sprite sheet. Open
it with the command **Pixel Import**, **Import a picture as sprites** in the scene editor's Toolbox, a picture's
**Pixel Import** button, or **Turn Clipboard Image into Pixel Art** for a copied picture.

1. Pick a **Style**:

   | Style | What it makes |
   | --- | --- |
   | **Exact pixels** | Already pixel art: read back pixel for pixel |
   | **Game sprite** | 32 px, 16 colours, clean blocks, a dark outline |
   | **Detailed** | 64 px, 32 colours, soft dithering |
   | **Painterly** | 96 px, smooth, with error diffusion |
   | **Icon** | 16 px, 8 colours, black outline |
   | **NES**, **Game Boy**, **PICO-8** | That console's colours and dithering |
   | **1-bit** | Black and white |

2. Fine-tune it:
   - **Size** and **Keep proportions**. Drag on the picture to use just part of it.
   - **Shape**: **Crisp (keeps lines)** or **Smooth (average)**.
   - **Palette** and **How many** colours; **Best colours for this picture**, **Keep the original colours** or
     a named palette.
   - **Dithering**: None, Ordered 4x4, Ordered 8x8, Floyd-Steinberg or Atkinson, with a **Strength**.
   - **Outline**, **Inner shade** and **Edge pixels a shade darker**.
   - **Clean up**: **Tidy lone pixels**, **Merge similar**, **Stray pixels**.
   - **Brightness**, **Contrast**, **Saturation** and **Hue shift**.
   - **Background**: **Remove it (from the edges)**, and clean cut-out edges.
3. Hold **Compare** to see the original.
4. **A sprite sheet?** Pick **Cut on a grid** with a **Frame size** (or **Find the frames**), **Each row is an
   animation**, and **Trim** to what is drawn. **Import a Sprite Sheet** opens it this way.
5. **Make sprite** saves the `.apx`, or **Open it in Pixel Studio** to keep working.

## Remove a background

The command **Remove Image Background**, or **Remove BG** on an open picture:

- **Instant**: takes out a plain background. It finds the colour by itself; click the picture to pick another.
  **Tolerance** sets how close a colour must be, **Edge softness** how soft the cut is, and **Only remove
  background touching the edges** keeps the same colour inside the subject.
- **AI cut-out**: cuts out people, animals and objects from photos with the free rembg package on your own PC
  (U2-Net). **Install rembg** sets it up (it runs pip in the terminal), and the first cut-out downloads the
  model (about 170 MB).
- **Clean edges (no light rim)**: on by default (see below).
- **Save PNG**, **Open in Pixel Studio** or **Pixel Import...** next.

## Why sprites get a light rim, and how Aether fixes it

A picture made by an AI, or cut out of a white background, keeps a soft edge that still has the old background in
it. Shrunk to pixel art, that edge becomes a light rim round the sprite, which looks wrong in a game.

Aether cleans it at full size, before shrinking: the background comes off, edge pixels take the colour just inside
them, every pixel becomes fully solid or fully clear, and the picture is shrunk counting only solid pixels. A dark
outline comes out as one clean pixel line. This happens in Remove a background (**Clean edges**), in Pixel Import
(clean cut-out edges), and when you open a cut-out picture in Pixel Studio.

> Check a new sprite on a dark background. If light pixels show round the edge, turn on **Outline** in Pixel
> Import, or use fewer colours.

## AI Image Studio

The command **Open AI Image Studio** makes pictures with a light Stable Diffusion model on your own graphics card:
private and free once it is set up.

1. **Pick an image model to download**: official releases from Stability AI and the Stable Diffusion
   maintainers, from Hugging Face. They then run fully offline.
2. Press **Start** (the first time, it needs Python with PyTorch and diffusers). The **Server log** shows what it
   is doing.
3. Describe the picture, like "a cozy pixel-art cabin in a snowy forest at night, warm windows". **Avoid
   (negative prompt)** lists what you don't want.
4. **Generate** (**Ctrl+Enter**). **Surprise me** makes a random idea.

More:

- **Enhance** (or **Auto-enhance short prompts**) rewrites a short idea into a detailed prompt with your local AI.
- **Reuse seed** makes the next picture like this one; **A random seed** makes a new one.
- **Prompts you used before** are kept in a list.
- **Safe mode** allows only family-friendly prompts.
- **Save PNG**, **Open in Pixel Studio**, **Remove BG** or **Pixel Import...** next.

## Floating references

Pin a picture over everything while you draw, to copy a pose or a colour: **Pin Image as Floating Reference...**
or **Paste Image as Floating Reference** (command palette). **Remove All Floating References** takes them away.

## Using your art in a game

1. Save the sprite in the game's `assets/` folder.
2. In the scene editor, click it in the Toolbox under **Sprites** to put it in the level, or pick it in a
   sprite node's **Sprite**.
3. Set the node's **Animation** to the one it starts with, and its **Size** (2 or 3 for 16 pixel art).
4. Play animations from a script: `anim = "Walk"`. See [Scripting your game](game-scripts.md).

When you save the sprite again, the game uses the new one. The Engine page lists every sprite of the game with its
animations.
