---
name: aether-games
description: Make, change, test and polish games made with Aether Engine (the game engine inside the Aether code editor) - 2D platformers, top-down games, shooters, 3D first-person games, multiplayer games. Use whenever the work is in an Aether game folder (one with a .aether project file, scenes/*.scene, scripts/), the person mentions Aether, Aether Engine, a .scene / .prefab / .aether / .aes file, or asks to make a game "in Aether".
---

# Making games with Aether Engine

Aether is a desktop code editor (Electron) with a game engine built in. A game is a folder; Aether shows it in its
Scene editor and plays it (F5). Everything is plain files, so you can make whole games by writing files, and Aether
picks up every change the moment you save.

## How to reach Aether

Use the best one you have, in this order:

1. **The `aether` MCP server** (tools named `aether_guide`, `game_info`, `read_scene`, `edit_scene`, `write_script`,
   `check_game`, `test_game`, `list_packages`, `add_package`, `make_package`, `new_game`). Call `aether_guide` once
   first: it is generated from the engine itself, so it is always right for the installed version. If the tools
   are not there, set them up: in the game folder, Aether's Scene > **Build with Claude** > **Set up this game**
   writes `.mcp.json` and `.aether/mcp/`; or add it for every folder with
   `claude mcp add --scope user aether -- node "<Aether>/resources/app.asar.unpacked/engine/mcp/aether-mcp.js"`
   (Windows: `<Aether>` is `%LOCALAPPDATA%\Programs\Aether`).
2. **The files themselves**, using the formats in `reference/`. Then check your work by running the MCP server's
   tools from a script (see "Testing without the MCP tools" below) or ask the person to press Play.
3. **Aether itself**: `"%LOCALAPPDATA%\Programs\Aether\Aether.exe" "<file or folder>"` opens it in the running
   Aether (a folder opens as the project; a `.aether` file opens the game).

## The workflow that works

1. `game_info` (or read `<Name>.aether`, list `scenes/`, `scripts/`, `assets/`). Then `read_scene` for the main scene.
2. Plan the change in game terms: what the player does, what they see and hear, how they win and lose.
3. Prefer **behaviours** (no code: `platformer`, `move`, `solid`, `collectible`, `enemy`, `chase`, `hazard`, `goal`,
   `shooter`, `projectile`, `health`, `spawner`, `trigger`, `camera`, ...) and only write scripts for what they
   can't do. Behaviours are tested, fast and editable in Aether's Properties panel.
4. Make changes in small steps with `edit_scene` (it checks each operation and gives back new ids).
5. After every step: `check_game`, then `test_game` with key presses that prove it (for example: hold right for
   2 s and jump at 1.2 s, then check the score went up and the player is alive). Read the log and errors.
6. Add the feel (see "Make it feel good") and sound (the `aether-sound` skill), then test again.
7. Tell the person what to try in Aether: press Play (F5) in the Scene tab.

## Make it feel good (what makes an Aether game better than a quick prototype)

- **Juice on every action**: `burst("Dust")` on landing, `game.camera.shake(3, 0.12)` on hits, particles from
  presets (Embers, Fireflies, Fire, Smoke, Explosion, Sparkles, Rain, Snow, Magic, Dust, Confetti, Blood, Bubbles,
  Trail) or `effects/*.particles`, a sound for every jump, coin, hit and win.
- **Lighting**: `scene.lighting` with `enabled`, a low `ambient` for caves and night, `light` nodes and `glow` on
  coins, lava and lamps, `dayNight` for open worlds, a little `bloom` and `vignette`.
- **Screen UI**: a group with `"screen": true` holding `label`/`bar`/`button` nodes: score `{score}`, hearts
  `{hp}` / `{maxhp}`, a start screen (`showOn: "start"`, `pauseGame`), win and lose screens with a Restart button.
- **Music**: a `.song` per mood (menu, level, boss) with `game.music("level")`.
- **Fair difficulty**: test that every coin and platform can be reached (`test_game`), enemies give the player
  time to react, the first level teaches one thing at a time.
- **Art that fits**: one palette, one pixel size (16 px tiles at scale 2 is the default look), animations named
  Idle, Walk, Jump and Fall so the behaviours play them by themselves (the `aether-pixel-art` skill).

## Game kinds, as recipes

Read `reference/recipes.md` for full recipes: platformer, top-down adventure, arena shooter, endless runner,
puzzle, 3D first-person (mode "3d", the `firstPerson` behaviour and a `Map` tilemap), 3D third-person (a `model`
with `thirdPerson`), and online multiplayer (scripts in `scripts/server/` and `scripts/client/`, `game.net`).

## References

- `reference/scenes.md`: the project file, scenes, every node type, behaviours, prefabs, screen UI, lighting,
  particles and packages, with examples.
- `reference/scripting.md`: node scripts in JavaScript (`Aether.script`) and in Aether Script (`.aes`), the `game`
  API, input, events, timers, spawning, the camera and multiplayer.
- `reference/recipes.md`: whole games, step by step.
- Other skills: `aether-sound` (sound effects and music), `aether-pixel-art` (sprites and tilesets),
  `aether-script` (the Aether Script language), `aether-publish` (export to web, Windows and Android; publish to
  GitHub Pages and itch.io).

## Testing without the MCP tools

The MCP server is one Node file and works from a shell too. A tiny client (save as `mcp.js`):

```js
// node mcp.js <tool> '<json args>'
const p = require('child_process').spawn(process.execPath, [process.env.AETHER_MCP], { stdio: ['pipe', 'pipe', 'inherit'] });
let b = ''; p.stdout.on('data', (d) => { b += d; for (let i; (i = b.indexOf('\n')) >= 0;) { const m = JSON.parse(b.slice(0, i)); b = b.slice(i + 1); if (m.id === 2) { console.log(m.error ? JSON.stringify(m.error) : m.result.content.map((c) => c.text).join('\n')); p.kill(); } } });
p.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: {} }) + '\n');
p.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: 2, method: 'tools/call', params: { name: process.argv[2], arguments: JSON.parse(process.argv[3] || '{}') } }) + '\n');
```

`AETHER_MCP` is `.aether/mcp/aether-mcp.js` in a set-up game folder, or the path above. Pass `"game": "<folder>"`
in the arguments when the shell is not inside the game folder.

## Rules

- Never delete the person's scenes, sprites or scripts to start over; change them, or make new files.
- Keep ids unique and parents valid (`check_game` finds both). New nodes get ids from `edit_scene`.
- Paths in scenes are relative to the game folder and use `/` (`assets/player.apx`, `scripts/enemy.js`).
- The person may have the game open in Aether: say what changed, so they know what to look at.
