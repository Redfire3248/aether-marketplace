# Running code

Aether Code runs your programs for you. Press **F5** and the open file runs in the terminal under the editor, with the right tool for its language. This guide says what each language needs on your PC, how to install it on Windows, and how Live Run, input, Stop and the web page preview work.

## Run a file: F5

1. Open the file you want to run.
2. Press **F5**, or click **Run** at the right end of the tab bar.
3. Aether saves the file, opens the terminal panel, goes to the file's folder and runs it. What the program prints shows in the terminal.

While the program runs, the **Run** button turns into **Stop**. Press it, or **Ctrl+C** in the terminal, to end the program.

- Pressing **F5** again while a program still runs stops it first, then runs the file again.
- A file that was never saved can't run: save it first (**Ctrl+S**).
- A web page (`.html`) opens in your browser instead (see [Web pages](#web-pages)).
- In a game folder (one with a `.aether` project file), **F5** plays the game whatever file is open. **Ctrl+F5** always plays the game. See [The game engine](games.md).
- If the tool for the language is not on your PC, Aether does not run anything. A note says what to install and where to get it, for example: "Go is not installed, so Go files can't run. Get it from go.dev, then try again."

> Aether sees a tool you just installed without a restart. The terminal, though, keeps the PATH it started with: if it says the command "is not recognized", restart Aether (or see [The terminal](terminal.md#tips) for a one-line fix).

## What each language needs

This table shows every language F5 runs, the command Aether types for you (`file` is your file), and what to install. Most installs are one line in the terminal with **winget**, the package manager that comes with Windows 10 and 11.

| Language | Files | Command Aether runs | What to install |
|---|---|---|---|
| Python | `.py`, `.pyw` | `python file` (or `py` when `python` is missing) | [Python](https://www.python.org/downloads/) or `winget install Python.Python.3.13` |
| JavaScript | `.js`, `.mjs`, `.cjs` | `node file` | [Node.js](https://nodejs.org) or `winget install OpenJS.NodeJS.LTS` |
| TypeScript | `.ts`, `.mts`, `.cts` | `npx --yes tsx file` | Node.js (tsx is fetched the first time) |
| PowerShell | `.ps1` | `& file` | Nothing: Windows has it |
| Batch | `.bat`, `.cmd` | `cmd /c file` | Nothing: Windows has it |
| Shell | `.sh`, `.bash` | `bash file` | [Git for Windows](https://git-scm.com) (`winget install Git.Git`) or WSL |
| Go | `.go` | `go run file` | [Go](https://go.dev/dl) or `winget install GoLang.Go` |
| Rust | `.rs` | `rustc file -o file.exe`, then runs it | [Rust](https://rustup.rs) (`winget install Rustlang.Rustup`) |
| C | `.c` | `gcc file -o file.exe` (or `clang`), then runs it | gcc from [WinLibs](https://winlibs.com) or [MSYS2](https://www.msys2.org) |
| C++ | `.cpp`, `.cc`, `.cxx` | `g++ file -o file.exe` (or `clang++`), then runs it | g++ from WinLibs or MSYS2 |
| C# | `.cs` | `dotnet run file` (or `dotnet run` in a folder with a `.csproj`) | [.NET](https://dotnet.microsoft.com/download) 10 or newer for one file on its own |
| F# | `.fsx`, `.fs` | `dotnet fsi file` | .NET |
| Java | `.java` | `java file` | A JDK, like [Temurin](https://adoptium.net) (`winget install EclipseAdoptium.Temurin.21.JDK`) |
| Kotlin | `.kt` | `kotlinc file -include-runtime -d file.jar`, then `java -jar file.jar` | [Kotlin](https://kotlinlang.org) and a JDK |
| Kotlin script | `.kts` | `kotlinc -script file` | Kotlin and a JDK |
| Ruby | `.rb` | `ruby file` | [RubyInstaller](https://rubyinstaller.org) |
| PHP | `.php` | `php file` | [PHP for Windows](https://windows.php.net/download) |
| Lua | `.lua` | `lua file` (or `lua54`, `luajit`) | [Lua](https://www.lua.org) binaries on PATH |
| Perl | `.pl` | `perl file` | [Strawberry Perl](https://strawberryperl.com) |
| R | `.r` | `Rscript file` | [R](https://www.r-project.org) |
| Julia | `.jl` | `julia file` | [Julia](https://julialang.org) |
| Dart | `.dart` | `dart run file` | [Dart](https://dart.dev) |
| Swift | `.swift` | `swift file` | [Swift](https://swift.org) |
| Elixir | `.ex`, `.exs` | `elixir file` | [Elixir](https://elixir-lang.org) |
| Zig | `.zig` | `zig run file` | [Zig](https://ziglang.org) |
| Nim | `.nim` | `nim r file` | [Nim](https://nim-lang.org) |
| Haskell | `.hs`, `.lhs` | `runghc file` | GHC through [GHCup](https://www.haskell.org/ghcup/) |
| Aether Script | `.aes` | Aether Script's own window runner (or the `aes` command) | Aether Script for Windows, from the Aether website |

A file with no extension runs too when its first line says what runs it, like `#!/usr/bin/env python3` or `#!/bin/bash`.

> After you install a language, restart Aether if the terminal still says the command is not found. The terminal keeps the PATH it started with.

### Python on Windows

1. Get the installer from [python.org](https://www.python.org/downloads/), or run `winget install Python.Python.3.13`.
2. In the installer, tick **Add python.exe to PATH** before you press Install.
3. Check it in Aether's terminal:

```powershell
python --version
```

> If `python` opens the Microsoft Store instead, Windows' shortcut is in the way. Open Windows **Settings > Apps > Advanced app settings > App execution aliases** and turn off the two **python** entries. Aether also falls back to `py`, the Python launcher, when it finds no `python`.

Packages go in with pip, in the terminal:

```powershell
python -m pip install pygame requests
```

### Node.js and TypeScript

1. Install Node.js LTS from [nodejs.org](https://nodejs.org), or `winget install OpenJS.NodeJS.LTS`.
2. Check: `node --version` and `npm --version`.
3. A `.ts` file runs with **tsx**, which `npx` fetches the first time (that first run takes a few seconds more). There is nothing else to set up.

Node.js is worth having even if you don't write JavaScript: Aether uses it for Prettier, the Python language server and making apps.

### C and C++

Aether builds the file next to itself (`hello.cpp` makes `hello.exe`) and runs it when the build works. You need gcc and g++ (or clang):

1. Download a release from [winlibs.com](https://winlibs.com) (UCRT, Win64), unzip it to a folder such as `C:\mingw64`, and add `C:\mingw64\bin` to your PATH.
2. Or install [MSYS2](https://www.msys2.org) and, in its terminal, run `pacman -S mingw-w64-ucrt-x86_64-gcc`; then add `C:\msys64\ucrt64\bin` to PATH.
3. Check in Aether's terminal: `g++ --version`.

> F5 builds one file. For a program made of several files, build it in the terminal yourself, for example `g++ *.cpp -o game.exe`.

### Rust

1. Install rustup from [rustup.rs](https://rustup.rs) (or `winget install Rustlang.Rustup`). On Windows it asks for the Visual Studio C++ Build Tools: let it install them.
2. Check: `rustc --version`.

F5 builds one `.rs` file with `rustc`. For a Cargo project, run `cargo run` in the terminal.

### C# and F#

1. Install the .NET SDK from [dotnet.microsoft.com](https://dotnet.microsoft.com/download), or `winget install Microsoft.DotNet.SDK.10`.
2. A `.cs` file on its own runs as a single-file program, which needs .NET 10 or newer.
3. A `.cs` file in a folder with a `.csproj` runs the whole project with `dotnet run`. To make one: `dotnet new console` in an empty folder.

### Java and Kotlin

1. Install a JDK, for example Eclipse Temurin from [adoptium.net](https://adoptium.net).
2. A `.java` file runs straight from its source (`java Hello.java`), as long as the program is in that one file.
3. A `.kt` file is built into a `.jar` next to it, then run with `java -jar`. A `.kts` script runs as it is.

### Go

Install Go from [go.dev/dl](https://go.dev/dl). F5 runs `go run file.go`. For a module with many files, type `go run .` in the terminal.

## Where it runs and with what

- **The working folder** is the file's own folder: Aether types `cd` into it before the command. A program that opens `level1.txt` finds it next to itself.
- **Arguments**: F5 runs the file with none. To give some, type the command in the terminal yourself, for example:

```powershell
python main.py --level 3 save.json
```

- **Input**: the program runs in a real terminal, so `input()`, `Console.ReadLine()`, `scanf` and the like work. Click the terminal and type, then press **Enter**.
- **Programs that draw the whole terminal** (menus, games in text) work too: the terminal keeps colours, the cursor and the screen as the program draws them.

## Stop a program

Any of these ends the running program:

- **Stop** at the right end of the tab bar (where Run was).
- **Ctrl+C** in the terminal, when no text is selected (with text selected, Ctrl+C copies it).
- The **Stop** button over the terminal panel.
- The command **Stop Running Command**.

## How a run shows

The settings button over the terminal (**Terminal: How Runs Show**) picks what you see before the program's output:

| Choice | What shows |
|---|---|
| Prompt and command | The prompt and the full command Aether typed, as if you typed it. |
| >>> and the file name | A short `>>> main.py` line, then the output. |
| Only the output | Just what the program prints. |

The same menu has **Clear before each run** (every run starts on an empty terminal) and **Colour numbers, text and True / False** (numbers, text in quotes and True, False, None or null in the output get the theme's colours). **More in Settings...** opens **Settings > Terminal**, which has the same choices. See [The terminal](terminal.md).

## Live Run

Live Run runs your file again every time you change it, so you see the result while you type.

1. Open a file and press **Ctrl+Alt+F5**, or click **Live Run** in the tab bar.
2. A **Live** tab opens beside your code, and the program runs once.
3. Change the code. A moment after you stop typing, it runs again. Each new run stops the one before it, and everything it started (a game window closes and opens again).

### The Live tab

| Part | What it does |
|---|---|
| As you type / On save | Run a moment after you stop typing, or only when you save. |
| Clear each run | Start the output fresh for each run. |
| Run now | Run it at once. |
| Pause / Resume | Stop running on changes for a while. |
| Stop | End the program now. |
| The dot and the note | How the last run went: running, done, failed or paused, and how many runs so far. |
| The output | What the program printed. Errors are red, what you typed is in the accent colour, and a line marks each new run. |
| The line at the bottom | Type here and press **Enter** to send it to the program (for `input()` and the like). **Ctrl+C** in this line stops the program. |

- With **As you type**, the file is written to disk without formatting so the run sees your latest code; the tab then counts as saved.
- A program that prints the same line 100 times in a row (a loop that keeps failing) is stopped by itself, with a note saying why.
- Pressing Live Run on another file moves the Live tab to that file.
- Live Run works with every language F5 runs. Python, Node and the other plain programs start at once with no shell in between.

> Live Run is great for small scripts and learning. For a program that writes files or sends messages, use **On save**, so it doesn't run on half-typed code.

## Web pages

### Open a page

Press **F5** on an `.html` file and it opens in your browser.

### Go Live

For a whole website that reloads as you work:

1. Open the site's folder.
2. Open its `index.html` (or any page) and press **Ctrl+Alt+L**, or click **Go Live** in the status bar or in the dock's **Web** view.
3. Aether serves the folder at `http://localhost:5500` (or the next free port) and opens the page in your browser.
4. Save any file in the folder: the page reloads by itself. A changed stylesheet is swapped in without a reload.

- **Ctrl+Alt+L** again (or **Stop Go Live**) stops it. Opening another folder stops it too.
- **Live Server: Open in System Browser** (or **Open the live page** in the Web view) opens it again.
- A folder with no `index.html` shows a list of what is in it. Nothing outside the folder is served.

### Live preview

**Ctrl+Shift+V**, or **Live preview** in the tab bar, shows a preview beside the code that follows what you type:

| File | Preview |
|---|---|
| Markdown (`.md`) | Drawn: headings, lists, tables, code, links |
| SVG | The picture |
| CSV, TSV, PSV | A table (the first 500 rows) |
| HTML | Use Go Live to see the page in your browser |

## The Web view

The **Web** button in the dock searches the web, GitHub, code on GitHub or the MDN docs from a box, and has **Go Live**. The searches open in your browser. **Settings > Productivity > Search engine** picks DuckDuckGo, Google or Bing. The commands **Search the Web**, **Search GitHub**, **Search Code on GitHub** and **Search MDN Docs** do the same, with the selected words filled in.

## Debug instead

**F6** runs a Python or JavaScript file with the debugger, so it stops at your breakpoints. See [Debugging](debugging.md).

## Make it an app

**Build an App (.exe) from This File** and **Build an Android App (.apk) from This File** (in the command palette) turn a program into an app. See [Apps: .exe and .apk](apps.md).

## When it does not run

| You see | What to do |
|---|---|
| "X is not installed, so ... files can't run" | Install the tool from the table above, then press F5 again. |
| "Save the file first, then run it" | Save with Ctrl+S (a scratch file has no place to run from). |
| "Aether can't run .xyz files yet" | This kind of file has no runner. For Markdown, SVG and CSV, use the Live preview. |
| `The term 'python' is not recognized` | The tool is not on PATH, or the terminal started before you installed it. Restart Aether; if it still fails, reinstall with "Add to PATH". |
| The Microsoft Store opens | Turn off the python App execution aliases (see [Python on Windows](#python-on-windows)). |
| A C or C++ build fails with `undefined reference` | The program needs more files or libraries: build it in the terminal with all of them. |
| The program waits and nothing happens | It may be waiting for input: click the terminal and type, or press Stop. |
