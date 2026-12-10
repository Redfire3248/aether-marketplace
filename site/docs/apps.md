# Apps: .exe and .apk

Aether turns your work into programs other people can install: a **Windows app (.exe)**, an **Android app (.apk)**, or a **web app** with a link anyone can open. You can make an app from your own code, from an Aether Script program, from a web page, or put one together from parts in the **App Maker**.

## The APPS tab

Click **Apps** in the dock, or run **Apps: Make a Windows App (.exe) or an Android App (.apk)** from the command palette. The tab has four cards:

| Card | What it is for |
|---|---|
| App Maker | Start a new app from a template, open an app, or carry on with your apps. |
| Make it an app | Turn a file you have into a Windows or Android app. |
| Aether.Executable in your code | One line in your program that makes it an app. |
| Games | Games made in Game Maker export from the game engine. |

### What you need

| To make | You need |
|---|---|
| Any app from the APPS tab or the App Maker | [Node.js](https://nodejs.org) (`winget install OpenJS.NodeJS.LTS`). Aether's builder runs on it. |
| A Windows app from a web page, an App Maker app or Aether Script | Nothing more: Aether's own runtime is used. |
| An Android app from a web page, an App Maker app or Aether Script | Nothing more: no Android Studio, no SDK. Aether builds and signs the .apk itself. |
| A Windows app from Python | Python. PyInstaller is installed for you the first time. |
| A Windows app from C, C++, Go, Rust, C#, Java or JavaScript | That language's tools (see the table below). |
| An Android app from Python | buildozer, in Linux or WSL (see [Python on Android](#python-on-android)). |

## Make an app from a file

1. Open the **Apps** tab.
2. In **Make it an app**, pick the **File**: an Aether Script program (`.aes`), an App Maker app (`.aeapp`), a web page (`index.html`), or code in Python, C, C++, Go, Rust, C#, Java or JavaScript. **The open file** picks the file you have open, **Choose...** any other.
3. Give it a **Name** (what people see) and an **Icon** (a `.png`; square, 512 x 512 is best). With no icon, Aether draws one from the app's initials in its colours.
4. For Android, pick the **Phone screen**: **Upright** or **Sideways**.
5. For code, tick **Keep a console window** if the program prints text people should see. Window apps (pygame, tkinter...) don't need one.
6. Press **Windows app (.exe)**, **Android app (.apk)**, **Both**, **Web** (a folder that runs in any browser, also on phones), or **Publish**.

The build's progress shows in a log under the card. When it is done, the log says where the files are, with a button to show them. Apps from your files go in an **Apps** folder next to the file.

From any open file, the commands **Build an App (.exe) from This File** and **Build an Android App (.apk) from This File** do the same in the terminal.

### What happens for each kind of file

| From | Windows app | Android app |
|---|---|---|
| Web page (`index.html` and its folder) | Aether's runtime, in a window with your name and icon | A full-screen app with the page inside |
| App Maker app (`.aeapp`) | Opens in a phone-shaped window, in the app's colours | A real phone app |
| Aether Script (`.aes`) | The program, compiled with the files it imports | The same, on the phone |
| Python (`.py`) | PyInstaller makes one `.exe`; the files your code opens are packed in | buildozer (Linux or WSL) |
| C, C++ (`.c`, `.cpp`) | Built with gcc / g++ (or clang) | Not yet |
| Go (`.go`) | `go build` | Not yet |
| Rust (`.rs`) | `cargo build --release` in a Cargo project, else `rustc` | Not yet |
| C# (`.cs`) | `dotnet publish` as one self-contained file (needs a project: `dotnet new console`) | Not yet |
| Java (`.java`) | `javac` and a `.jar`, and an app folder with `jpackage` when the JDK has it | Not yet |
| JavaScript (`.js`) | A single-file Node.js app (Node 20 or newer) | Not yet |

### Tools for code apps

| Language | Install on Windows |
|---|---|
| Python | [python.org](https://www.python.org/downloads/) (tick Add to PATH). For a `.png` icon, also `python -m pip install pillow`. |
| C, C++ | gcc / g++ from [WinLibs](https://winlibs.com) or [MSYS2](https://www.msys2.org) |
| Go | [go.dev/dl](https://go.dev/dl) |
| Rust | [rustup.rs](https://rustup.rs) |
| C# | [.NET SDK](https://dotnet.microsoft.com/download) |
| Java | A JDK, like [Temurin](https://adoptium.net) |
| JavaScript | [Node.js](https://nodejs.org) 20 or newer |

See [Running code](run.md#what-each-language-needs) for the details of each.

### Python apps

The Python builder (aether_exe, which comes with Aether) does more than plain PyInstaller:

- It **finds the files your code opens** (`"assets/player.png"`, `"levels/1.txt"`, a `sounds/` folder) and packs them in, and those paths keep working inside the app with no changes to your code.
- It picks a **window app with no console** when your program uses pygame, tkinter, arcade, raylib, PyQt or PySide, kivy, pyglet, ursina, customtkinter, turtle and the like.
- It turns a `.png` icon into the `.ico` Windows wants.
- It **installs PyInstaller** the first time, keeps the build mess out of your folder, and says in plain words what went wrong.

The finished app is one `.exe` that runs on a PC with no Python.

## Aether.Executable: one line in your code

A program can make itself into an app when you run it. The line does nothing inside the finished app, so it can stay in your code.

**Aether Script:**

```python
Package Aether.Executable

# this program -> a Windows app (.exe) and an Android app (.apk)
Aether.Executable.Compile()
Aether.Executable.Apk()

# or another file, with a name and an icon
Executable.Compile("game.aes", {"name": "My Game", "icon": "icon.png"})
```

`Aether.Executable.Both()` makes both at once.

**Python** (run from Aether):

```python
import Aether.Executable

# this program -> a Windows app (.exe), with the files it opens packed in
Aether.Executable.Compile()

# another file, a name and an icon; an Android app from Python
Aether.Executable.Compile("game.py", name="My Game", icon="icon.png")
Aether.Executable.Apk("game.py")
```

**JavaScript** (Node, run from Aether):

```javascript
const Aether = require('aether');

// this program -> a Windows app (.exe)
Aether.Executable.Compile();

// any file Aether can make an app from
Aether.Executable.Compile('game.py', { name: 'My Game', icon: 'icon.png' });
```

The APPS tab's **Aether.Executable** card shows these with a **Copy** button.

> You can also run the Python builder yourself in the terminal: `python -m aether_exe main.py --name "My Game" --icon icon.png` (add `--console` to keep the console window).

### Python on Android

Android apps from Python are built with **buildozer**, which runs on Linux. On Windows, use WSL:

1. In PowerShell (as administrator): `wsl --install`, then restart.
2. In Ubuntu: `pip install buildozer cython` and `sudo apt install -y openjdk-17-jdk zip unzip autoconf libtool pkg-config zlib1g-dev libncurses-dev cmake libffi-dev libssl-dev`.
3. Run `Aether.Executable.Apk("game.py")` again.

The first build downloads the Android tools and takes a long time; later ones are quicker.

> For a phone app, the App Maker or a web page is much simpler: Aether builds those .apk files itself in seconds.

## The App Maker

The App Maker builds a phone app from parts, with no layout code. Run **App Maker: New App...** (or use the App Maker card in the APPS tab), pick a template, type a name and press **Enter**. The app is saved as a `.aeapp` file in the open folder, or in `Documents\Aether Apps`.

### Templates

| Template | What you get |
|---|---|
| Blank | A title, some text and a button |
| To-do list | Add things, tick them off, swipe them away; it remembers them |
| Tip calculator | The tip and what each person pays (in Aether Script) |
| Notes | A list of notes and a screen to write each one; it keeps them |
| Weather | Type a city: today and the next five days, from Open-Meteo (free, no key) |
| Quiz | Ten questions against the clock, a score screen, and your best score kept (Aether Script) |

### The App Maker's page

- **On the left**: the parts to add, and the list of parts on this screen. Pick one in the list, drag it (or use the arrows) to move it, duplicate or remove it.
- **In the middle**: the app on a phone, drawn the way it will look. Click a part to pick it. The Tabs bar shows its screens.
- **On the right**: the design of the picked part, or of the whole app when nothing is picked (its name, icon, phone screen, colours).
- **Below**: the app's code, in **JavaScript** or **Aether Script**.
- **Ctrl+Z** and **Ctrl+Y** undo and redo, **Ctrl+S** saves.

### Parts

| Part | What it is |
|---|---|
| Title, Text | Words, big or normal. |
| Button | Something to tap. |
| Input | A box to type in: text, long text, number, password or email (phones show the right keyboard). |
| Checkbox, Switch | On or off. |
| Slider | A number by dragging. |
| Choice | Pick one from a list. |
| List | Rows of items; they can be ticked and swiped away. |
| Picture | An image. |
| Drawing | A canvas to draw on from code. |
| Progress bar | How far along something is. |
| Timer | Counts up or down, and calls a function when done. |
| Sound | Plays a sound file. |
| Space, Line | Room between parts, and a dividing line. |
| Screen | Another page of the app. |
| Tabs bar | Buttons at the bottom to move between screens, each with an icon. |

Each part's design has its text, colours, size, how it lines up, and what happens **When tapped** or **When it changes**: type the name of a function in your code.

### The code

Every part has an **id**. In code, `app.get("id")` gives you the part, to read it or change it.

```javascript
// the To-do template, shortened
const list = app.get("todo");
list.items = app.store("todo") || [];      // what was kept last time

// the Add button's "When tapped" is: add
function add() {
  const box = app.get("thing");
  if (!box.text.trim()) return;
  list.add(box.text.trim());
  box.text = "";
  app.store("todo", list.items);           // kept for next time
  app.toast("Added");
}
```

The same in Aether Script:

```python
count = 0

func tapped():
  count += 1
  app.get("label").text = f"Tapped {count} times"
  if count == 10:
    app.toast("Ten taps!")
```

What `app` can do:

| Code | What it does |
|---|---|
| `app.get("id")` | A part, to read or change (`.text`, `.value`, `.items`...). |
| `app.go("screen")` | Show another screen. `app.back()` goes back. |
| `app.screen` | The screen shown now. |
| `app.toast("Saved")` | A short note at the bottom. |
| `await app.ask("Your name?")` | Ask for some words in the app's own box (nothing when Cancel). |
| `app.notify("Title", "Text")` | A notification. |
| `app.store("key", value)` | Remember something, even after the app closes. `app.store("key")` gets it back. |
| `await app.fetch(url)` | JSON (or text) from the internet; it says clearly when there is no internet. |
| `app.share(text)` | The phone's share sheet (or copies it where there is none). |
| `app.copy(text)` | Copy to the clipboard. |
| `app.vibrate(ms)` | A short buzz on phones. |

A Sound part has `.play()` and `.stop()`; a Timer has `.start()`, `.stop()` and `.reset(seconds)`.

### Try it and make it

- **Try it** runs the app in your browser, so you can tap through it.
- **Windows app** makes an `.exe` that opens in a phone-shaped window, in the app's colours.
- **Android app** makes an `.apk`.
- **Publish** puts it on the web (below).

## Install your Android app

1. Copy the `.apk` to your phone (a USB cable, a cloud drive, or email it to yourself).
2. Open it on the phone. Android asks to allow installing from this source (your files app or browser): allow it.
3. Tap **Install**.

Aether signs every app with a key kept for that app, so a newer build installs over the old one and keeps its saved data.

> Google Play needs an app bundle (`.aab`) and its own sign-up. The `.apk` is for installing yourself and sharing directly.

## Publish to the web

An App Maker app (or a game's web export) can go on **GitHub Pages**: a free link anyone can open, on phones too. Publishing again updates it.

1. Press **Publish**.
2. **Connect GitHub**. Aether uses the GitHub CLI's sign-in when you have it (`winget install GitHub.cli`, then `gh auth login`). Otherwise, make a token on GitHub with the **repo** permission (the card has the link) and paste it.
3. Type a repository name. A new name makes a new public repository. One of yours keeps its own files: the app goes on its `gh-pages` branch.
4. Press publish. Aether puts the files on GitHub, turns Pages on, and says the address, like `https://you.github.io/my-app/`.

> The first time, GitHub can take a minute or two before the page shows. Refresh it.

Your token is encrypted by Windows and kept in its own file, never in the settings, and only its last four characters are shown.

## Games

Games made in **Aether Game Maker** export to Windows, Android and the web (with online play) from the game engine's **Export**. See [The game engine](games.md).

## When a build fails

| Message | What to do |
|---|---|
| Making apps needs Node.js | Install Node.js from nodejs.org, then restart Aether. |
| Could not install PyInstaller | Run `python -m pip install pyinstaller` in the terminal and read its error. |
| No C/C++ compiler found | Install gcc / g++ (see the table). |
| Make a project first: dotnet new console | C# apps need a `.csproj`: run that in the file's folder. |
| A JDK is not installed | Install a JDK (adoptium.net). |
| The icon is not a .ico and Pillow is not installed | `python -m pip install pillow`, or use a `.ico`. |
| The app opens and closes at once | Build it with a console to read the error, then fix the code. |
| A file the app needs is missing | Use relative paths (`"assets/x.png"`) in Python, or put the files next to the program. |
