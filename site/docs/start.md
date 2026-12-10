# Welcome to Aether

Aether is a family of apps for making things: code, games, plans built with AI, and videos, pictures and sound. The apps share one look, the same themes, the same keys, the same AI and the same Marketplace, so what you learn in one works in the others.

Every app is free, needs no account and no admin rights, and works without the internet. The internet is only used for updates, the Marketplace and cloud AI (with your own key).

> New here? Read this page, then [Install and update](install.md) and [The window](window.md). Ten minutes is enough to find your way around.

## The family

| App | What it is for | Its own guides |
|---|---|---|
| **Aether Code** | The code editor: every language, AI beside you, the debugger, the terminal, Git, an App Maker for Windows and Android apps, Arduino with a circuit simulator, and a web browser. | [The code editor](editor.md), [Running code](run.md), [Debugging](debugging.md), [AI](ai.md) |
| **Aether Game Maker** | Games in 2D and 3D: the Aether Engine (a scene editor and a game runtime), Art Studio, Pixel Studio, Sound Studio, GUI Studio and Particle Studio. | [Start with Game Maker](game-maker.md), [The game engine](games.md) |
| **Aether Lab** | Plan a project on an endless canvas, then build it with an AI agent. You see every step and review every change. | [Aether Lab](lab.md) |
| **Aether Studio** | Videos, pictures, sound and motion, with the PDF editor, background removal and AI pictures. Being made now. | [Aether Studio](studio.md) |

And one language:

| | What it is |
|---|---|
| **Aether Script** | Aether's own programming language: easy, like Python, with windows, buttons and canvases built in. It is not an app: Aether Code and Game Maker run it by themselves, and it can also run on its own (the `aes` command, a window runner, a VS Code extension). On the website it sits next to Docs in the menu. See [Aether Script](aether-script.md). |

### What they share

