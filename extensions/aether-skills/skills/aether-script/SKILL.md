---
name: aether-script
description: Write, fix and run Aether Script (.aes), the easy Python-like language made for Aether - programs with windows, buttons and canvases, game scripts for Aether Engine nodes, and apps. Use when a file ends in .aes, the person mentions Aether Script, or asks for a program or game logic "in Aether".
---

# Aether Script

Aether Script is Aether's own language: as easy as Python, with its own style, compiled to JavaScript by
`engine/web/aether-script.js`. The whole language, with an example for every feature, is in
`reference/AETHER_SCRIPT.md`; read the parts you need before writing.

## The shape of it

```aes
# a program: prints, windows, files
name = "Sam"
print(f"Hello, {name}!")
scores = [3, 9, 4]
print(sorted(scores, reverse=true), max(scores))

func greet(who, loud=false):
  text = f"Hi {who}"
  return text.upper() if loud else text

win = Window("Counter", 300, 180)
shown = win.label("0")
count = 0
func add():
  count += 1
  shown.text = str(count)
win.button("Add one", add)
```

- Blocks end with `:` and are indented two spaces. `func` (or `def`), `if / elif / else` (also `else if`),
  `for x in list:`, `for i in range(n):`, `repeat n:`, `while`, `try / except`, `match / case`, `class`.
- `true false none` (also `True False None`), `and or not`, f-strings with formats (`{x:.2f}`, `{name:>10}`).
- Lists, dictionaries, slices (`a[1:5:2]`), `sorted`, `map`, `filter`, `enumerate`, `zip`, `json.parse`, `json.text`.
- Windows: `Window(title, w, h)` with `label`, `title_text`, `button`, `input`, `slider`, `checkbox`, `canvas`,
  `row`, `column`; `on_frame(func)` for animation, `on_key(func)`, `key(name)`.
- Files next to the program: `read_file`, `write_file`, `list_files`. Time: `time()`, `sleep(s)`, `every(s, f)`,
  `after(s, f)`. `import helpers` loads `helpers.aes` from the same folder.

## In a game

A node's script (`scripts/x.aes`) uses `var`s, `on ready`, `on update(dt)`, `on collide(other)`,
`on event(name, data, sender)` and `on draw(g, view)`. The node is `me` and its own things need no `me.`
(`x`, `y`, `vx`, `vy`, `on_floor`, `anim`, `flip_x`). The game is `game` (`game.score`, `game.camera.shake(3, 0.1)`,
`game.go("scenes/b.scene")`), in snake_case. The `aether-games` skill (reference/scripting.md) lists all of it.

## Running and checking

- **In Aether**: open the `.aes` file and press Run (F5); errors name the line and say what to do.
- **Without Aether**: `aes check game.aes` (finds mistakes), `aes run game.aes` (prints in the terminal; windows
  open with the Aether Script runner, or Edge or Chrome), `aes page game.aes` (a web page anyone can open).
  The runner (Aether-Script-Setup.exe from Aether's download page) reloads the windows when the file is saved.
- **Check it yourself before saying it works**: `aes check file.aes`, or in Node:

```js
global.self = global; require('<Aether>/resources/app.asar.unpacked/engine/web/aether-script.js');
const r = self.AetherScript.compile(require('fs').readFileSync('game.aes', 'utf8'), 'game', { program: true });
console.log(r.errors);   // [] when there are no mistakes; each error has a line and a plain message
```

## Rules

- Write it the Aether Script way (`func`, two-space indents, f-strings, `true`/`false`), not JavaScript.
- Not in the language yet: `//` (use `floor(a / b)`) and a func inside another func (put it at the top level).
- Error messages are part of the language's promise: if a mistake gives an unclear error, tell the person.
