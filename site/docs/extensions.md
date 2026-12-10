# Extensions and the Marketplace

Extensions add things to the Aether apps: themes, pet skins, tools for code, the web and writing, and limit savers for Aether Lab. Most come from the **Aether Marketplace**, a free store of extensions made for Aether. Aether Code also uses the colour themes, snippets and languages of **VS Code extensions**.

## What an extension can add

| It can add | Works in | Runs code? |
|---|---|---|
| **Themes** and theme packs | Aether Code, Game Maker, Aether Lab (and Aether Studio) | No: only colours |
| **Pet skins** for Aether's pets | Aether Code, Game Maker, Aether Lab | No: only colours |
| **Limit savers** for Aether Lab | Aether Lab | No: only numbers and a line of text |
| **Commands, tools, tabs, status bar items, languages, new pets** | Aether Code | Yes: a script (see [Extensions that run a script](#extensions-that-run-a-script)) |
| **Code colours, snippets and languages** from VS Code extensions | Aether Code | No |

An extension that is only data (themes, skins, savers) is safe by design: the apps read its colours and values from its `extension.json` and never run anything from it.

### Limit savers for Aether Lab

AI plans have usage limits. A **limit saver** is a set of values that makes Aether Lab use less: start a fresh session when a conversation gets long (`fresh_at`), send a shorter history (`history`), use a small model for small jobs (`small_model`), and a `note`, a line added to the agent's instructions. An extension lists its savers under the key `savers` in its `extension.json`. Aether Lab only reads these values; it never runs an extension's code. Savers from extensions are **off** until you turn them on. See [Limit savers](lab.md#limit-savers) in the Aether Lab guide.

## Open Extensions

- **Ctrl+Shift+X**, in every app.
- **Ext** in the dock (Aether Code).
- The command palette: **Extensions: the Aether Marketplace, VS Code Themes and Languages**.

Extensions opens in a tab with four views along the top:

| View | What it has |
|---|---|
| **Aether Marketplace** | Extensions made for Aether, free for anyone. |
| **VS Code themes** | Colour themes, snippets and languages from Open VSX, the open store of VS Code extensions. |
| **Installed** | Everything you have, to turn off, update or remove. |
| **Yours** | Extensions you are making. |

## The Aether Marketplace

### Browse

- **Categories** along the top: **Themes**, **Pets**, **Code**, **Web**, **Writing** and **Tools**, each with how many it has.
- **For this app** (for example **For Aether Code**) shows only the extensions that work in the app you are in. **All apps** shows the rest too.
- **Search the Aether Marketplace...** finds extensions by name, description, tags or author.
- **Refresh** loads the list again.

Each extension is a card with its name, its author and version, what it does, and **Works in:** the apps it works in. Theme cards are drawn in the theme's own colours, with a little code window to show what code looks like in it.

| On a card | It means |
|---|---|
| **Aether · Trusted** | Made by the Aether team. |
| **Shared** | Shared by someone from the website. The Aether team did not check it. |
| **Runs a script** | It runs code of its own (see [below](#extensions-that-run-a-script)). |
| **Installed** | You have it. |
| **Update to v...** | A newer version is out. |

You can also look through the Marketplace on the website: [the Marketplace](marketplace.html). Each theme there has a picture of Aether in that theme.

### What is there

| Category | Some of what you find |
|---|---|
| **Themes** | Theme packs (Light, Nature, Neon, Pixel) and single themes: Arctic Night, Blood Moon, Cyber Noir, Deep Sea, Ember, Forest Night, Glacier, Lavender Mist, Matcha, Mint Cream, Neon Tide, Paper, Plum Dusk, Tokyo Rain, and pixel themes like Pixel Amber, Pixel Cherry, Pixel Sunset and Pixel Vapor. |
| **Pets** | Cat Skins, Dog Skins, Fox Skins, Pet Pack (a frog, a penguin and a bunny) and Pet Pack Skins. See [Pets](pets.md#more-pets-and-skins). |
| **Code** | Git Line, JSON Tools, Regex Lab. |
| **Web** | Colour Swatches, HTML Quick. |
| **Writing** | Markdown Tables, Word Count. |
| **Tools** | Focus Timer, Quick Insert, Text Tools. |

### Install one

1. Find the extension and press **Install**.
2. Aether asks first, with what the extension does. For a shared one, it says who shared it and that the Aether team did not check it.
3. Press **Install** again. It is ready at once, with no restart. A note says what it added, for example "New: 4 themes in the theme picker (Ctrl+Alt+T)" or "3 pet skins in Settings > Pets".

| What you installed | Where to find it |
|---|---|
| A theme or theme pack | The theme picker (**Ctrl+Alt+T**) and **Settings > General**, under the extension's name. See [Themes and settings](themes.md). |
| Pet skins | **Settings > Look > Pets > Pet skins**. |
| Limit savers | Aether Lab: **Settings > Limit savers > From extensions**. |

## VS Code themes and languages

Aether Code uses the parts of VS Code extensions that need no VS Code engine to run:

| Part | What Aether does with it |
|---|---|
| **Colour themes** | Colour your **code** in the editor (the window keeps your Aether theme). |
| **Snippets** | Show in the editor's suggestions as you type. |
| **Languages** | New file types, with their comments and brackets. |

1. Open **Extensions > VS Code themes**.
2. Type in **Search Open VSX: themes, snippets, languages...** (for example "dracula", "one dark" or "svelte").
3. Press **Install** on the one you want.
4. Its **Colour themes**, **Snippets** and **Languages** are listed. Press **Use** on a colour theme to colour your code with it (**In use** shows which).

**Back to the Aether theme's code colours** undoes it: code takes the colours of your Aether theme again.

> VS Code extensions that run their own code (debuggers, linters, AI assistants) need VS Code itself, so Aether cannot use those parts. The card says "This extension also runs code, which only VS Code can do." Most small ones can be rewritten as an Aether extension in a few lines: see [Making extensions](API.md#extensions-from-vs-code).

## Installed

The **Installed** view lists every extension you have, from the Marketplace and your own, with its version and author.

| Button | What it does |
|---|---|
| **Update to v...** | Installs the newer version from the Marketplace. Your settings stay. |
| **Turn off** / **Turn on** | Keeps it, but takes away what it adds (its themes leave the picker, its skins leave Settings). Turn it on to bring them back. |
| **Remove** | Deletes it. What it added goes away at once. |

If the theme you are using came from an extension you remove, the app goes back to its first theme.

An extension with a problem says **broken** and what is wrong, so one bad extension never breaks the app.

### Where extensions are kept

| Kind | Folder |
|---|---|
| Aether extensions (Marketplace and yours) | `%APPDATA%\Aether Native\aether-extensions\<id>` |
| VS Code extensions | `%APPDATA%\Aether Native\extensions` |

Aether Code, Game Maker and Studio share these folders, so a theme pack installed in one is in the others too. Aether Lab keeps its own (see [Aether Lab](lab.md#the-marketplace)).

## Extensions that run a script

Some extensions run a script (`main.js`) that uses Aether's API: new commands with shortcuts, status bar items, tabs of their own, language helpers, new pets. These were made for the first Aether, and the new native apps keep them installed. Running them again comes in an update of Aether Code; until then their card says **Runs a script: Aether 2 runs these again in a coming update**. In Game Maker and Studio they say **Runs a script: for Aether only**.

Themes, theme packs and pet skins do not run a script, so they work in every app today.

## Make your own

An Aether extension is a folder with an `extension.json` file (its name, version, the apps it works in, and any themes, skins or savers) and, if it runs code, a `main.js`.

1. Open **Extensions > Yours** and press **New extension**.
2. Type its name (you can change it later in `extension.json`) and press **Make it**. Aether makes a small working example.
3. **Edit** opens it; **Open the folder** opens its folder in File Explorer.
4. After a change, press **Reload all**: everything it added is taken away and it loads again, so you see your change at once.

A theme needs no code at all: see [Make your own theme](themes.md#make-your-own-theme). Everything else is in [Making extensions: the API](API.md): the two files, every part of the API, pets of your own, and examples.

## Share yours

Put your extension on the Marketplace for everyone:

- **Share yours** (in the Marketplace view) opens the publish page on the website, where you can share it from your browser.
- Or send it as a pull request to the Marketplace on GitHub: see [Share your own](https://github.com/Redfire3248/aether-marketplace#share-your-own).

Extensions sent as pull requests are checked by the Aether team before they go in. Extensions shared from the website show as **Shared** until then.

## Safety

- **Data-only extensions are safe.** Themes, pet skins and limit savers are colours and numbers. No app runs anything from them.
- **An extension that runs a script can do what Aether can**: read and change your files and run programs. Aether says so before it installs one. Only install those from people you trust.
- **Trusted** extensions come from the Aether team. **Shared** ones come from other people and were not checked: read what they do, and who made them, first.
- **Your keys are never shared.** API keys are encrypted by Windows for your user, and extensions that only carry data never see anything.
- **Extensions come from Aether's own places**: the Marketplace on GitHub, and the website. VS Code extensions come from Open VSX.
- Found a harmful extension? Report it on the Marketplace's GitHub page, and remove it (**Installed > Remove**).
