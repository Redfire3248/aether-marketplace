# When something goes wrong

Most problems have a quick fix. Find what you see below. If nothing here helps, [report it](#report-a-bug): every report makes Aether better.

## First, try these

1. **Update.** Many problems are already fixed in a newer version. Run **Check for Updates** (command palette, **Ctrl+Shift+P**) or **Settings > About > Check now**.
2. **Restart the app.** Close it and open it again. Aether keeps your tabs and unsaved work, so you lose nothing.
3. **Read what changed.** **What's New in Aether** (command palette) lists every fix, so you can see whether your problem is known.

## The app will not open

### Windows stops the installer or the app

The apps are new and not code-signed yet. If you see **Windows protected your PC**, press **More info**, then **Run anyway**. If your browser blocks the download, keep it from its Downloads list. Step by step: [Windows SmartScreen](install.md#windows-smartscreen).

If nothing happens at all and there is no **Run anyway** button, **Smart App Control** may be on: see [Smart App Control](install.md#smart-app-control).

### Your antivirus removed it

Some antivirus programs distrust new programs that are not signed. If the app's file disappears, or the antivirus says it blocked `Aether.exe`:

1. Open the antivirus and find the item in its quarantine (in Windows Security: **Virus & threat protection > Protection history**).
2. Restore it or allow it, if you downloaded it from Aether's own [Download page](https://redfire3248.github.io/aether/download.html).
3. To be sure the file is the real one, [check its checksum](install.md#check-the-download-optional).

### The window is black, blank, flickers, or the app closes at once

The window is drawn with your graphics card through **OpenGL**. On some PCs, mostly with an old or broken graphics driver, OpenGL does not work well. Aether can draw another way instead, with **wgpu** (DirectX 12 or Vulkan).

**Try it once**, in PowerShell:

```powershell
$env:AETHER_RENDERER = "wgpu"
& "$env:LOCALAPPDATA\Programs\Aether\Aether.exe"
```

(For Game Maker, use `Aether Game Maker\Aether Game Maker.exe`; for Studio, `Aether Studio\Aether Studio.exe`.)

If the window is fine now, **keep it** for every start:

```powershell
setx AETHER_RENDERER wgpu
```

Then close and open the app from the Start menu. If `wgpu` does not help, try `dx12` (DirectX 12 only) in the same way.

| `AETHER_RENDERER` | Draws with |
|---|---|
| (not set) | OpenGL. The fastest to start: about 3 times faster. |
| `wgpu` | wgpu, which picks Vulkan or DirectX 12. |
| `dx12` | wgpu with DirectX 12 only. |

To go back to OpenGL later, remove the setting:

```powershell
reg delete HKCU\Environment /v AETHER_RENDERER /f
```

You can also see and change it in Windows: search the Start menu for **Edit environment variables for your account**.

> Update your graphics driver too: from Windows Update (**Settings > Windows Update > Advanced options > Optional updates**), or from your PC maker's, NVIDIA's, AMD's or Intel's website. A new driver often fixes OpenGL.

### It opens, then shows the start screen instead of my work

Game Maker and Aether Studio open the game or project you had open, unless you closed them on the start screen. If a project was moved or deleted, the app cannot open it and shows the start screen: open it from **Open a game** or **Open** instead.

## The app is slow

### A theme marked "May be slow"

Some themes draw effects that move all the time: **Neon Grid** (a moving sky and grid floor), **Frosted Glass** (soft shadows and drifting clouds) and the **CRT** themes (scanlines and flicker). The theme picker marks them **May be slow**. On a laptop on battery or an older PC, pick another theme (**Ctrl+Alt+T**). See [May be slow](themes.md#may-be-slow).

### Make everything lighter

| Try | Where |
|---|---|
| **Lite mode**: no animations, minimap, language servers, TODO marks or sticky lines, in one switch | **Settings > Look > Lite mode**, or **Toggle Lite Mode** |
| Shorter animations, or none | **Settings > General > Motion**: Reduced or Off |
| No minimap | **Toggle Minimap** |
| No language servers (they check your code as you type, and use memory) | **Settings > Editor > Language servers**, or **Manage Language Servers...** for one language |
| No AI autocomplete (a local model uses a lot of the processor) | Click **Autocomplete** in the status bar, or **AI: Toggle Autocomplete** |
| Fewer open tabs | **Settings > Editor > Tabs > Most open tabs** |
| Pets that come less often | **Settings > Look > Pets > How often: Rare** |

### Find what is slow

- Press **F3**: the status bar shows how long each frame takes to draw, in milliseconds. Under 16 ms is smooth. If the number jumps when you open something, that is the slow part.
- **Toggle Developer Tools** (**Ctrl+Shift+I**) shows the same number with more detail.
- To time the app's start, set `AETHER_TRACE` to `1` and start it once. Each step of the start is written, with the time, to `aether-trace.txt` in your temp folder (`%TEMP%`).

```powershell
$env:AETHER_TRACE = "1"
& "$env:LOCALAPPDATA\Programs\Aether\Aether.exe"
notepad "$env:TEMP\aether-trace.txt"
```

### A big file is slow

Very big files (many megabytes, or one very long line, like a minified `.js` file) take more work to colour. Turn off **Word wrap** (**Alt+Z**) and the minimap for them, or open them in a lighter tool.

## Running code does nothing

### "X is not installed, so ... files can't run"

Aether runs your code with the language's own tools, and does not bring them along. Install the language, then press **F5** again. Since version 2.0.14 you do not need to restart Aether after installing: new runs and new terminals see the new tool at once.

| To run | Install | In the terminal |
|---|---|---|
| Python (`.py`) | [Python](https://www.python.org/downloads/) | `winget install Python.Python.3.13` |
| JavaScript (`.js`) and TypeScript (`.ts`) | [Node.js](https://nodejs.org) | `winget install OpenJS.NodeJS.LTS` |
| Java (`.java`) | A JDK, like [Temurin](https://adoptium.net) | `winget install EclipseAdoptium.Temurin.21.JDK` |
| C# (`.cs`) | [.NET](https://dotnet.microsoft.com/download) | `winget install Microsoft.DotNet.SDK.10` |
| Go (`.go`) | [Go](https://go.dev/dl) | `winget install GoLang.Go` |
| Rust (`.rs`) | [Rust](https://rustup.rs) | `winget install Rustlang.Rustup` |
| Shell scripts (`.sh`) | [Git for Windows](https://git-scm.com) | `winget install Git.Git` |

Every other language is in [What each language needs](run.md#what-each-language-needs).

### Install Python on Windows, step by step

1. Go to [python.org/downloads](https://www.python.org/downloads/) and press the big **Download Python** button.
2. Open the installer. On its first page, **tick "Add python.exe to PATH"** at the bottom. This matters: without it, Aether cannot find Python.
3. Press **Install Now** and wait.
4. In Aether's terminal, type `python --version`. It should print a version, like `Python 3.13.1`.
5. Press **F5** on your `.py` file.

### The Microsoft Store opens instead of Python

Windows has "App execution aliases" that open the Store when you type `python` and Python is not installed. Install Python as above, or turn the aliases off:

1. Open Windows' **Settings > Apps > Advanced app settings > App execution aliases**.
2. Turn off **App Installer python.exe** and **App Installer python3.exe**.

### "The term 'python' is not recognized"

The tool is installed but not on your PATH (the list of folders Windows looks in for programs).

1. In the terminal, run `where.exe python` (or `where.exe node`). If it prints nothing, Windows cannot find it.
2. Run the language's installer again and choose **Add to PATH** (for Python: **Modify**, then tick **Add Python to environment variables**).
3. Try again in a new terminal.

### PowerShell says running scripts is disabled

If a `.ps1` file will not run because "running scripts is disabled on this system", allow your own scripts for your user:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

### The program waits and nothing happens

It may be waiting for you to type something (an `input()`): click the terminal and type. Or press **Stop** in the panel (or **Ctrl+C** in the terminal).

More in [Running code](run.md#when-it-does-not-run).

## AI is not answering

| You see | What to do |
|---|---|
| "No AI model yet" | Install **Ollama** or **LM Studio** and download a model, or add a cloud key in **Settings > AI > Keys**. See [Models on your PC](ai.md#models-on-your-pc). |
| "Ollama is installed but not running" | Press **Start Ollama** in the AI panel, or run **AI: Start Ollama**. Ollama also starts from its own Start menu entry. |
| LM Studio is open, but no model shows | In LM Studio, go to the **Developer** page, load a model and **start the server** (it listens on `http://localhost:1234`). Then run **AI: Detect Local Models**. |
| A model you just downloaded does not show | **AI: Detect Local Models**, or **Settings > AI > Look again**. |
| "Autocomplete on, but no model answered yet" | Start Ollama or LM Studio, or add a key, or click **Autocomplete** in the status bar to turn it off. |
| Answers are very slow | Pick a smaller model (a 1.5B or 3B model on an older PC), close big programs, or use a cloud model. |
| The provider says the key is wrong, or has no credit | Check the key on the provider's website, add credit, or pick another model. Aether shows the provider's own message. |

To check that Ollama runs, type `ollama list` in the terminal: it lists your models. If it says the command is not found, Ollama is not installed. More in [AI](ai.md#when-it-does-not-work).

## Update problems

| You see | What it means, and what to do |
|---|---|
| "Could not reach GitHub to look for updates" | No internet, or something blocks GitHub. Check the connection and try **Check now** again. |
| "GitHub says to wait a little before asking again" | GitHub limits how often one PC may ask. Wait an hour, or let the app look by itself later. |
| "The download stopped" or "The download was not complete" | The connection dropped. Try again. |
| "The download does not match the release" | The file that arrived is not the one on the release, so it was thrown away. Try again; if it keeps happening, download from the [Download page](https://redfire3248.github.io/aether/download.html). |
| "The update could not be installed" | Close the app and run the installer from the Download page by hand. It installs over the old version and keeps everything. |
| "Could not look for updates: curl is not on this computer" | curl comes with Windows 10 (version 1803 and later) and Windows 11. On an older Windows, update it, or download new versions from the Download page. |
| The note said "installed", but the app is still the old version | The new version starts the next time the app opens. Press **Restart now**, or close and open the app. |
| "... files are not saved. Save them, then press Restart now." | Save your files (**Ctrl+Alt+S** saves all), then press **Restart now** again. |
| No update ever comes | Check **Settings > About > Look for updates** is on. On a PC with no internet, updates cannot come: install new versions by hand. |

> You can always install a new version by hand: download the installer from the Download page and run it. It installs over the old one, and your settings, extensions and projects stay.

## My settings were reset

Each app keeps its own settings, so Game Maker does not have Aether Code's theme or shortcuts; that is by design. If one app's settings went back to the start:

- **An older version** read a settings file saved with a "byte order mark" (some text editors add one) as empty, and saved over it. Version 2.0.13 fixed this. Update, then [import](#bring-back-your-settings) your settings again if you have a copy.
- **You edited `settings.json` by hand** and left a mistake in it (a missing comma or quote). The app could not read it and started with its own settings. Close the app, fix the file (or put a copy back), and open it again. A JSON checker on the web can find the mistake.
- **You signed in as another Windows user**, or on another PC: settings belong to each user. [Move them](install.md#move-your-settings-to-another-pc).
- **Cloud keys are gone** after a Windows reinstall or on a new PC: keys are encrypted for one Windows user on one PC, and cannot move. Add them again in **Settings > AI > Keys**.

### Bring back your settings

- If you exported them: **Import Settings from a File**.
- Otherwise, set them again: most live on a few pages of Settings.

> Export your settings now and then (**Export Settings to a File (without API keys)**), so you always have a copy.

### Start completely fresh

If the app behaves oddly and nothing helps, start it with no settings:

1. Close the app.
2. In File Explorer, go to `%APPDATA%` and rename the app's folder (for Aether Code, `Aether Native` to `Aether Native old`).
3. Open the app. It starts as new.

If that fixes it, the problem was in your settings: copy back the parts you need (your `aether-extensions` folder, for example), or report the problem with the old `settings.json` attached (it never holds keys).

## Other problems

| Problem | Fix |
|---|---|
| A theme or pet skin is gone | It came from an extension that was turned off or removed. Turn it on in **Extensions > Installed**, or install it again. |
| An extension says "Runs a script: Aether 2 runs these again in a coming update" | Extensions that run code are waiting for an update of the new apps. Themes and skins work today. See [Extensions](extensions.md#extensions-that-run-a-script). |
| Source Control says Git is missing | Install Git (`winget install Git.Git`), then open the Git view again. See [Files, search and Git](files.md#git). |
| The Arduino board does not show | Install the board's USB driver, try another cable (some only charge), and see [Arduino and circuits](arduino.md). The simulator needs no board. |
| Aether Studio plays no video or sound | Video and sound use Windows' Media Foundation. On a Windows "N" edition, install the free **Media Feature Pack** (**Settings > Apps > Optional features > Add a feature**). |
| AI pictures or Remove with AI do not work | They need Python with PyTorch (and rembg for Remove with AI). See [Aether Studio](studio.md). |
| A file opened in the wrong app | Every app opens every kind of file. Use **Open with** in File Explorer to pick the app you want. |
| Pets are in the way | Right-click a pet and pick **Shoo**, or **No more pets**. See [Pets](pets.md). |
| Text is too small or too big | **Ctrl+=** and **Ctrl+-**, or **Settings > General > Interface size**. **Ctrl+0** goes back to normal. |
| A key does nothing | Another command may use it. Look it up in **Keyboard Shortcuts** (**Ctrl+Alt+K**): the row says **Also runs ...**. See [Keyboard shortcuts](shortcuts.md#change-a-shortcut). |
| Keys go to the terminal instead of Aether | In the terminal, Ctrl and a letter belong to the shell. Click the editor first, or use **Ctrl+P**, **Ctrl+B** or **Ctrl+J**, which still work there. |

## Where things are

| What | Where |
|---|---|
| The apps | `%LOCALAPPDATA%\Programs\Aether`, `...\Aether Game Maker`, `...\Aether Studio`, `...\Aether Lab` |
| Aether Code's settings | `%APPDATA%\Aether Native\settings.json` |
| Game Maker's settings | `%APPDATA%\Aether Game Maker\settings.json` |
| Aether Studio's settings | `%APPDATA%\Aether Studio\settings.json` |
| Aether Lab's settings, threads and keys | `%APPDATA%\Aether Lab` |
| Extensions | `%APPDATA%\Aether Native\aether-extensions` |
| Your own file icons | `%APPDATA%\Aether Native\file-icons` |
| New games | `Documents\Aether Games` |
| Aether Studio's projects | `Documents\Aether Studio` |
| Downloaded updates (while they install) | Your temp folder, `%TEMP%` |

**Settings > About > Settings file > Show** opens the settings folder. Paste any `%...%` path into File Explorer's address bar to go there.

### Logs

The apps keep no log file by default, so nothing about you is written down. To make one when you need it:

| Set | What is written |
|---|---|
| `AETHER_TRACE` = `1` | Each step of the app's start, with the time, to `%TEMP%\aether-trace.txt`. For a slow or failed start. |
| `AETHER_NATIVE_LOG` = a file path | A debug log of what the app does (theme changes and more) to that file. |

Set them for one start in PowerShell, as in [the renderer example](#the-window-is-black-blank-flickers-or-the-app-closes-at-once), then start the app from the same window.

## Report a bug

Found a problem that this page does not fix? Please tell us.

1. **Check the version**: **Settings > About**. Update first, if you can: it may be fixed.
2. **Write down the steps**: what you did, what you expected, and what happened instead. "Open a .py file, press F5, nothing happens" is far more useful than "Run is broken".
3. **Add what helps**: a screenshot (**Win+Shift+S**), your Windows version (type `winver` in the Start menu), the app's version, and a log if the problem is a slow or failed start (see [Logs](#logs)).
4. **Send it** on [Aether's GitHub page](https://github.com/Redfire3248/aether) (**Issues > New issue**). For an extension, use the [Marketplace's GitHub page](https://github.com/Redfire3248/aether-marketplace).

> Never put API keys, tokens or passwords in a report or a screenshot. `settings.json` never holds them, so it is safe to attach.

**A security problem?** If you find a way for a file, a page or an extension to do something it should not, do not post it in public. Report it privately on GitHub: **Security > Report a vulnerability**.
