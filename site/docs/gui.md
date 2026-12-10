# GUI Studio

GUI Studio designs the screens of your game: the title menu, the HUD, the shop, the pause menu, buttons and bars.
It works a bit like Figma: you draw shapes and text on a screen, give them fills, strokes and effects, and make
them react with animations. When it looks right, **Add to game** puts it in your game.

Open it with **GUI** in the dock, or the command **Open GUI Studio**. **Open a screen** opens a `.gui` file.

> The scene editor's **Screen UI** menu makes simple screens right in the scene (frames, text, buttons, bars).
> GUI Studio is for screens that need more look: gradients, shadows, patterns and animations. See
> [Screens and UI](games.md#screens-and-ui).

## The window

- **The screen** in the middle: the artboard, at your game's window size. **Fit the screen in the window** zooms
  to see all of it.
- **The tools** at the top.
- **Layers** on the left: everything on the screen, top first. Click to pick, the eye to hide.
- **Properties** on the right: the picked thing's size, fills, strokes and effects, or its animations.
- **Design** and **Animate**: the two modes.

Click to pick something on the screen. **Double-click a frame** to go inside it (to pick what it holds); **Esc**
comes out again. With nothing on the screen yet, pick a tool and draw, or add something ready-made.

## The tools

| Tool | Key | What it makes |
| --- | --- | --- |
| **Move** | **V** | Picks, moves and sizes things |
| **Frame** | **F** | A box that can hold other things and cut them off at its edge |
| **Rectangle** | **R** | A rectangle, with round corners if you like |
| **Ellipse** | **O** | A circle or oval |
| **Text** | **T** | Words, in any font |
| **Button** | **B** | A button that does something when clicked |
| **Pen** | **P** | Your own shape: click for corners, drag for curves; click the first point (or **Enter**) to finish |
| **Image** | | A picture from your game |
| **Bar** | | A bar for health, time or power |
| **More shapes** | | Pill, Triangle, Diamond, Polygon, Star, Heart, Cross, Plus, Tick, Arrow, Chevron |

Drag on the screen to draw the new thing at that size.

## Arranging

| Command | Key |
| --- | --- |
| **Duplicate** | **Ctrl+D** |
| **Group** | **Ctrl+G** |
| **Ungroup** | **Ctrl+Shift+G** |
| **Forward** (one step), to the front | **Ctrl+]**, **Ctrl+Shift+]** |
| **Back** (one step), to the back | **Ctrl+[**, **Ctrl+Shift+[** |
| **Delete** | **Del** |
| **Undo**, **Redo** | **Ctrl+Z**, **Ctrl+Y** |

Things later in the Layers list are drawn on top.

### Frames and auto layout

A frame holds other things. Its settings:

- **Cut off what goes outside it**: things inside it only show within its edge (a scrolling list, a round
  picture).
- **Fit round what is in it**: the frame grows and shrinks with its contents.
- **Auto layout**: **Off** (place things freely), **Across**, **Down** or **Grid**, with the gap between things,
  the **Padding** round them, and how they line up (**Left**, **Centre**, **Right**). With auto layout, adding a
  button to a menu lines it up by itself.

## Look: fills, strokes and effects

### Fills

A shape can have several fills, stacked. Each fill is one of:

| Fill | What it is |
| --- | --- |
| **Solid** | One colour |
| **Gradient** | Colours that blend along a line, at an angle, with as many colour stops as you like |
| **Round** | Colours that blend out from the middle |
| **Pattern** | Stripes, dots, checker or grid, in a colour, at a size and angle, see-through as you like |
| **Picture** | A picture from your game: **Fill**, **Fit**, **Stretch**, **Tile** or **Free** |

Each fill has its own opacity and can be hidden. A gradient over a solid colour, with stripes on top at 30%, makes
a game button in three fills.

### Strokes

Outlines, as many as you like: their colour, width, and whether they sit **Inside**, in the **Centre** or
**Outside** the edge.

### Effects

| Effect | Settings |
| --- | --- |
| **Shadow** | How far down, how soft, its colour: a drop shadow |
| **Inner** | A shadow inside the shape: it looks pressed in |
| **Glow** | Light round the shape: How big it gets, its colour |
| **Depth** | A 3D lip under the shape, like a raised button: How deep, and an Inner light on top |

**Opacity** makes the whole thing see-through. **Corners** rounds a rectangle's corners.

## Text

Pick **Text** (**T**) and click. Then set the font (every font on your PC and the ones that come with Aether), its
size, colour, weight and alignment. Text in a game can show live values in `{ }`: `Score: {score}`,
`{hp} / {maxhp}`, `{data.coins}`.

## Buttons

A button is a frame with text that reacts. **When clicked** says what it does when the game plays:

| Write | It does |
| --- | --- |
| `close` | Closes this screen (and the game plays) |
| `restart` | Restarts the level |
| `scene:Level 1` | Goes to a scene |
| `url:...` | Opens a web page |

Scripts can also react to a button with the scene editor's button actions (an event to scripts). See
[Buttons](games.md#buttons).

## Bars

A bar shows a value: **Value** is what it shows (`hp`, `maxhp`, `time`, `score`, `data.power`...) and **Most** is
the full amount. Give the inside and the back a fill each. In the scene editor, a bar can also use pictures and
pieces: see [Bars](games.md#bars).

## Animate

Switch to **Animate** and pick something on the screen. It can react at four moments:

| Moment | When | Animations |
| --- | --- | --- |
| **Hover** | When the pointer is over it | Grow, Lift, Pop, Tilt, Brighten, Wiggle |
| **Click** | When it is clicked | Squash, Bounce, Shake, Spin, Jelly, Press down |
| **Appear** | When the screen shows | Fade in, Zoom in, Pop in, Slide up, Slide down, Slide in left, Slide in right, Drop in, Spin in |
| **Loop** | All the time | Float, Pulse, Spin, Wobble, Heartbeat, Blink, Glow pulse, Swing |

Pick an animation for each moment you want, and set its **Seconds**. **Size as it reacts** sets how much it grows
or shrinks. **Preview** plays it.

**Try it** (**Shift+Space**): buttons react to the mouse and animations play, as in the game.

> Give every button the same Hover and Click animations, and the menu feels like one piece. A short **Appear**
> on each button, a little later for each one down, makes a menu slide in nicely.

## Ready-made pieces

**Ready-made** has pieces to start from: **Game button** (stripes, dots, an outline and a lip), blue, green and
yellow buttons, a **Close button**, a **Cut panel**, a **Glass card**, a **Neon button**, **Title text**, a
**Health bar**, a **Coin** and a **Star badge**. Add one, then change its colours and words.

## Put it in your game

1. Type the **Name of this screen** (like "Main menu").
2. Click **Add to game**. It saves into the open game's `ui/` folder as `ui/Main menu.gui`.
3. Show it from a script, or put it on a scene. Press **Add to game** again after changes to update it.

Pictures a screen uses must be inside the game's folder: GUI Studio tells you when one is not, so you can copy it
into `assets/`.

**Save** (**Ctrl+S**) saves the `.gui` file wherever you like.

## A title screen, step by step

1. **Frame** (**F**) over the whole screen. Fill: **Gradient** from dark blue to violet.
2. **Text** (**T**): the game's name, big and bold, with a **Shadow**. In Animate, **Appear**: Drop in.
3. A **Frame** under it with **Auto layout: Down**, a gap of 16, **Centre**.
4. Inside it, three buttons from **Ready-made > Game button**: "Play", "Options", "Quit".
5. "Play": **When clicked** `close`. "Options": `scene:Options`.
6. In Animate, give all three **Hover: Grow** and **Click: Squash**, and **Appear: Slide up**.
7. **Try it** (**Shift+Space**), then name it "Title" and **Add to game**.
