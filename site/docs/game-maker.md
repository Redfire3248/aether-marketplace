# Start with Aether Game Maker

Aether Game Maker is the Aether app for making games. It has the Aether Engine (a scene editor and a game
runtime), Art Studio, Pixel Studio, SFX Studio, Music Studio, GUI Studio and Particle Studio, all in one window.
You can make 2D and 3D games, play them at once inside the app, and share them.

This guide takes you from an empty screen to a game you can play and share. The next guides go deeper:

- [The game engine](games.md): scenes, nodes, the scene editor and everything a node can be.
- [Scripting your game](game-scripts.md): the short scripts that make a game do things.
- [Art Studio and pixel art](art.md), [Sound Studio](sound.md), [GUI Studio](gui.md) and
  [Particle Studio](particles.md): the studios that make what your game looks and sounds like.

## What a game is

A game is a folder. Everything in it is a plain file, so you can copy it, back it up, put it in Git or send it
to someone.

```
My Game/
  My Game.aether        the project file: the game's name, 2D or 3D, its first scene
  scenes/main.scene     the levels and menus (one scene each)
  scripts/              what the game does (Aether Script .aes, or JavaScript .js)
    client/Character/   the player's own scripts (movement.aes, health.aes)
    server/             scripts that run once for the whole game
  assets/               sprites (.apx, .png), tilesets, sounds (.sfx, .wav) and music (.song)
  prefabs/              things you place many times or spawn from scripts (.prefab)
  export/web/           the game made ready to play (Aether makes it; do not edit it)
```

New games go into **Documents\Aether Games** unless you pick another folder.

## The start screen

Game Maker opens on its start screen (Home). It fills the window under the title bar and has three views on the
left:

| View | What it shows |
| --- | --- |
| **Home** | "What will you make today?": the templates to start a new game, and your games under them. |
| **My games** | Every game you made or opened, as cards. Click one to open it. |
| **Templates** | Every starting point, each with a small moving picture of what you get. |

At the top right are **Open a game** (**Ctrl+Alt+O**) and a search box for your games. When a game is open,
**Back to the game** takes you back to it, and the project chip in the title bar brings the start screen back.

Each game card shows the game's name, a picture of it, whether it is 2D or 3D, and when it was last changed.
Right-click a card for **Open**, **Show in File Explorer** and **Take off the list** (the game stays on your PC).

> Game Maker opens the way you closed it. If you closed it with a game open, it opens that game again on its
> Aether Engine page. If you closed it on the start screen, it opens there.

## Create a game

1. On Home (or Templates), pick a template and click **Use this**.
2. Type a **Name** for the game.
3. Turn on the switches you want:
   - **PC and phone (touch controls)**: the game also works on phones and tablets, with an on-screen joystick
     and buttons, and can be installed from the browser.
   - **Multiplayer over Wi-Fi**: other people on the same Wi-Fi can join the game.
4. Check where it is saved ("Saved in ..."). Click **Change** to pick another folder.
5. Click **Create game**.

The new game opens straight in its main scene. Press **Ctrl+F5** to play it.

> If a game of that name is already there, Game Maker makes "My Game 2" (the next free name) instead of
> stopping.

### The templates

Each template is a small game that already plays. Change it into your own.

| Template | What you get |
| --- | --- |
| **2D platformer** | Run and jump through a level made of solid blocks: coins, a slime that walks back and forth, a goal flag, hearts and a HUD. |
| **2D top-down** | Walk a maze seen from above: solid walls, coins, a ghost that chases you when you come close, an exit, and a camera that follows you. |
| **3D first-person** | Explore a textured 3D maze through the player's eyes, find the coins and the exit. Phone controls too. |

Every template is made of short Aether Script files you can open and read:

| File | What it does |
| --- | --- |
| `scripts/client/Character/movement.aes` | The player's movement: run and jump (platformer), walk (top-down), or walk and turn (3D). |
| `scripts/client/Character/health.aes` | The player's hearts, blinking after a hit, and game over at 0. |
| `scripts/coin.aes` | A coin that floats, adds to the score and goes. |
| `scripts/slime.aes`, `scripts/ghost.aes` | The enemy: walks back and forth, or chases you. |
| `scripts/goal.aes` | Touching it wins, or goes on to the next scene. |

The platformer also gets `scripts/client/Character/player.aes`, which adds dust and a little camera shake when you
land after a big fall. [Scripting your game](game-scripts.md) explains each script line by line.

### Aether, Python or C++

The **Aether Engine** page (the **Engine** button in the dock) also has a **New game** card. It asks one more
thing: the language.

