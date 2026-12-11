---
name: make-a-game
description: Make a fun, playable game - browser (HTML5 canvas/JS), Python (pygame), or help with Roblox (Luau) and Unity/Godot scripts - starting with a small playable version and adding features step by step. Use when the user wants to make, fix or improve a game.
---

# Make a game

## 1. Pick the platform

- **Quickest to play and share:** one `index.html` with a `<canvas>` and
  JavaScript. Runs in any browser, also on phones.
- **Python:** `pygame` (`pip install pygame`).
- **Roblox:** Luau scripts in Roblox Studio (server `Script` vs client
  `LocalScript`; use `RemoteEvent`s, never trust the client for money/score).
- **Unity (C#) / Godot (GDScript):** follow the engine's project layout.

## 2. Start with the "core loop" only

Get one tiny playable thing working first: a player that moves, one goal, one
way to lose. Then show it to the user before adding more.

## 3. Game structure (canvas / pygame)

```
setup()            -> load images/sounds, create player, set score = 0
loop every frame:
  read input       -> keys, mouse, touch
  update(dt)       -> move things using delta time, check collisions, rules
  draw()           -> clear screen, draw world, draw UI (score, lives)
states: menu -> playing -> game over -> (restart)
```

- Use **delta time** so speed is the same on fast and slow computers.
- Keep game state in one object; keep drawing separate from logic.
- Simple collisions: rectangles (AABB) or circles.
- Add touch controls for phones in browser games.

## 4. Make it feel good ("juice")

Screen shake on hits, small particles, sounds, a little animation when
scoring, increasing difficulty, a high score saved in `localStorage` (browser)
or a file (Python).

## 5. Then add features one at a time

Levels, enemies, power-ups, menus, music. Test-play after each one and fix
bugs before moving on.
