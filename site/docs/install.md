# Install and update

Every Aether app is free, needs no account and no admin rights, and installs in under a minute. Once installed, it keeps itself up to date.

## What your PC needs

The apps are native Windows programs, built for Windows first. Mac and Linux versions come later.

| | Needs | Best with |
|---|---|---|
| **Windows** | Windows 10 or 11, 64-bit | Windows 11 |
| **Processor** | Any 64-bit (x64) processor, 2 cores | 4 cores or more |
| **Memory** | 4 GB | 8 GB; 16 GB for 1080p video or local AI |
| **Graphics** | OpenGL 3.3 or DirectX 12 | Any graphics card or chip from the last 8 years |
| **Space** | About 200 MB for each app | An SSD, and room for your projects |
| **Screen** | 1280 x 720 | 1920 x 1080 or bigger |
| **Internet** | Not needed | Only for updates, the Marketplace and cloud AI |
| **Rights** | No admin rights, no account | |

What each app needs on top of that:

| App | Also needs |
|---|---|
| **Aether Code** | To run your code, the language itself (Python, Node.js and so on: see [What each language needs](run.md#what-each-language-needs)). Git for Source Control. An Arduino board needs its USB driver; the simulator needs nothing. |
| **Aether Game Maker** | Nothing more. 3D games run best on a graphics card. Games you export run on Windows, in a browser and on Android. |
| **Aether Lab** | An AI to build with: a local model (Ollama or LM Studio), your own cloud key, or Claude Code, Codex or Gemini CLI. Its Web tab uses Microsoft's WebView2, which comes with Windows 11 and with Edge. |
| **Aether Studio** | Video and sound use Windows' own Media Foundation (Windows "N" editions need the free Media Feature Pack). AI pictures need Python with PyTorch and a graphics card with 4 GB or more; Remove with AI needs Python with rembg. |

> Local AI in any app: small models run in 8 GB of memory; bigger ones want 16 GB or more and a graphics card. See [AI](ai.md#models-on-your-pc).

## Get the installer

Each app has its own installer on the [Download page](https://redfire3248.github.io/aether/download.html). When an app says **Coming soon** there, its download is not out yet.

| App | Installer |
|---|---|
| Aether Code | `Aether-Setup.exe` |
| Aether Game Maker | `Aether-Game-Maker-Setup.exe` |
| Aether Lab | `Aether-Lab-Setup.exe` |
| Aether Studio | `Aether-Studio-Setup.exe` |

Every installer comes from Aether's own releases on GitHub (`github.com/Redfire3248/aether/releases`). Download it from the Download page or from there, never from another website.

### Check the download (optional)

The Download page shows each installer's **SHA-256 checksum**. To check that your file is the real one and arrived whole:

1. Open PowerShell in your Downloads folder (in File Explorer: **File > Open Windows PowerShell**, or type `powershell` in the address bar).
2. Run:

```powershell
Get-FileHash Aether-Setup.exe
```

3. Compare the long code it prints with the one on the Download page. They must be the same.

## Install on Windows

1. Open the installer you downloaded.
2. If Windows warns you, see [Windows SmartScreen](#windows-smartscreen) below.
3. The installer's first page says it installs the app **for you only**, with no admin rights and no account. Press **Next**.
4. Pick the folder, or keep the one it offers. Press **Install**.
5. On the last page, keep **Open ... now** ticked and press **Finish**.

The app is now on your **Start menu** and your **desktop**, and in **Settings > Apps > Installed apps** in Windows, where you can remove it.

### Where each app installs

Each app installs into your own Programs folder, so it needs no admin rights and no other Windows user sees it.

| App | Installs to |
|---|---|
| Aether Code | `%LOCALAPPDATA%\Programs\Aether` |
| Aether Game Maker | `%LOCALAPPDATA%\Programs\Aether Game Maker` |
| Aether Lab | `%LOCALAPPDATA%\Programs\Aether Lab` |
| Aether Studio | `%LOCALAPPDATA%\Programs\Aether Studio` |

`%LOCALAPPDATA%` is usually `C:\Users\you\AppData\Local`. Paste a path like `%LOCALAPPDATA%\Programs\Aether` into File Explorer's address bar to open it.

> Aether Code was called just "Aether" before version 2.0.10. It still installs into the same `Aether` folder and keeps every setting; the old shortcuts are replaced with "Aether Code" ones.

### Install for another user

The installers are per-user. To give Aether to another person on the same PC, sign in as them and run the installer again.

### Install quietly

The installers take the usual `/S` switch, which installs with no pages and no questions (for scripts, or to set up many PCs):

```powershell
.\Aether-Setup.exe /S
```

## Windows SmartScreen

The apps are new and not code-signed yet, so Windows does not know them. It may stop the installer with a blue box that says **Windows protected your PC**. This is normal for new programs that few people have downloaded yet.

1. Press **More info** (the small link under the text).
2. Check that the box says the app is `Aether-Setup.exe` (or the app you meant to install).
3. Press **Run anyway**.

You only need to do this once for each installer. Updates install quietly and do not ask again.

### When the browser warns first

Microsoft Edge may say the file **isn't commonly downloaded**:

1. Point at the download in the Downloads list and press **...** (more).
2. Press **Keep**.
3. If it asks again, press **Show more**, then **Keep anyway**.

Chrome may say the file is **not commonly downloaded** too: press **Keep**.

### Smart App Control

On some Windows 11 PCs, **Smart App Control** is on. It blocks programs that are not signed, with no **Run anyway** button. You can see it in **Windows Security > App & browser control > Smart App Control**.

> Turning Smart App Control off cannot be undone without resetting Windows, so think before you do it. If you leave it on, wait for the signed versions of the apps.

## Updates

Every Aether app updates itself. You do not need to visit the website again.

### How it works

1. **When the app opens** (a few seconds after), and then **every 4 hours** while it is open, it asks GitHub whether there is a newer version.
2. If there is, it downloads **its own installer** (Game Maker never installs Aether Code, for example), only from Aether's releases on GitHub.
3. It **checks** the download: the size and the SHA-256 checksum must match the release. A download that does not match is thrown away.
4. It **installs quietly** while you keep working. Nothing closes.
5. A small note in the bottom-right corner says **... is installed**, with what changed, and two buttons:
   - **Restart now**: the app closes, saving your things, and opens again on the new version a moment later.
   - **Later**: the note goes. The new version starts the next time you open the app.

If files are not saved when you press **Restart now**, the note says how many, and asks you to save them first.

### Install updates by itself

**Settings > About > Install updates by itself** is on to start with.

| Install updates by itself | What happens |
|---|---|
| **On** (the default) | It looks every 4 hours, then downloads, checks and installs by itself, as above. |
| **Off** | It looks once a day. When there is a new version, a card asks first. |

The card shows the new version, the one you have, and the main changes. Its buttons:

| Button | What it does |
|---|---|
| **Download and install** | Downloads the installer, with a bar showing how far it is. Then **Install now** installs it while the app stays open. |
| **Download page** | Opens the website, to download it yourself. |
| **Not now** | Closes the card. It asks again later. |

### Check by hand

- **Settings > About > Updates > Check now**, or the command **Check for Updates** (**Ctrl+Shift+P**, then type it).
- **Settings > About > Look for updates**: switch it off and the app never looks by itself. **Check now** still works.

> A version marked as a test version says so on the card ("This one is a test version").

### What's new

Every change in every version is in the changelog: the command **What's New in Aether** opens it in a tab. The Download page lists the main changes of the latest versions too.

### Your things stay

An update replaces only the app. Your settings, themes, extensions, snippets, keys, projects and games stay as they are.

## Where your settings are kept

Each app keeps its settings in its own folder in `%APPDATA%` (usually `C:\Users\you\AppData\Roaming`), so the apps never change each other's settings.

| App | Settings folder |
|---|---|
| Aether Code | `%APPDATA%\Aether Native` |
| Aether Game Maker | `%APPDATA%\Aether Game Maker` |
| Aether Studio | `%APPDATA%\Aether Studio` |
| Aether Lab | `%APPDATA%\Aether Lab` |

In each folder:

| File or folder | What it holds |
|---|---|
| `settings.json` | Every setting: theme, sizes, the dock, tabs you had open, splits, shortcuts you changed, snippets, pets... |
| Your keys file | Cloud AI keys and tokens, **encrypted by Windows for your user**. Never in `settings.json`. |
| `aether-extensions\` (in `Aether Native`) | Extensions from the Aether Marketplace and your own. Aether Code, Game Maker and Studio share them. |
| `extensions\` (in `Aether Native`) | VS Code themes, snippets and languages from Open VSX. |
| `file-icons\` (in `Aether Native`) | Your own file icons (see [Themes and settings](themes.md#file-icons)). |

**Settings > About > Settings file > Show** opens the folder in File Explorer.

> Your projects and games are not in these folders. They stay where you saved them: new games go into `Documents\Aether Games`, Aether Studio's projects into `Documents\Aether Studio`.

## Move your settings to another PC

1. On the old PC, open the command palette (**Ctrl+Shift+P**) and run **Export Settings to a File (without API keys)**. Pick where to save `aether-settings.json`.
2. Copy the file to the new PC (a USB stick, cloud storage, email to yourself).
3. Install the app on the new PC and open it.
4. Run **Import Settings from a File** and pick the file.

The export holds your theme, sizes, dock, shortcuts, snippets, formatting style and every other setting. It **never** holds API keys, tokens or passwords: those are encrypted for your Windows user and cannot be moved. Add your keys again on the new PC (**Settings > AI > Keys**).

Extensions are not in the export either: install them again from the Marketplace (**Ctrl+Shift+X**). It takes a click each.

## Uninstall

1. Open Windows' **Settings > Apps > Installed apps**.
2. Find the app (**Aether Code**, **Aether Game Maker**, **Aether Lab** or **Aether Studio**).
3. Press **...** next to it, then **Uninstall**.

You can also run the uninstaller in the app's install folder: `Uninstall Aether.exe` for Aether Code, `Uninstall Aether Game Maker.exe` for Game Maker, and so on.

Uninstalling removes the app, its Start menu and desktop shortcuts and its entry in Windows. It **keeps your settings** in `%APPDATA%`, so reinstalling brings everything back. For a clean start, delete the app's settings folder too (see [Where your settings are kept](#where-your-settings-are-kept)). Your projects and games are never touched.

## Make it lighter on an older PC

- **Settings > Look > Lite mode** (or the command **Toggle Lite Mode**) turns off animations, the minimap, language servers, TODO marks and sticky lines in one go. Switch it off and they all come back.
- **Settings > General > Motion**: **Reduced** shortens every animation, **Off** stops them.
- Pick a theme without effects. Themes marked **May be slow** in the picker draw moving lights or glass all the time. See [Themes and settings](themes.md#may-be-slow).
- The big tools (the game engine and the studios) load the first time you open them, so the app starts fast.

More in [When something goes wrong](troubleshooting.md#the-app-is-slow).