| Choice | What it makes |
| --- | --- |
| **Aether** | An Aether Engine game: the scene editor, scripts in Aether Script (or JavaScript), Play inside Game Maker, and a web build that runs anywhere. Nothing to install. |
| **Python** | A Python game that uses raylib, with Aether's small `aether.py` helper. |
| **C++** | A C++ game that uses raylib, with Aether's `aether.hpp` helper and a `build.bat` that builds and runs it. |

Then pick **2D** or **3D**, and (for Aether) the starting point. A Python or C++ game starts as a demo: a slime you
move around, coins to collect, and a camera that follows you. All three kinds load your `.apx` sprites from Pixel
Studio, so you can draw in Aether and use the art in any of them.

The **Your setup** card on the same page says what your PC has:

- **Python**: needs Python from python.org (tick "Add python.exe to PATH" when you install it), then raylib.
  **Install raylib for Python** runs `pip install raylib` for you.
- **C++**: needs a compiler. Install MSYS2 from msys2.org, then run
  `pacman -S mingw-w64-ucrt-x86_64-gcc`. Aether builds raylib for C++ games once (about a minute).
- **Aether Engine** games need Node.js (nodejs.org) to be made ready to play.

The page's **Quick reference** shows the Python and C++ helpers in a few lines:

```python
import aether as ae

game = ae.Game("My Game", 960, 540)            # mode="3d" for 3D
hero = ae.Sprite("assets/hero.apx", x=0, y=0, scale=4)

@game.update
def update(dt):
    hero.x += ae.axis("left", "right") * 200 * dt
    hero.play("Walk" if ae.key("right") else "Idle")
    game.follow(hero)

@game.draw
def draw():
    hero.draw()

game.run()
```

The rest of these guides are about Aether Engine games.

## Open your games

- **From the start screen**: click a game's card.
- **Open a game** (**Ctrl+Alt+O**): pick a game's `.aether` file. Game Maker opens games by their project file,
  not plain folders.
- **Double-click** a `.aether` file in File Explorer. Aether's own files open in Aether with a double-click:
  games, scenes, prefabs, sprites, sounds, songs, particle effects and GUIs.
- **A game in one file** (`.aethergame`): opening one unpacks it into a folder of its own and opens it.

A game opens on its **Aether Engine** page.

## The Aether Engine page

The Engine page is the game's home. It has:

- **Your games**: a card for each game you opened lately. Right-click one for **Open**, **Reveal in File
  Explorer**, **Copy Path** and **Remove from this list**.
- **The open game**: its name, Aether Engine, Python or C++, and 2D or 3D, with these buttons:
  - **Play the game (Ctrl+F5)**.
  - **Open scenes/main.scene** (or the game's first file): opens it in the scene editor.
  - **Save as one file (.aethergame)**.
  - **Show in File Explorer**.
- **Sprites**: every sprite in `assets/` with its animations (Idle, Walk...). **Open** edits it in Pixel Studio;
  **Copy code** copies the lines that show it in a Python or C++ game.
- **New game** and **Your setup** (see above).

## The dock

The dock on the left edge puts Game Maker's own tools first. There is no Files button: a game opens from the start screen, and its files are on the Engine page.

| Button | Opens |
| --- | --- |
| **Engine** | The Aether Engine page. |
| **Art** | Art Studio: painted pictures, pixel art, bones and animation. |
| **Images** | Pixel Studio and the picture tools: sprites, Pixel Import, Remove a background, AI Image Studio. |
| **SFX** | SFX Studio (sound effects) and Music Studio (songs). |
| **GUI** | GUI Studio: menus, HUDs and buttons. |

Search, Git, TODOs and AI come after them. Particle Studio opens from the scene editor's Toolbox (**Make
assets**) or the command palette (**Ctrl+Shift+P**, "Open Particle Studio"). Everything else Aether Code has is
in the command palette too.

## The scene editor in one minute

A scene opens in the scene editor. [The game engine](games.md) explains it all; this is enough to start:

- The bar at the top: **Play**, the tools (Select, Move, Scale, Rotate), **Insert**, **Screen UI**, **Code**,
  and on the right Save, Undo and Redo.
- On the left: the **Explorer** (every node in the scene, as a tree) and the **Toolbox** (your sprites, sounds,
  scenes, scripts and prefabs, and the studios).
- In the middle: the level. Scroll to zoom, drag with the middle button (or Space and drag) to look around.
- On the right: **Properties** of the node you picked, or of the scene when nothing is picked.

Try this:

