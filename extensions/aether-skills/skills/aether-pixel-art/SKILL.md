---
name: aether-pixel-art
description: Draw sprites, animations and tilesets for Aether games as Aether Pixel Studio files (.apx) - players, enemies, coins, items, tiles and UI icons - turn pictures (AI-made ones too) into clean sprites with no white rim, and look at them before using them. Use when an Aether game needs art, when the person mentions Pixel Studio, Art Studio, a sprite, a tileset, an .apx file, an AI picture or image for the game, a white or light border around a sprite, or wants the game to look better.
---

# Pixel art for Aether games

Aether games use `.apx` sprites (Aether Pixel Studio: layers and named animations) or plain `.png` pictures. Pixel
art is the native look: small pictures (16 x 16 is the standard) drawn at `scale` 2 or 3 in the scene.

## Make a sprite: `scripts/apx.js`

Write the art as text, one letter per pixel, then make the `.apx`:

```json
{ "w": 16, "h": 16,
  "palette": { "k": "#1b1d2b", "s": "#ffd8b0", "h": "#7c4a2d", "b": "#3f7cff", "B": "#2a4fb0", "w": "#ffffff" },
  "anims": {
    "Idle": { "fps": 4, "frames": [ [ "....hhhhhh......", "...hhhhhhhh.....", ... 16 rows ... ], [ ...16 rows... ] ] },
    "Walk": { "fps": 10, "frames": [ [...], [...], [...], [...] ] },
    "Jump": { "fps": 8, "frames": [ [...] ] },
    "Left": { "fps": 8, "frames": [ { "from": "Walk", "frame": 0, "flip": true } ] }
  } }
```

```
node scripts/apx.js make art.json "<game>/assets/player.apx"
node scripts/apx.js preview "<game>/assets/player.apx" look.png --scale 10     then LOOK at look.png
node scripts/apx.js info "<game>/assets/player.apx"
```

`.` is see-through. Every row must be exactly `w` letters, every frame exactly `h` rows (the script says which row
is wrong). `{ "from", "frame", "flip" }` reuses a frame (mirrored with `flip`).

**Always preview and look at the picture before using it**, and fix what looks wrong: a readable outline, a clear
shape at 1x, eyes that read, feet that touch the ground in Idle and Walk.

A **tileset** is one picture with the tiles side by side:

```json
{ "tile": 16, "palette": { ... }, "tiles": [ [16 rows: grass top], [16 rows: dirt], [16 rows: stone], [16 rows: spikes] ] }
```

In a scene, a `block` uses it with `"tileset": "assets/tiles.apx", "tileIndex": 2, "tile": 16` (0 is the first tile).

## From a picture (an AI one too): `image` and `clean`

A picture made by an AI image tool, or one with its background removed, keeps a soft edge that still has the old
background in it (mostly white). Shrunk to pixel art that edge becomes a **light rim around the sprite**, which looks
wrong in a game (blocky games like Minecraft show it most). Never just shrink such a picture: use these, which take
the background off at full size, give the edge pixels the colour just inside them, make every pixel solid or clear,
and shrink counting only solid pixels.

```
node scripts/apx.js image picture.png "<game>/assets/apple.apx" --size 16 --colours 12
node scripts/apx.js preview "<game>/assets/apple.apx" look.png --scale 12     then LOOK at look.png
node scripts/apx.js clean picture.png "<game>/assets/apple.png" --size 32     the same, as a PNG
node scripts/apx.js clean picture.png clean.png                               edges only, at full size
```

- `--size N`: the longest side in pixels (16 for items and blocks, 32 for characters; `image` uses 32 by default).
  The empty space around the subject is cut off first, so it fills the sprite.
- `--colours N`: fewer colours (8 to 16 looks most like pixel art).
- `--outline` (or `--outline "#1b1d2b"`): a one-pixel dark line around it, which reads well on any background.
- `--background auto|remove|keep`: `auto` takes off a plain background when the picture has one (it is worked out
  from the border); `--matte "#ffffff"` says what colour the old background was, if the guess is wrong.
- It says what it did ("background (#ffffff) taken off, 640 edge pixels cleaned"). Pictures must be PNG; save
  JPEG or WebP pictures as PNG first.

**Look at the preview on a dark background**: there must be no light pixels around the edge. If there still are,
try `--outline`, or fewer colours. A whole animation from pictures: make each frame with `image` at the same
`--size`, or ask the person to use Pixel Studio.

In Aether itself the same cleaning happens by itself: Pixel Studio's AI drawing, opening a cut-out picture in Pixel
Studio, Pixel Import ("Clean cut-out edges") and Remove a background ("Clean edges").

## Names the engine uses by itself

The `platformer` and `move` behaviours play these animations by themselves when the sprite has them: **Idle**,
**Walk** (moving; **Run** if there is no Walk), **Jump** (going up) and **Fall** (coming down). Others, like
**Attack** and **Hurt**, a script plays: `play("Attack")` in Aether Script, `this.play('Attack')` in JavaScript.
A node shows its `"anim"` at the start.

## Good pixel art, quickly

- **One palette for the whole game**, 8 to 16 colours. Each object uses a dark, a mid and a light of its colour,
  and the same outline colour (very dark, not pure black: `#1b1d2b`).
- **Light from the top left**: the top and left edges a shade lighter, the bottom and right a shade darker.
- **Silhouette first**: fill the shape in one colour and check it reads, then add shading and details.
- **Size**: player and enemies 16 x 16 (or 16 x 24 for taller people), coins and items 8 x 8 to 12 x 12, tiles
  16 x 16. Keep every sprite in a game on the same pixel scale.
- **Animation**: Idle 2 frames (a 1 px breath), Walk 4 frames (legs apart, passing, apart the other way,
  passing), Jump and Fall 1 frame each, Attack 3 frames (wind up, hit, recover). 8 to 12 fps.
- **Contrast**: the player must stand out from the background (a bright colour the level does not use);
  hazards should look dangerous (red, spikes), coins should shine (yellow with a white highlight pixel).
- **Tiles must tile**: the left and right edges of a ground tile must match so a row of them has no seams.

## Other ways to make art in Aether

- **Pixel Studio** (Create > New sprite, or open an `.apx`): the person can redraw and animate what you made.
  It also has AI drawing from a prompt, and imports a picture into pixel art (Pixel Import), both with clean edges.
- **Art Studio** for painted pictures (backgrounds, title screens), saved as PNG.
- A `.png` works anywhere a sprite does (one frame, no animations).

Tell the person which sprites you made, so they can open them in Pixel Studio and change them.
