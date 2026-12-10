# Debugging

The debugger stops your program where you want and lets you look inside it: every variable, the calls that led there, and a console to try things while it waits. Then you go on a line at a time and watch what changes.

It works for **Python** and **JavaScript** (Node.js).

## Quick start

1. Open a `.py` or `.js` file and save it.
2. Click in the narrow strip **left of the line numbers** (or put the cursor on a line and press **F9**). A red dot is a **breakpoint**: the program stops just before it runs that line.
3. Press **F6** (or **Debug: Start Debugging** in the command palette, or the play button in the **Debug** tab).
4. The program runs and stops at the dot. The line is lit, with an arrow, and the **Debug** tab under the editor shows what is going on.

**F5** still runs a file normally, without the debugger (see [Running code](run.md)).

```python
def total(prices):
    sum = 0
    for p in prices:
        sum += p        # put a breakpoint here
    return sum

print(total([3, 4, 5]))
```

Put a breakpoint on `sum += p`, press **F6**, and each time it stops you can see `p` and `sum` in **Variables**.

## What you need

| Language | Files | What you need |
|---|---|---|
| Python | `.py`, `.pyw` | Python on PATH (see [Python on Windows](run.md#python-on-windows)). The first time, Aether installs **debugpy**, Microsoft's Python debugger (about 5 MB), into Aether's own folder. Your Python and its packages are not changed. |
| JavaScript | `.js`, `.mjs`, `.cjs` | Node.js on PATH. Aether starts it with `node --inspect-brk` and talks to it the way Chrome's DevTools do. |

The program runs in its own folder, as with F5, so files it opens next to itself are found.

## Breakpoints

- **Put one**: click the strip left of the line numbers, or press **F9** on the line. A faint dot shows under the pointer where one would go.
- **Take it away**: click the dot again, or **F9** on the line.
- **Turn it off for now**: untick it in the **Breakpoints** list. It stays, as a hollow dot, but the program does not stop there.
- **Remove all**: **Debug: Remove All Breakpoints**, or the button in the Breakpoints list.
- Breakpoints are kept with your settings, so they are still there the next time you open the file.
- They move with your code: add lines above one and it stays on the same line of code.
- You can add or take away breakpoints while the program runs; they count at once.

### Breakpoints that stop only sometimes

A loop that runs 1,000 times does not need to stop 1,000 times.

1. In the **Breakpoints** list, click the pencil on the breakpoint (**Only stop when...**).
2. Type something that is true when it should stop, in the program's own language, and press **Enter**:

```python
i == 50
```

```javascript
player.health < 10 && level === 3
```

A breakpoint with a condition shows a small bar on its dot. Leave the box empty to make it stop every time again.

## Stepping

While the program is stopped:

| Key | Button | What it does |
|---|---|---|
| **F5** | Continue | Run on to the next breakpoint (or the end). |
| **F10** | Step over | Run this line and stop at the next one. A function this line calls runs all the way through. |
| **F11** | Step into | Go into the function this line calls, and stop at its first line. |
| **Shift+F11** | Step out | Run to the end of this function and stop where it was called. |
| | Pause | Stop wherever the program is now (while it runs). |
| **Ctrl+Shift+F5** | Start again | Stop and start the program again from the top. |
| **Shift+F5** | Stop | End the program. |
| **F6** | Start | Debug the open file (or the program you debugged last, when the open file is not Python or JavaScript). |

While the program is stopped, **F5**, **F11** and **Shift+F11** belong to the debugger; the rest of the time they run the file and go full screen as usual.

> Keys can be changed in **Keyboard Shortcuts** (**Ctrl+Alt+K**), in the Debug group.

The top of the Debug tab says how it is going: **Running**, or **Paused at file:line**, and why (a breakpoint, a step or an error).

## The Debug tab

Open it with the **Debug** tab under the editor, or **Show Debug Panel**. The left side has four lists; the right side is the Debug console.

### Variables

Every name the stopped code can see, grouped by where it lives (in Python: Locals and Globals; in JavaScript: Local, Closure, Script and Global). Each shows its value. Click a list, a dictionary or an object to open it and see what is inside; it opens only when you ask, so big objects don't slow anything down. What you opened stays open from stop to stop, so you can watch it change.

### Watch

Expressions you want to keep an eye on. Type one in the **Add an expression to watch** box and press **Enter**. They are worked out again every time the program stops:

```text
len(enemies)
player.x + player.width
items[-1]
```

Watches are kept, so they are still there next time. Hover one for the button that takes it away.

### Call stack

The functions that led to this line, newest first. Click one to see its line in the editor and its own variables in Variables. This is how you find who called a function with a bad value.

### Breakpoints

All your breakpoints in every file, as `file:line`, with their conditions. Tick or untick them, click one to go to its line, the pencil to give it a condition, the **x** to take it away.

### The Debug console

- **The program's output** (`print`, `console.log`) and its errors show here while you debug.
- **While stopped**, type an expression and press **Enter**. It is worked out right there, with the stopped code's variables:

```python
>>> [p for p in prices if p > 3]
[4, 5]
>>> speed = 5
```

  You can change a value too, and the program goes on with it.
- **While the program runs**, what you type goes to the program as input (for `input()` or `readline`).
- **Up** and **Down** bring back what you typed before.

### Hover

While stopped, rest the pointer on a name in the code: its value shows beside it.

## Errors

When the program throws an error that nothing catches, the debugger stops on the line it came from and shows the message, with every variable as it was. Look at Variables and the Call stack to see why, then press **Shift+F5** to stop.

Tick **Stop on every error** in the Debug tab to stop on errors that are caught too (by `try`/`except` or `try`/`catch`). It counts from the next start.

## Tips

> Put the first breakpoint just before the place where things go wrong, not at the start. Then step with **F10** and watch Variables.

> If a function gets a wrong value, stop inside it and click the next frame down in the **Call stack**: you see the line that called it and the values it sent.

> A breakpoint that never stops means that line never runs. That is often the bug.

> Running with no breakpoints runs to the end, unless it fails. The Debug tab says so when it starts.

## What it does not do yet

| Want | For now |
|---|---|
| C, C++, Go, Rust, Java, C# and the other languages | Run them with F5. Debugging for more languages is coming. |
| TypeScript directly | Compile it to JavaScript (`npx tsc file.ts`) and debug the `.js`. |
| A web page in the browser | Use your browser's own developer tools (F12 in the browser). |
| A program on another computer | Not yet. |
