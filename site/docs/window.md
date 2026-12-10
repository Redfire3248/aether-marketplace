# The window

Aether Code, Aether Game Maker and Aether Studio share one window. This page walks through it from the top down. (Aether Lab has its own layout: see [Aether Lab](lab.md#the-window).)

## The parts at a glance

| Part | Where | What it is for |
|---|---|---|
| **Title bar** | Top | The app's logo and name, the project chip, the search box, and buttons for Settings, themes, commands and the sidebar. |
| **Dock** | Left edge | One button for each view and tool. |
| **Sidebar** | Next to the dock | The view the dock picked: Files, Search, Git, Outline, TODOs, Web or Stats. |
| **Editor area** | Middle | Tabs: every file and every tool opens in one. Up to four panes side by side. |
| **AI panel** | Right | The AI chat, when it is open. |
| **Panel** | Bottom | The terminal, Problems and Debug. |
| **Status bar** | Very bottom | Line and column, language, Git, problems, the theme and more. |

The part you are working in has a thin outline in the theme's accent colour, so you always know where your keys go.

**Ctrl+F6** moves to the next part of the window, **Ctrl+Shift+F6** to the one before. The dock, the tabs and the file list also work with the arrow keys.

## The title bar

From left to right:

1. **The logo and the app's name.** Each app has its own logo. In pixel themes, Aether Code shows a pixel logo.
2. **The project chip.** What it shows and does depends on the app:

| App | The chip shows | Click it to |
|---|---|---|
| Aether Code | The open folder's name, or **Open a folder** | Open a folder (**Ctrl+Alt+O**) |
| Aether Game Maker | **Your games** | Go back to the start screen with your games and the templates |
| Aether Studio | **Your projects** | Go back to the start screen with your projects |

3. **The search box** ("Search files, commands, symbols..."). Click it, or press **Ctrl+P**, to go to a file by name. With no folder open, it opens the command palette instead.
4. **The buttons on the right:**

| Button | What it does | Keys |
|---|---|---|
| Gear | Opens **Settings** in a tab | **Ctrl+,** |
| Palette | Picks a **colour theme** | **Ctrl+Alt+T** |
| Braces | Opens the **command palette** | **Ctrl+Shift+P** |
| Sidebar | Shows or hides the **sidebar** | **Ctrl+B** |

5. **Minimize, Maximize (or Restore) and Close.**

Drag an empty part of the title bar to move the window. Double-click it to maximize the window or bring it back.

## The dock

The dock is the strip of buttons on the left edge. Each app shows its own buttons, with its own tools first and a thin line under the first group.

### Aether Code's dock

| Button | What it opens |
|---|---|
| **Files** | The file list of the open folder. **Ctrl+Shift+E**. See [Files, search and Git](files.md). |
| **Search** | Search and replace in every file of the folder. **Ctrl+Shift+F**. |
| **Git** | Source Control: changes, commits, branches. **Ctrl+Shift+G**. A number on the button counts the changed files. |
| **Outline** | The parts of the open file: functions, classes, headings. |
| **TODOs** | Every `TODO`, `FIXME` and `BUG` note in the folder. A number on the button counts them. |
| **AI** | The AI panel on the right (**Ctrl+Shift+A**). See [AI](ai.md). |
| **Web** | Search the web, GitHub, code on GitHub or MDN, and **Go Live** (a local server for web pages). |
| **Apps** | The App Maker: make a Windows app (`.exe`) or an Android app (`.apk`). See [Apps](apps.md). |
| **Ext** | Extensions and the Marketplace (**Ctrl+Shift+X**). See [Extensions](extensions.md). |
| **Arduino** | Write sketches, build them, and simulate a circuit. See [Arduino and circuits](arduino.md). |
| **Stats** | Your progress: lines written, streaks, your level and achievements. |

### Aether Game Maker's dock

Game Maker puts its studios first: **Engine** (the Aether Engine page), **Art** (Art Studio), **Images** (Pixel Studio and the picture tools), **SFX** (SFX Studio and Music Studio) and **GUI** (GUI Studio). Then come **Search**, **Git**, **TODOs** and **AI**.

Game Maker has **no Files button**: a game opens from the start screen and from the Engine page, and its files are in the Engine page's Explorer. See [Start with Game Maker](game-maker.md).

### Aether Studio's dock

Aether Studio puts its own tools first: **PDF** (the PDF editor), **Images** (the picture tools and AI Image Studio) and **Web**, then **Search**, **Git**, **TODOs** and **AI**. Like Game Maker, it has **no Files button**: projects open from the start screen. See [Aether Studio](studio.md).

> A tool that is not in an app's dock is often still there in the command palette. In Game Maker, **Ctrl+Shift+X** still opens Extensions, and **Show Your Progress** still opens Stats.

### How the buttons behave

- A **view** button (Files, Search, Git, Outline, TODOs, Web, Stats) shows that view in the sidebar. Click it again to hide the sidebar.
- **AI** opens and closes the AI panel on the right.
- A **tool** button (Engine, Art, SFX, GUI, PDF, Apps, Ext, Arduino) opens the tool in a tab, or goes to its tab when it is open.
- The button of what you are looking at has a thin bar in the accent colour at its edge, and its icon and name in the accent.

### Customize the dock

1. **Right-click** the dock (or run the command **Customize Dock Buttons**).
2. A list shows every button, each **shown** or **hidden**. Pick one to switch it.
3. **Show labels** turns the names under the icons on or off.
4. **Show all buttons** brings back every button you hid.

**Settings > Look > Dock labels** turns the names on or off too. Without names, the dock is narrower; point at a button to see its name.

## The sidebar

**Ctrl+B** shows or hides the sidebar. Drag its edge to make it wider or narrower; Aether keeps the width.

| View | What it shows |
|---|---|
| **Files** | The folder's files and folders. Right-click for New File, New Folder, Rename, Delete, Copy Path and more. Ctrl+Z in the list brings back what you deleted. |
| **Search** | A search box for every file, with Replace, match case, whole words and regular expressions. |
| **Git** | Changed files, a box for the commit message, Commit, branches, and push and pull. |
| **Outline** | The open file's functions, classes and headings. Click one to go there. |
| **TODOs** | Notes in your code that start with TODO, FIXME, HACK, NOTE or BUG. Click one to go to it. **Scan Project for TODOs** looks again. |
| **Web** | Search the web, GitHub, code on GitHub or MDN, and start Live Server. |
| **Stats** | Your level, your streak, what you have written, and achievements. |

With no folder open, Files shows **No folder open**, an **Open a folder** button and your recent folders.

## Tabs

Every file and every tool (Settings, Extensions, the Engine, a studio) opens in a tab at the top of the editor area.

### Moving between tabs

| Keys | What it does |
|---|---|
| **Ctrl+Tab** | Next tab |
| **Ctrl+Shift+Tab** | Previous tab |
| **Ctrl+Alt+W** | A list of every open tab: type to find one |
| **Ctrl+W** | Close the tab |
| **Ctrl+Shift+T** | Open the tab you just closed |

Point at a tab to see the file's full path (or "Not saved yet").

### Closing tabs

- The **x** on a tab closes it. A **middle-click** closes it too (not a pinned one).
- A tab with unsaved changes asks first: **Save**, **Don't save** or **Cancel**.
- Closing the app with unsaved files asks **Save them before closing Aether?** with **Save all**, **Don't save** and **Cancel**.

### The tab menu

Right-click a tab:

| Item | What it does |
|---|---|
| **Close** | Closes this tab. |
| **Close Others** | Closes every tab but this one (and the pinned ones). |
| **Close Tabs to the Right** | Closes the tabs after this one. |
| **Close Saved Tabs** | Closes every tab with no unsaved changes. |
| **Pin** / **Unpin** | A pinned tab stays at the left, and Close Others and Close All leave it open. |
| **Open to the Side** | Opens the tab in a pane beside the main one. |
| **Rename...** | Renames the file (**F2**). |
| **Copy Path** | Copies the file's full path. |
| **Reveal in File Explorer** | Opens the file's folder in Windows' File Explorer, with the file picked. |

### Drag a tab

- **Along the tab bar**: it moves there. The other tabs slide out of the way.
- **To an edge of the editor area** (left, right, top or bottom): it opens in a new pane on that side. The place it would go lights up before you let go.
- **Onto a pane**: it goes into that pane.

### Tab settings

**Settings > Editor > Tabs**:

| Setting | Choices |
|---|---|
| **Tab size** | **Normal**, **Compact**, or **Fit** (the tabs shrink so they all stay in view instead of scrolling). |
| **Most open tabs** | **No limit**, or a number. When you open more, the tab you used least recently closes (never a pinned or unsaved one). |
| **Colour tabs by file type** | A coloured line under each tab: yellow for JavaScript, blue for TypeScript, and so on. |

## Split panes

You can see up to **four** tabs at once, in a 2 x 2 grid.

| Command | Keys | What it does |
|---|---|---|
| **Split: Open Active Tab to the Side** | **Ctrl+\\** | Opens the tab in a pane on the right. |
| **Split: Open Active Tab on the Left** | | ...on the left. |
| **Split: Open Active Tab Above** | | ...above. |
| **Split: Open Active Tab Below** | | ...below. |
| **Split: Four Panes (2x2)** | | Four panes at once. |
| **Split: Close All Panes** | | Back to one. |
| **Move Pane Left / Right / Up / Down** | **Ctrl+Alt+Shift+Arrow** | Moves the pane you are in. |

Each side pane has a small bar with its tab's name, a button to **swap it with the main pane**, and one to **close** it. Drag the bar to move the pane somewhere else. Drag the line between panes to give one more room.

## The panel

The panel under the editor has three tabs:

| Tab | What it shows |
|---|---|
| **Terminal** | A real terminal (PowerShell). Your runs (**F5**) show here. See [The terminal](terminal.md). |
| **Problems** | Errors and warnings in your files (**Ctrl+Shift+M**). Click one to go to it. |
| **Debug** | The debugger: variables, the call stack, watches. See [Debugging](debugging.md). |

**Ctrl+`** (or **Ctrl+J**) shows or hides the panel. Its buttons:

| Button | What it does |
|---|---|
| Trash | Clears the terminal. |
| Stop | Stops the running command (**Ctrl+C** in the terminal, when no text is selected). |
| How runs show | **Prompt and command** or **Only the output**, **Clear before each run**, **Colour numbers, text and True / False**, and **More in Settings...** |
| Make it tall / Back to its size | Makes the panel fill most of the window, or brings it back. |
| Close | Hides the panel. |

Drag the panel's top edge to make it taller or shorter. Double-clicking the edge makes it tall, or back.

## The status bar

The status bar runs along the bottom. Most items are buttons: click one to change it.

| Item | What it shows | Click it to |
|---|---|---|
| Folder | The open folder | |
| Git | The branch and how many files changed | Open Source Control (**Ctrl+Shift+G**) |
| Problems | Errors and warnings | Show Problems (**Ctrl+Shift+M**) |
| Focus | The focus timer (and how many sessions today) | Start a focus session, pause it, or see its options |
| Level | Your level and your streak (when **Show my level** is on) | Show Your Progress |
| Theme | The colour theme | Pick another (**Ctrl+Alt+T**) |
| Autocomplete | AI autocomplete on or off, and its model | Turn it on or off |
| Play | (Game Maker) | Play the game (**Ctrl+F5**) |
| Go Live / Port | Live Server | Serve the folder on localhost, or stop it (**Ctrl+Alt+L**) |
| Spaces / Tabs | The file's indentation | Change Indentation |
| Formatter | What formats this file | Format Document (**Shift+Alt+F**) |
| Language | The file's language | Change Language Mode (**Ctrl+Alt+M**) |
| CRLF / LF | Line endings | Switch them |
| UTF-8 | The file's encoding | |
| Ln, Col | Where the cursor is | Go to Line (**Ctrl+G**) |

> Press **F3** to show how long each frame takes to draw, in the status bar. It helps when the window feels slow.

## The command palette

**Ctrl+Shift+P** (or the braces button in the title bar) opens the command palette: a box with every command Aether has. Type a few letters of what you want, in any order, and press **Enter**. Each command shows its shortcut on the right, so the palette also teaches you the keys.

Other boxes work the same way:

| Keys | Box |
|---|---|
| **Ctrl+P** | **Go to File**: type part of a file's name. |
| **Ctrl+G** | **Go to Line**: type a line number and press Enter. |
| **Ctrl+Shift+O** | **Go to Symbol**: a function, class or heading in the open file. |
| **Ctrl+Alt+W** | **Show All Open Tabs**. |
| **Ctrl+Alt+T** | **Color Theme**: the arrow keys try each theme; Enter keeps it, Esc goes back. |
| **Ctrl+Alt+M** | **Change Language Mode** of the open file. |

**Up** and **Down** move through the list, **Enter** picks, **Esc** closes.

## The start screen

### In Aether Code

With no file open, Aether Code shows its start screen, with cards:

| Card | What it has |
|---|---|
| **Start** | New file, open a file, open a folder, each with its key. |
| **Recent** | The folders and files you opened last. |
| **What it opens** | The kinds of file Aether opens and edits. |
| **Local AI** | Whether a model is ready on your PC, and how to get one. |
| **Shortcuts** | The keys most worth knowing. |

The command **Customize Start Screen** picks which cards show. **Settings > Look > Start screen** picks how much shows: **Full**, **Minimal**, **Logo** or **Empty**.

### In Game Maker and Studio

Game Maker and Aether Studio open on a start screen of their own: your games or projects, and ways to start a new one. The project chip in the title bar always brings it back. See [Start with Game Maker](game-maker.md#the-start-screen) and [Aether Studio](studio.md#the-start-screen).

## Focus and size

### Zen mode

**Ctrl+Alt+Z** (**Toggle Zen Mode**) hides everything but the code: no title bar, dock, sidebar, tabs, panel or status bar. Press **Esc** (or **Ctrl+Alt+Z** again) to come back.

### Full screen

**F11** fills the whole screen with the window, without Windows' taskbar. Press **F11** again to leave.

### Zoom

| Keys | What it does |
|---|---|
| **Ctrl+=** (or **Ctrl++**) | Everything bigger |
| **Ctrl+-** | Everything smaller |
| **Ctrl+0** | Back to the normal size |

**Settings > General > Interface size** is the same zoom as a slider (60% to 200%). **Settings > Fonts & size > Editor font size** changes only the code and the terminal (9 to 28 points); the commands **Increase Editor Font Size** and **Decrease Editor Font Size** do that too.

### Density

**Settings > General > Density** picks how close rows sit in lists and settings: **Comfortable**, or **Compact** (shorter rows; their notes show when you point at them).

## Floating pictures

Pin a picture over the window, to copy a design or keep a reference in view:

- **Pin Image as Floating Reference...** picks a picture file.
- **Paste Image as Floating Reference** uses the picture you copied.
- **Remove All Floating References** takes them all away.

Drag a picture to move it. Its size, see-through-ness, mirroring, and whether clicks go through it can each be changed.

## Aether remembers

Close the app and open it again: it comes back the way you left it.

- The open folder, the tabs, the pinned tabs and the active tab.
- The splits, the sidebar's width, the panel's height, and whether each is open.
- Tool tabs (Settings, the Engine, a studio).
- Game Maker and Studio open the game or project you had open, unless you closed them on the start screen.
- Pets that stay on screen come back too.

## Getting help

- **Ctrl+Shift+P** and type **help**, **guide** or **how**: **Welcome**, **Keyboard Shortcuts** (**Ctrl+Alt+K**), **Aether Script Guide**, **How Debugging Works**, **How to Make an Aether Extension**, **What's New in Aether**, **Aether Website** and **Check for Updates**.
- [Keyboard shortcuts](shortcuts.md) has every key in one place.
- [When something goes wrong](troubleshooting.md) has fixes for common problems.