1. Click a coin in the level. Properties shows its name, tag (`coin`), place and its class, `coin.aes`.
2. Change its `value` (under the class) from 1 to 5.
3. Press **Ctrl+F5** and take the coin: the score goes up by 5.

## Play

Press **Ctrl+F5**, **Play** in the scene editor, or **Play the game** on the Engine page.

1. Game Maker saves every scene and file of the game you changed, so Play always plays what you see.
2. It gets the game ready (the pictures, sounds and scripts), in `export/web/`.
3. A 2D game plays in a **Play** tab inside Game Maker. Click the game, then play with the keyboard and mouse.

The Play tab's bar has:

| Button | What it does |
| --- | --- |
| Start over | Starts the game again. **Ctrl+F5** makes it again from your changes. |
| Pause / Go on | Stops time, then carries on. |
| **Play in the browser** | Opens the same game in your web browser. |
| Show the log | What the game printed (`log()`, `print()`) and its errors. |
| Play together | Host a game on your Wi-Fi, join one, or play online (see below). |

The corner shows the frame rate while it plays. When a script has a mistake, the error shows over the game with
the script and the line, and **Try again** starts it over.

> A 3D game plays in your browser. Change it and press **Ctrl+F5** again: the page reloads with your changes.

## Play in the browser

**Play in the browser** opens the game's web build in your own browser. It is the same game that you would put on
a website. Leave the browser open while you work: each time you press **Ctrl+F5**, Game Maker makes the game
again and the page reloads.

## Play together

The Play tab's **Play together** has three ways:

- **Host a game**: others on the same Wi-Fi join this PC. The bar says the address to give them (like
  `192.168.1.5`) and how many are playing. They open that address in a browser, or type it in **Join** in their
  own Game Maker.
- **Join**: type the host's address and your name.
- **Play online**: everyone in the same **Room** plays together over the internet (the game needs online play
  set up, see [Multiplayer](games.md#multiplayer)).

**Play alone** goes back to one player.

## Saving

- Game Maker saves your work by itself, and also every time you press Play.
- **Ctrl+S** saves the scene now. A new scene asks where to go: keep it in the game's `scenes/` folder.
- **Ctrl+Z** and **Ctrl+Y** undo and redo in the scene editor and every studio.
- A studio's **Add to game** button saves what you made into the open game's folder (sounds into
  `assets/sounds`, songs into `assets/music`, effects into `assets/effects`, screens into `ui`).

> Keep everything a game uses inside its folder. A picture or sound outside it is not found when the game plays
> or when someone else opens it. The studios tell you when something is outside, so you can copy it into
> `assets/`.

## Share your game

| Way | How | What you get |
| --- | --- | --- |
| **One file** | Engine page > **Save as one file (.aethergame)**, or the command **Save This Game as One File** | The whole game in one file to send to a friend. Opening it in Aether unpacks it and opens it. |
| **Web game** | Press Play once; the build is in `export/web/` | `index.html` and its files. It runs in any browser, phones too. |
| **itch.io** | Zip what is inside `export/web/` and upload it (steps below) | A page anyone can play. |
| **Windows (.exe) and Android (.apk)** | Coming to Game Maker's scene editor | A game that runs without Aether. |

### Put a web game on itch.io

1. Press **Ctrl+F5** so `export/web/` has your newest changes.
2. Open the game's folder (**Show in File Explorer**) and go into `export/web/`.
3. Select everything inside it and zip it, so `index.html` is at the top of the zip (not inside a folder).
4. On itch.io, make a new project. Set **Kind of project** to **HTML** and upload the zip.
5. Tick **This file will be played in the browser**, and set the size to your scene's window size (often
   960 x 540 or 1280 x 720).
6. Tick **Mobile friendly** when the game has phone controls.

> The web game also works on any static web host, like GitHub Pages: upload the files of `export/web/` as
> they are.

## Build with Claude

The scene editor's **Connect Claude** button lets Claude Code build and test the game with you. It sets up
Aether's game tools and skills in the game folder, so Claude can read and change scenes, write scripts, check the
game and play it with key presses to test it. Tell Claude what to make, then press Play to try it.

## Where to go next

1. Read [Scripting your game](game-scripts.md) and change `movement.aes`: a faster run, a higher jump.
2. Draw your own player in [Pixel Studio](art.md#pixel-studio) and pick it as the player's sprite.
3. Add a jump sound from [SFX Studio](sound.md) and music from Music Studio.
4. Make a second level: copy `scenes/main.scene`, change it, and set the goal's `next_scene` to it.
