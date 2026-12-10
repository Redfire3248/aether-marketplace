# Themes and settings

Every Aether app can look the way you like: dark or light, calm or loud, smooth or pixel. This page covers the themes, then every page of Settings.

## Pick a theme

There are three ways:

- **Ctrl+Alt+T** (or the palette button in the title bar, or **Color Theme...** in the command palette): a list of every theme. Move through it with the **Up** and **Down** keys and the whole window changes as you go, so you see each theme before you pick it. **Enter** keeps it, **Esc** goes back to the one you had. Type to find a theme by name.
- **Settings > General > Color theme**: every theme as a card with its colours. Click one: it changes at once.
- The **theme** item in the status bar opens the same list as **Ctrl+Alt+T**.

Each app remembers its own theme. Aether Code starts in **Aether Night**, Game Maker in **Arcade Night**, and Aether Studio in **Studio Night**, and each app's own theme comes first in its list.

## Theme packs

The themes are grouped by the pack they came with, so similar themes sit together:

| Pack | Themes |
|---|---|
| **Aether** | Aether Night, Nebula, Aurora, Midnight Blue, Deep Space, OLED Black, Steel |
| **Game Maker** | Arcade Night (violet to magenta, like Game Maker's logo) |
| **Studio** | Studio Night (green liquid glass: frosted panels over soft green and teal light, with a bright rim) and Studio Day, its light version |
| **Pixel** | Pixel Arcade, Pixel Game Boy, Pixel NES, Pixel PICO-8, Pixel Dungeon, Pixel Ocean, Pixel Forest, Pixel Lava, Pixel Royal, Pixel 1-Bit, Pixel Candy, Pixel Snow |
| **Neon** | Neon City, Synthwave Sunset, Neon Grid, Cyber Lime |
| **Nature** | Midnight Forest, Matcha, Deep Ocean, Glacier, Arctic Night, Volcano, Ember |
| **Cozy** | Mocha, Twilight Rose, Rose Gold, Royal Velvet |
| **Retro** | CRT Terminal, CRT Amber, Terminal Green |
| **Paper and glass** | Blueprint, Sketchbook, Dark Sketchbook, Frosted Glass, Brutalist |
| **Light** | Daylight, Sakura, Solar Light, Lavender, Mint Fresh, Paper, Peach Cream, Sand Dune, Sky |
| **Shifting colours** | Prism Night, Aurora Drift, Sunrise |
| **Premium** | Obsidian Gold, Porcelain, Midnight Orchid, Opal |

Themes you install from the Marketplace show under the name of the extension they came in (a theme pack keeps its themes together).

### Themes that restyle the whole window

Most themes change colours. Some change the whole look of the window:

| Style | Themes | What changes |
|---|---|---|
| **Pixel** | Every Pixel theme | Square corners, hard shadows, a pixel font, pixel-art icons and file icons, and a pixel logo in Aether Code. |
| **CRT** | CRT Terminal, CRT Amber | Scanlines, a soft vignette and a faint flicker, like an old monitor. |
| **Neon** | Neon Grid | A glowing sky and a moving grid floor behind the window. |
| **Glass** | Frosted Glass | See-through frosted panels over drifting colour clouds. |
| **Liquid glass** | Studio Night, Studio Day | Frosted panels over soft light, with a bright rim. |
| **Blueprint** | Blueprint | White lines on blueprint blue, with a grid. |
| **Sketch** | Sketchbook, Dark Sketchbook | Paper, ink lines and a highlighter. |
| **Brutal** | Brutalist | Thick borders, hard shadows and plain blocks of colour. |

## Light and dark versions

**Every theme has a light and a dark version.** Some themes come in pairs made by hand (Studio Night and Studio Day). For the others, Aether makes the other version itself: it keeps the theme's accent and the hues of its colours, and moves them lighter or darker just as much as is needed for the text to stay easy to read.

A made version is named after its theme, with "(light)" or "(dark)": **Aether Night (light)**, **Sakura (dark)**.

> Styles whose pictures are dark by nature (the neon sky, the CRT tube, frosted glass, the blueprint's white lines) keep their colours in a light version, but not their pictures.

### Easy to read, in every version

Every theme, and every made version, passes a contrast check based on the WCAG AA guidelines: text stands out from every surface it sits on, button text stands out from the accent, and every colour in code stands out from the editor. Aether's tests check this for every theme, so a new theme cannot make text hard to read.

## Colour-changing themes

The themes in **Shifting colours** (and some Premium ones) are alive: their accent moves slowly through a set of colours, so the buttons, the active tab and the highlights change colour over time. The words on accent buttons switch between light and dark to stay readable as the colour moves.

The speed can be changed, or the change turned off so the colour stands still:

| Speed | One trip through the colours |
|---|---|
| Slow | About 90 seconds |
| Normal | About 45 seconds |
| Fast | About 20 seconds |
| Off | The colour stands still |

## May be slow

A few themes draw effects that move all the time, so the window is drawn again many times a second. These themes are marked **May be slow** in the picker, with the reason:

| Style | Why |
|---|---|
| **Neon** (Neon Grid) | Its sky and grid floor move all the time, so the whole window is drawn again every frame. |
| **Glass** (Frosted Glass) | Big soft shadows and drifting colour clouds, drawn again 20 times a second. |
| **CRT** (CRT Terminal, CRT Amber) | Scanlines, a vignette and a flicker over the whole window, drawn again 10 times a second. |

On a fast PC you will not notice. On a laptop on battery, or an older PC, pick another theme, or turn on **Lite mode** (see [Look](#look)). The colour-changing themes are not slow: only the accent changes.

## Premium themes

Premium themes are extra themes made with more care: **Obsidian Gold**, **Porcelain**, **Midnight Orchid** and **Opal** (which also changes colour). They show in their own **Premium** pack, locked, and a licence key unlocks them.

> Premium themes and licence keys are coming. Until then, every other theme is free and complete. Buying a Premium theme will never be needed to use any part of Aether.

## More themes

- **The Aether Marketplace** has theme packs (Light, Nature, Neon, Pixel) and single themes (Blood Moon, Cyber Noir, Tokyo Rain and more). Each one works in Aether Code, Game Maker and Aether Lab. Install one and it is in the theme picker at once. See [Extensions and the Marketplace](extensions.md).
- **VS Code colour themes** from Open VSX change the colours of your **code** (not the window): **Extensions > VS Code themes**. **Back to the Aether theme's code colours** undoes it.
- **Your own theme**: a theme is a small block of colours in an extension. See [Make your own theme](#make-your-own-theme).

### Make your own theme

1. Open **Extensions** (**Ctrl+Shift+X**) > **Yours** > **New extension**, and give it a name.
2. In its `extension.json`, add a `themes` list. Each theme has an `id`, a `name`, `dark` (true or false), the window's colours (`ui`) and the code's colours (`syntax`):

```json
"themes": [
  {
    "id": "my-sunset",
    "name": "My Sunset",
    "dark": true,
    "ui": { "bg": "#1a0f1f", "panel": "#211427", "editor": "#1d1123", "accent": "#ff7a59", "accent2": "#ffd166", "text": "#f6e7ff" },
    "syntax": { "keyword": "#ff7a59", "string": "#ffd166", "comment": "#7a5f86", "fn": "#9ad1ff" }
  }
]
```

3. Press **Reload all**. Your theme is in the picker.

Any colour you leave out comes from Aether Night (or Daylight for a light theme). The window's colours are `bg`, `panel`, `editor`, `elevated`, `hover`, `border`, `text`, `muted`, `faint`, `accent`, `accent2`, `accentText`, `danger`, `warn` and `ok`. The code's colours include `keyword`, `string`, `number`, `comment`, `fn`, `type`, `variable`, `operator`, `tag`, `attr`, `regexp` and `constant`. See [Making extensions](API.md#aether-themes) for everything, and share your theme on the Marketplace when it is ready.

> Make sure your text is easy to read: text on its background should be at least 4.5 times brighter or darker (a contrast ratio of 4.5:1). Free contrast checkers on the web tell you the ratio of two colours.

## Settings

Open Settings with the **gear** in the title bar, **Ctrl+,**, or **Open Settings** in the command palette. It opens in a tab.

- On the left: the **sections**, and a **Search settings** box. Type a word (like "tab", "wrap" or "pet") and only the settings that match stay; the rest hide.
- On the right: the settings, in **cards** of rows. Each row has an icon, its name, a short line under it, and its control on the right: a **switch** (on or off), a **slider** (a number; it often has a button to go back to the normal value), or **joined buttons** for a few choices. Point at a row to read more about it.

Every change works at once and is saved by itself.

The sections, in order: **General**, **Fonts & size**, **Look**, **Editor**, **Formatting**, **Productivity**, **Terminal**, **About** and **AI**.

### General

**Size**

| Setting | What it does |
|---|---|
| **Interface size** | Everything bigger or smaller, 60% to 200%. **Ctrl+=** and **Ctrl+-** change it too; **Ctrl+0** goes back to 100%. |
| **Density** | How close rows sit: **Comfortable**, or **Compact** (shorter rows; their notes show when you point at them). |

**Motion**

| Setting | What it does |
|---|---|
| **Motion** | **Full**, **Reduced** (every animation shorter) or **Off** (no animations; pets sit still). The command **Motion: Full, Reduced or Off** switches it too. |
| **Animation speed** | Slower or faster than usual: 0.5x to 2x. |

**Color theme**: every theme as a card. See [Pick a theme](#pick-a-theme).

### Fonts & size

| Setting | What it does |
|---|---|
| **Editor font size** | The size of code and the terminal, 9 to 28 points (14 to start). The commands **Increase Editor Font Size** and **Decrease Editor Font Size** change it too. |

The window's own font comes with the theme: the pixel and CRT themes use a pixel font, the sketch themes a handwritten one (Ink Free), the others Windows' Segoe UI. Code uses JetBrains Mono.

### Look

**Speed**

| Setting | What it does |
|---|---|
| **Lite mode** | Faster on slower PCs: no animations, minimap, language servers, TODO marks or sticky lines. Off again brings them all back as they were. The command **Toggle Lite Mode** switches it too. |

**Layout**

| Setting | What it does |
|---|---|
| **Start screen** | What shows when no file is open: **Full**, **Minimal**, **Logo** or **Empty**. The command **Customize Start Screen** picks its cards. |
| **Dock labels** | Names under the dock's icons. |
| **Show my level** | Your level and streak in the status bar. |
| **Achievement notes** | A note when you unlock an achievement or reach a level. |

**Pets**: whether pets visit, how often, which ones, and their skins. See [Pets](pets.md#settings).

### Editor

**Editing**

| Setting | What it does |
|---|---|
| **Word wrap** | Long lines go on to the next row. **Alt+Z** turns it on and off. |
| **Minimap** | The whole file, small, on the right. Click or drag it to move through the file. |
| **Sticky scroll** | The first lines of the blocks you are scrolled into stay at the top. |
| **Highlight TODO notes** | TODO, FIXME, HACK and NOTE stand out in your code. |
| **Language servers** | Problems as you type (Python, Rust, C, C++, Lua, Go and more), from the language's own checker. See [The code editor](editor.md#language-smarts-the-language-servers). |
| **Auto save** | Saves files a second after you stop typing. On to start with in Game Maker. |
| **Ask before deleting** | Asks before a file or folder is deleted. Ctrl+Z in the file list brings it back either way. |

**Tabs**

| Setting | What it does |
|---|---|
| **Tab size** | **Normal**, **Compact**, or **Fit** (tabs shrink so they all stay in view). |
| **Most open tabs** | **No limit**, or a number: past it, the tab you used least recently closes (never a pinned or unsaved one). |
| **Colour tabs by file type** | A coloured line under each tab: yellow for JavaScript, blue for TypeScript, and so on. |

**Keys**: **Keyboard shortcuts > Edit** opens the shortcuts page. See [Keyboard shortcuts](shortcuts.md#change-a-shortcut).

### Formatting

**Formatting**

| Setting | What it does |
|---|---|
| **Auto-format** | When Aether rearranges your code to match your style: **Off**, **On save**, **Save + paste**, or **Typing**. **Shift+Alt+F** formats at any time. |
| **Style presets** | Start from a popular style, then change anything below: **Prettier**, **Standard**, **Airbnb**, **Google**, **Wide & roomy** or **Tabs**. |
| **Use the project's style** | The project's own style files (`.prettierrc`, `.editorconfig`) win over these settings. |

**Style**

| Setting | Choices |
|---|---|
| **Indent size** | 1 to 8 spaces (2 to start) |
| **Indent with** | Spaces or Tabs |
| **Line width** | Longer lines are broken in two (80 to start) |
| **Quotes** | 'single' or "double" |
| **Semicolons** | Always or Never (JavaScript and TypeScript) |
| **Trailing commas** | Everywhere, Arrays and objects, or Never |
| **Arrow functions** | `(x) => x` or `x => x` |
| **Object braces** | `{ a: 1 }` or `{a: 1}` |
| **Object keys** | Quotes When needed, Consistent, or As written |
| **Line endings** | LF, CRLF (Windows), or Keep |
| **Blank lines in a row** | The most the tidy pass keeps, 0 to 3 |
| **Python formatter** | Automatic (Ruff, then Black, then autopep8), Ruff, Black, autopep8, or Tidy only |

**On this PC**: the formatters Aether found. Prettier comes with Aether (it needs Node.js) and formats JavaScript, TypeScript, CSS, HTML, JSON, Markdown and YAML. Ruff, Black, autopep8, gofmt, rustfmt, clang-format, StyLua and shfmt are used when they are installed. **Install Ruff** installs the Python formatter for you.

More in [The code editor](editor.md#formatting).

### Snippets

A snippet is a piece of code you type often, behind a short word. Type the word (its **prefix**) in the editor, pick it from the list, and press **Tab** or **Enter**: the whole piece goes in.

**Settings > Formatting > Snippets** lists yours. Each snippet has four fields:

| Field | What it is |
|---|---|
| **Prefix** | The word you type, like `clg`. |
| **Name** | What the list shows next to it, like "console.log". |
| **Languages** | Where it works: language ids like `javascript, typescript` or `python`, or `*` for every language. |
| **Body** | The code that goes in. |

In the body:

| You write | It means |
|---|---|
| `$1`, `$2`, ... | Places the cursor jumps to with **Tab**, in that order. |
| `${1:name}` | A place with a word already in it (selected, so you can type over it). |
| `$0` | Where the cursor ends. |

For example, this body makes an arrow function and puts the cursor on its name, then its parameters, then inside:

```text
const ${1:name} = (${2}) => {
	$0
};
```

- **Add snippet** adds an empty one at the end.
- The **trash** button deletes a snippet. **Undo** brings it back for a few seconds after.
- **Restore examples** brings back the examples you deleted. Aether starts with a few: `clg` (console.log), `afn` (an arrow function), `trycatch`, `main` (Python's "run when executed directly") and `html5` (an HTML page skeleton).

The command **Edit My Snippets** opens this page. More in [The code editor](editor.md#snippets).

### Productivity

**Focus timer** (the timer in the status bar)

| Setting | What it does |
|---|---|
| **Focus length** | The minutes of a focus session (25 to start). |
| **Break length** | The minutes of the break after each session (5 to start). |

**Web**

| Setting | What it does |
|---|---|
| **Search engine** | For **Search the Web**: **DuckDuckGo**, **Google** or **Bing**. |

### Terminal

**Runs**

| Setting | What it does |
|---|---|
| **How runs show** | What the terminal shows before a program's output when you press F5: **Full** (the prompt and the command), **Short** (`>>>` and the file) or **Plain** (only the output). |
| **Clear before each run** | Every run starts on an empty terminal. |
| **Colour the output** | A run's numbers, text in quotes and True / False show in colour. |
| **Terminal panel** | The panel under the editor (**Ctrl+J** opens and closes it). |

See [The terminal](terminal.md).

### About

| Item | What it does |
|---|---|
| The app's name and **Version** | What you have. |
| **Updates > Check now** | Looks on GitHub for a newer version now. |
| **Look for updates** | Quietly, when the app opens. It says something only when there is a newer version. |
| **Install updates by itself** | Every 4 hours it looks; a new version is downloaded, checked and installed quietly, and starts the next time you open the app (or press **Restart now**). |
| **Settings file > Show** | Opens the folder with this app's `settings.json`. |

See [Install and update](install.md#updates).

### AI

| Setting | What it does |
|---|---|
| **AI model** | What the chat and autocomplete use: models on this PC (Ollama, LM Studio, your server) and cloud models with your key. |
| **Look for models** | **Look again** asks Ollama, LM Studio and your server again, after you install a model. |
| **AI autocomplete** | Grey suggestions as you type; **Tab** takes one. |
| **Your model server** | The address of a server that speaks the OpenAI way, like `http://localhost:8080/v1`. |
| **Cloud models** | Claude, OpenAI, Gemini and more, with your own key. **Keys** adds or removes them. |

Keys are kept **encrypted by Windows** for your user, never in the settings. See [AI](ai.md).

## Export and import settings

To keep a copy of your settings, or bring them to another PC:

- **Export Settings to a File (without API keys)** (command palette) saves `aether-settings.json` wherever you choose.
- **Import Settings from a File** loads one. Aether checks that it really is an Aether settings file first.

API keys, tokens and passwords are **never** in the export: they are encrypted for your Windows user and stay on this PC. Add them again on the new PC. See [Install and update](install.md#move-your-settings-to-another-pc).

## File icons

Every kind of file has its own icon in the file list and on tabs, and code files show their language's logo (pixelated in pixel themes).

To use your own:

1. Run **Open Custom File-Icons Folder**. It opens `%APPDATA%\Aether Native\file-icons`.
2. Put PNG, SVG or WebP pictures in it, named after a file ending (`py.png`, `rs.svg`), a whole file name (`package.json.png`), or `folder.png` and `folder-open.png` for folders.
3. Run **Reload File Icons**.

Your icons win over Aether's own.

## Keyboard and screen readers

- The part of the window you are in has an outline in the accent colour.
- The dock, the tabs and the file list work with the arrow keys; **Ctrl+F6** moves between the parts of the window.
- **Motion: Off** stops every animation and makes the pets sit still.
- **Interface size** up to 200% makes everything bigger; every theme keeps text easy to read.