- **One look.** The same title bar, dock, tabs, menus and switches. Every theme works in every app, and each app has its own theme to start with: **Aether Night** in Aether Code, **Arcade Night** in Game Maker, **Studio Night** (green liquid glass) in Aether Studio. See [Themes and settings](themes.md).
- **The same keys.** **Ctrl+Shift+P** opens every command, **Ctrl+,** opens Settings, **Ctrl+Alt+T** picks a theme. See [Keyboard shortcuts](shortcuts.md).
- **The same AI.** A model on your own PC (Ollama or LM Studio), or a cloud model with your own key. See [AI](ai.md).
- **The Marketplace.** Themes, pet skins and tools that install with one click. Each one says which apps it works in. See [Extensions and the Marketplace](extensions.md).
- **Pets.** Little pixel animals visit now and then. See [Pets](pets.md).
- **Updates by themselves.** Each app looks for a new version when it opens and every 4 hours, and installs it quietly. See [Install and update](install.md#updates).

### Each app on its own

Each app installs on its own, with its own Start menu entry, its own settings folder and its own updates. Install one, two or all of them: they do not need each other. A file of another app's kind still opens in any of them (a `.py` file opens in Game Maker as text, for example), so you are never stuck.

## Which one do I need?

| You want to... | Install |
|---|---|
| Write code in any language, run it, debug it, put it on GitHub | **Aether Code** |
| Learn to program | **Aether Code** (and try [Aether Script](aether-script.md)) |
| Make a 2D or 3D game, with its art, music and menus | **Aether Game Maker** |
| Make pixel art or sprites | **Aether Game Maker** (Pixel Studio and Art Studio) |
| Turn a Python or JavaScript file into a Windows `.exe` or an Android `.apk` | **Aether Code** (the App Maker, see [Apps](apps.md)) |
| Program an Arduino, or try a circuit without a board | **Aether Code** (see [Arduino and circuits](arduino.md)) |
| Plan a big project and have AI build it, step by step | **Aether Lab** |
| Edit a video, a photo or a PDF, or remove a background | **Aether Studio** |

> Not sure? Start with **Aether Code**. It opens almost every kind of file, and the others are one install away when you need them.

## Your first 10 minutes in Aether Code

1. **Open it.** You see the start screen: **Start** (new file, open a file, open a folder), **Recent**, **What it opens**, **Local AI** and **Shortcuts**.
2. **Open a folder.** Press **Ctrl+Alt+O**, or click **Open a folder** in the title bar's project chip. The folder's files show in **Files** on the left.
3. **Make a file.** Press **Ctrl+N**. Type a name like `hello.py` and press **Create**. The name's ending picks the language.
4. **Write a line.** For example `print("Hello")`. As you type, the editor suggests words; **Tab** or **Enter** takes one.
5. **Run it.** Press **F5**. The terminal opens under the editor and shows the output. If it says the language is not installed, see [What each language needs](run.md#what-each-language-needs).
6. **Find anything.** Click the search box in the title bar (**Ctrl+P**) and type part of a file name. **Ctrl+Shift+P** finds every command instead.
7. **Try a theme.** Press **Ctrl+Alt+T** and move through the list with the arrow keys: the window changes as you go. **Enter** keeps one, **Esc** goes back.
8. **Ask the AI.** Press **Ctrl+Shift+A** (or **AI** in the dock). If you have no model yet, the panel tells you how to get one. See [AI](ai.md).
9. **Split the view.** Press **Ctrl+\\** to open the file beside itself, or drag a tab to an edge of the editor.
10. **Close it.** Aether remembers your folder, your tabs, your splits and any unsaved work, and opens just like that next time.

Next: [The code editor](editor.md), [Running code](run.md), [Files, search and Git](files.md).

## Your first 10 minutes in Aether Game Maker

1. **Open it.** Game Maker opens on its start screen (Home): templates to start a game, and your games under them. There is no Files button: games open from here and from the **Engine** page.
2. **Pick a template.** Each one has a little moving picture of what you get. Click **Use this**.
3. **Name it** and click **Create game**. The game opens straight in its main scene, on the **Engine** page.
4. **Play it.** Press **Play** in the scene editor's bar (**Ctrl+F5**). A 2D game plays in a **Play** tab inside the app; click it, then play with the keyboard and mouse.
5. **Change something.** Click the player in the scene, and change its speed in **Properties** on the right. Play again.
6. **Read its script.** The player, coins, enemies and the goal each have a short [Aether Script](game-scripts.md). Open one from the Explorer and change a number.
7. **Draw a sprite.** Press **Ctrl+Alt+P** for a new sprite in Pixel Studio, or **Images** in the dock.
8. **Add a sound.** **SFX** in the dock makes a jump or a coin sound in seconds.
9. **Back to your games.** The chip in the title bar (**Your games**) brings the start screen back.
10. **Close it.** Game Maker saves by itself, and opens the same game again next time.

Next: [Start with Game Maker](game-maker.md), [The game engine](games.md), [Scripting your game](game-scripts.md).

## Your first 10 minutes in Aether Lab

1. **Open a project folder** with **Ctrl+O**. Any folder works.
2. Press **Start planning here**. Lab makes a `.aether` folder for its plan and changes nothing else.
3. **Connect an AI**: a local model, a cloud key, or Claude Code, Codex or Gemini CLI.
4. On the **Agent** page (**Ctrl+2**), tell the agent what you want, or press **Plan the next milestone**.
5. Watch it work, then **review** each change it proposes: accept it, or send it back.

Next: [Aether Lab](lab.md).

## Your first 10 minutes in Aether Studio

1. **Open it.** Studio opens on a stage with the kinds of project under **What to make**: Video, Picture, Audio, Motion and PDF. Like Game Maker, it has no Files button: projects open from here.
2. **Pick a kind**, type a name, and press **Start**. The project opens in its own tab.
3. **Look around the project page**: the stage in the middle, the timeline under it, the inspector on the right. A Video project opens in Video Studio, where you bring in clips and titles.
4. **Undo** anything with **Ctrl+Z**. Studio saves by itself 30 seconds after a change.
5. The chip in the title bar (**Your projects**) brings the start screen back.

Next: [Aether Studio](studio.md).

## Getting help

- **Ctrl+Shift+P** (the command palette): type what you want to do. Every command is there, with its shortcut.
- **Help** commands in the palette: **Welcome**, **Keyboard Shortcuts** (**Ctrl+Alt+K**), **Aether Script Guide**, **How Debugging Works**, **How to Make an Aether Extension**, **What's New in Aether** and **Aether Website**.
- [When something goes wrong](troubleshooting.md): the common problems and their fixes.
- [Questions and answers](faq.md): free? offline? private? Mac?

## The guides

**Start**

- [Install and update](install.md): the installers, updates, settings folders.
- [The window](window.md): the title bar, the dock, tabs, splits, the terminal panel.
- [When something goes wrong](troubleshooting.md).

**Aether Code**

- [The code editor](editor.md), [Running code](run.md), [Debugging](debugging.md), [The terminal](terminal.md).
- [AI](ai.md): chat, autocomplete and edits, on your PC or in the cloud.
- [Files, search and Git](files.md), [Apps: .exe and .apk](apps.md), [Arduino and circuits](arduino.md), [PDFs and other files](documents.md).

**Aether Script**

- [Aether Script](aether-script.md): Aether's own language.

**Game Maker**

- [Start with Game Maker](game-maker.md), [The game engine](games.md), [Scripting your game](game-scripts.md).
- [Art Studio and pixel art](art.md), [Sound Studio](sound.md), [GUI Studio](gui.md), [Particle Studio](particles.md).

**Aether Lab and Aether Studio**

- [Aether Lab](lab.md), [Aether Studio](studio.md).

**More**

- [Themes and settings](themes.md), [Extensions and the Marketplace](extensions.md), [Making extensions: the API](API.md).
- [Pets](pets.md), [Keyboard shortcuts](shortcuts.md), [Questions and answers](faq.md).

> The theme menu at the top of this website has the same themes as the apps. Your pick is kept for next time, here, on the download page and in the Marketplace.
