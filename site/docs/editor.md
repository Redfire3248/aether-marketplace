# The code editor

Aether Code has a code editor of its own. It is drawn by the app itself (no web page inside), so it opens big files at once and types as fast in a 10,000-line file as in a short one. This guide goes through everything it does: colours, cursors, finding, moving around, folding, the language smarts, formatting, and the small things that save time.

> Every key in this guide can be changed. Open **Keyboard Shortcuts** (**Ctrl+Alt+K**), click a command and press the new keys. See [Keyboard shortcuts](shortcuts.md).

## Opening and making files

- **Ctrl+O** opens a file; **Ctrl+Alt+O** opens a folder (see [Files, search and Git](files.md)).
- **Ctrl+N** opens **Create something new**: type a name, and the box shows the file's icon and language as you type. Pick the folder it goes in (click it to change), tick **Start from template**, or click one of the cards (web page, stylesheet, JavaScript, TypeScript, React component, Python script, Markdown note, JSON, Aether Script, Lua module, C, C++, Rust and more). One click makes the file. A preview shows what the file starts with.
- **Ctrl+Alt+N** opens a scratch file. It has no name and is never saved unless you choose to.
- **Ctrl+W** closes the tab, **Ctrl+Shift+T** opens the last closed tab again.

### New-file templates

A new file starts from the template for its extension, with these filled in for you:

| In the template | Becomes |
|---|---|
| `${name}` | the file name without its extension (`player`) |
| `${Name}` | the same with a capital (`Player`) |
| `${date}` | today's date |
| `${year}` | this year |
| `${author}` | your name (set it in Edit New-File Templates) |
| `${cursor}` | where the cursor starts |

The command **Edit New-File Templates** shows the extensions on the left and the template on the right. You can change any of them, **Add extension**, **Reset to built-in**, or turn templates off with **Use templates for new files**.

## Languages and syntax colours

Aether picks the language from the file's extension, and colours the code with the theme's colours: keywords, strings, numbers, comments, functions, types and so on. Comments are in italics and declarations in bold in the code font (JetBrains Mono).

Languages with colours out of the box include:

| Group | Languages |
|---|---|
| Web | HTML, CSS, JavaScript, TypeScript, JSX and TSX, JSON, XML, YAML, Markdown |
| Scripting | Python, Lua, Ruby, Perl, PHP, R, shell scripts, batch files, PowerShell (with an extension) |
| Compiled | C, C++, C#, Java, Go, Rust, D, Objective-C, Scala, Haskell, OCaml, Erlang, Pascal |
| Other | SQL, LaTeX, Makefile, Diff, Graphviz, Clojure, Lisp, Groovy, Tcl, regular expressions |
| Aether | Aether Script (`.aes`) has its own colours; Aether's own files (`.aether`, `.scene`, `.prefab`, `.apx`, `.sfx`, `.song`, `.gui`, `.aeapp`) show as JSON; Arduino sketches (`.ino`) as C++ |

For more languages, install a VS Code language or theme extension from the Marketplace (**Ctrl+Shift+X**). Aether uses the file types, comment keys, snippets and colour themes those extensions bring. See [Extensions](extensions.md).

### Change the language of a file

Press **Ctrl+Alt+M** (**Change Language Mode**), or click the language name in the status bar. Pick a language from the list, or **From the file name** to go back. This is handy for a file with no extension, or one with an odd one.

## Typing helps

- **Brackets and quotes close themselves.** Type `(` and you get `()`. Typing the closing one when it is already there just steps over it.
- **Enter keeps the indent**, and goes one step in after a line that opens a block (`{`, `:` in Python).
- **Tab** indents to the next stop; **Shift+Tab** takes one step out. With several lines selected, both work on every line.
- **Ctrl+]** and **Ctrl+[** also indent and outdent the lines.
- **Backspace** in the spaces at the start of a line takes away a whole indent step at once.
- The indent (spaces or tabs, and how many) is read from the file. Click it in the status bar (**Spaces: 4**) or use **Change Indentation** to pick 2, 4 or 8 spaces, or tabs, or to convert the whole file.

## Editing keys

| Keys | What they do |
|---|---|
| **Ctrl+Z** / **Ctrl+Y** (or **Ctrl+Shift+Z**) | Undo and redo. Each file has its own history; letters typed together undo together. |
| **Ctrl+X**, **Ctrl+C**, **Ctrl+V** | Cut, copy, paste. With nothing selected, cut and copy take the whole line. |
| **Ctrl+/** | Comment the line (or every selected line) out, or back in. |
| **Alt+Up** / **Alt+Down** | Move the line (or the selected lines) up or down. |
| **Shift+Alt+Up** / **Shift+Alt+Down** | Copy the line above or below. |
| **Ctrl+Shift+K** or **Shift+Delete** | Delete the line. |
| **Ctrl+Enter** | A new line below, wherever the cursor is. |
| **Ctrl+Shift+Enter** | A new line above. |
| **Ctrl+L** | Select the line; again to add the next line. |
| **Ctrl+A** | Select everything. |
| **Ctrl+Up** / **Ctrl+Down** | Scroll without moving the cursor. |
| **Home** | First to the line's text, then (again) to the very start. |
| **Ctrl+Home** / **Ctrl+End** | The start or end of the file. |

The **Edit** commands in the palette (**Ctrl+Shift+P**) also have:

- **Transform to Uppercase** and **Transform to Lowercase**
- **Sort Lines Ascending**
- **Trim Trailing Whitespace** (spaces at line ends)
- **Toggle Line Endings (LF / CRLF)**

## Many cursors

Type in several places at once. Every cursor types, deletes, moves, takes Enter and Tab, and one **Ctrl+Z** undoes the change at all of them.

| How | What you get |
|---|---|
| **Alt+click** | A cursor more where you click (Alt+click it again to take it away). |
| **Ctrl+Alt+Up** / **Ctrl+Alt+Down** | A cursor more on the line above or below. |
| **Ctrl+D** | The word under the cursor; press again to add its next match too. |
| **Ctrl+Shift+L** | Every match of the selection at once (**Select All Occurrences**). |
| **Esc** | Back to one cursor. |

Copy with three cursors and paste with three cursors: each gets its own line.

### Column select

Hold **Shift+Alt** and drag. You get a box: a cursor on every line between where you pressed and where the pointer is, each with its part of the line selected. A short line gets a cursor at its end. Type, and every line changes.

> Column select is the quickest way to add the same thing to the start of many lines, or to take a column out of a table.

## Find and replace

**Ctrl+F** opens the find bar over the editor; **Ctrl+H** opens it with Replace.

- Type to find. Matches are marked in the code and on the scrollbar, and the bar says where you are ("3 of 12").
- **Enter** goes to the next match, **Shift+Enter** to the one before.
- **Match case**, **Whole word** and **Regular expression** switch on and off in the bar. A regular expression that is not right says why, in red.
- **Replace** changes this match; **Replace all** changes every one as one undo step.
- With a regular expression, `$1`, `$2` in the replacement put back what the groups caught.

```text
Find:     (\w+)\s*=\s*(\w+)
Replace:  $2 = $1
```

To search every file in the folder, use **Ctrl+Shift+F** (see [Files, search and Git](files.md#search-every-file)).

## Moving around

| Keys | Where it takes you |
|---|---|
| **Ctrl+G** | A line: type its number (the status bar's **Ln, Col** does this too). |
| **Ctrl+P** | A file in the folder, by name. |
| **Ctrl+Shift+O** | A function, class, struct or method in this file (**Go to Symbol**). |
| **F12** or **Ctrl+click** | Where the name under the cursor is made (**Go to Definition**), in this file or another. |
| **Ctrl+F12** | **Go to Implementations** (where an interface or method is made real). |
| **Shift+F12** | **Find All References**: every place it is used, in a list to pick from. |
| **Ctrl+Tab** / **Ctrl+Shift+Tab** | The next or previous tab. |
| **Ctrl+Alt+W** | All open tabs, the latest first. |

The **Outline** button in the dock shows the open file's classes, functions and the like as a tree (headings in Markdown, selectors in CSS). The one the cursor is in is lit; click any to go there.

## Folding

Fold a block away to see the shape of the code.

- Hover near the line numbers: an arrow shows on each line that starts a block. Click it to fold or unfold.
- **Ctrl+Shift+[** folds the block the cursor is in; **Ctrl+Shift+]** unfolds it.
- **Fold All** and **Unfold All** are in the palette.
- A folded block shows a small pill after its first line. Moving the cursor into it opens it.

Folding follows the indentation of the code, so it works in every language. Folds move with the code as you edit above them.

## Seeing the shape of the code

- **Indent guides**: thin lines show each indent step, so you can see which lines belong together.
- **Bracket pairs**: with the cursor next to a bracket, it and its partner are marked.
- **The word under the cursor** is marked wherever else it shows on screen.
- **The current line** has a soft highlight.
- **Sticky scroll**: the first lines of the blocks you are scrolled into (the `class`, the `def`, the `if`) stay at the top of the editor. Click one to go to it. Turn it on or off with **Toggle Sticky Scroll** or in **Settings > Editor**.
- **The minimap**: the whole file, small, on the right. Click or drag it to move through the file. **Toggle Minimap**, or **Settings > Editor**.
- **The scrollbar** marks the cursor and the find matches.
- **Word wrap**: **Alt+Z**, or the wrap button at the right of the tab bar. Long lines go on in the next row instead of off the side.
- **Zen mode**: **Ctrl+Alt+Z** shows only the code. **Esc** leaves it.
- **Font size**: **Settings > Fonts & size**, or the commands **Increase / Decrease Editor Font Size**. **Ctrl+=** and **Ctrl+-** make the whole window bigger or smaller, **Ctrl+0** puts it back.

## Split view

**Ctrl+\\** puts the open tab beside the one you are in; press it again in that pane to close it. You can have up to four panes: the palette has **Split: Open Active Tab on the Left / on the Right / Above / Below**, **Split: Four Panes (2x2)** and **Split: Close All Panes**.

- Drag a tab onto a side of the editor to open it there, or onto a pane to show it in that pane.
- Drag the line between panes to resize them.
- **Ctrl+Alt+Shift+arrows** move the pane you are in.
- The panes and their sizes come back the next time you open Aether.

## Language smarts: the language servers

A **language server** is a helper program made for one language. It reads your code and gives Aether completions, errors, hover notes, go to definition, rename and more. Aether starts the right one for each file you open, and stops it when you close Aether.

### What you get

- **Completions**: a list under the cursor as you type a name, after a `.` or the language's other trigger characters. **Ctrl+Space** asks for it. Use the arrows to pick, **Enter** or **Tab** to put it in, **Esc** to close. Each item shows its kind (function, variable, class...) and a short detail.
- **Signature help**: typing `(` or `,` in a call shows the function's parameters above the cursor, with the one you are typing in the accent colour. **Ctrl+Shift+Space** shows it again.
- **Hover**: rest the pointer on a name for a moment, and the server's note (its type, its docs) shows beside it.
- **Problems**: errors and warnings get a wavy line in the code; hover it to read what is wrong. They are also listed in the **Problems** tab under the editor (**Ctrl+Shift+M**), grouped by file. Click one to go there. The count shows on the tab and in the status bar.
- **Go to Definition** (**F12**, **Ctrl+click**), **Go to Type Definition**, **Go to Implementations** (**Ctrl+F12**) and **Find All References** (**Shift+F12**).
- **Rename Symbol** (**Shift+F2**): a new name everywhere the server says the thing is used, in open files and in files that are not open. **Ctrl+Z** undoes it in an open file.
- **Quick Fix** (**Ctrl+.**): fixes the server offers for the problem on this line, like adding a missing import.
- **Refactor** (**Ctrl+Shift+R**) and **Source Action**: changes the server offers for the selection, like pulling code out into a function or sorting imports.

### Servers for each language

| Language | Server | How to get it on Windows |
|---|---|---|
| Python | Pyright | Aether's own copy (the one the earlier Aether set up). It needs [Node.js](https://nodejs.org). If Aether says Pyright was not found, the one-click install is coming. |
| C, C++, Arduino | clangd | `winget install LLVM.LLVM` (clangd comes with LLVM), then restart Aether. |
| Rust | rust-analyzer | `rustup component add rust-analyzer` |
| Go | gopls | `go install golang.org/x/tools/gopls@latest` (Aether finds it in `%USERPROFILE%\go\bin`) |
| C# | csharp-ls | `dotnet tool install --global csharp-ls` (Aether finds it in `%USERPROFILE%\.dotnet\tools`) |
| Lua | Lua Language Server | Download the Windows zip from [LuaLS releases](https://github.com/LuaLS/lua-language-server/releases) and put its `bin` folder on PATH. |
| Ruby | Solargraph | `gem install solargraph` |
| Java | Eclipse JDT LS | Install `jdtls` and put it on PATH. |
| Kotlin | Kotlin Language Server | Put `kotlin-language-server` on PATH. |
| Swift | SourceKit-LSP | Comes with the Swift toolchain. |
| Zig | ZLS | Put `zls.exe` on PATH. |
| Dart | Dart | Comes with the Dart SDK. |
| Shell scripts | Bash Language Server | See the npm servers below. |
| PHP | Intelephense | See the npm servers below. |
| YAML | YAML Language Server | See the npm servers below. |
| TOML | Taplo | See the npm servers below. |

**The npm servers** (Bash, PHP, YAML, TOML) live in Aether's own folder. With Node.js installed, run this once in the terminal, then use **Restart Language Servers**:

```powershell
npm install --prefix "$env:APPDATA\Aether\lsp\npm" bash-language-server intelephense yaml-language-server @taplo/cli
```

> A server you install while Aether is open is found after **Restart Language Servers** (or the next time Aether opens). If a server is missing, the **Language Server Options** command says so.

### Turning servers off

- **Settings > Editor > Language servers** turns them all off or on.
- **Language Server Options** (a command) restarts the open file's server, or turns just that one off or on.
- **Lite mode** (**Settings > Look**, or **Toggle Lite Mode**) turns the servers off along with animations, the minimap, TODO marks and sticky scroll, for slower PCs. Turning it off brings them all back.

> One-click install of servers from inside Aether Code is coming. Until then, use the commands in the table.

## Snippets

A snippet is a short word that turns into a piece of code. Type its prefix, pick it from the list (**Tab** or **Enter**), and the code goes in with the line's indentation.

Make your own in **Settings > Productivity > Your snippets** (or the command **Edit My Snippets**). Each snippet has:

- **Prefix**: what you type,
- **Name**: what the list shows for it,
- **Languages**: the languages it is for (`javascript, typescript`... or `*` for all),
- **Body**: the code.

In the body, `$1`, `$2` are places **Tab** jumps to in order, `${1:name}` is a place with a word already in it, and `$0` is where the cursor ends. What you type in one place also changes the same place further on.

```text
prefix:  fori
body:    for (let ${1:i} = 0; $1 < ${2:count}; $1++) {
           $0
         }
```

**Add snippet** makes a new one. Deleted one by mistake? **Undo** shows for a few seconds after. **Restore examples** brings back the snippets Aether started with. Snippets from VS Code extensions you install join the list too.

### Code templates

Code templates are bigger pieces you keep and reuse:

- **Insert Code Template** (or type `/templates` or `/tpl` in a file) shows your templates in a grid, this file's language first. Click one, or pick it and press **Enter**.
- **Save Selection as Template** keeps the selected code (without its shared indentation) with a title and its kind of code.
- **Code Templates** lets you change or delete them.

## Formatting

Formatting tidies the code to one style: the indent, spaces, quotes, line breaks.

- **Shift+Alt+F** (**Format Document**) formats the whole file.
- **Format Selection** formats only the selected part.
- The status bar says what formats the file; click it to format.
- Only the part that changed is replaced, so it is one undo step and the cursor stays where it was.

### Which formatter runs

| Language | Formatter |
|---|---|
| JavaScript, TypeScript, CSS, HTML, JSON, Markdown, YAML, GraphQL | Prettier (comes with Aether; it needs Node.js) |
| Python | Ruff, else Black, else autopep8 (the first one installed; **Install Ruff** sets it up) |
| Go | gofmt (comes with Go) |
| Rust | rustfmt (comes with Rust: `rustup component add rustfmt`) |
| C, C++ | clang-format (comes with LLVM) |
| Lua | StyLua |
| Shell scripts | shfmt |
| Everything else | Aether's tidy pass (spaces at line ends, blank lines in a row, the last line) |

**Settings > Formatting > Formatters on this PC** lists the ones it found. If Python has none, **Install Ruff for Python** runs `python -m pip install ruff` in the terminal for you.

### When it formats

**Settings > Formatting > Auto-format** (or the command **Toggle Auto-Format**):

| Choice | When |
|---|---|
| Off | Only when you press Shift+Alt+F. |
| On save | Every time you save (the normal choice). |
| Save and paste | When you save and when you paste. |
| While typing | After a short pause in typing. |

### Your style

**Settings > Formatting** (or the command **Formatting Settings**) has:

- **Style presets**: Prettier, Standard, Airbnb, Google, Wide & roomy and Tabs. Pick one, then change anything below it.
- **Indent size** (2, 3, 4, 8) and **Indent with** (spaces or tabs).
- **Line width**: longer lines are broken in two.
- **Quotes**, **Semicolons**, **Trailing commas**, **Arrow functions**, **Object braces**, **Object keys** (for JavaScript and TypeScript).
- **Line endings**: LF, CRLF or keep what the file has.
- **Blank lines in a row**: the most the tidy pass keeps.
- **Python formatter**: Automatic, Ruff, Black, autopep8 or Tidy only.
- **Use the project's style**: when on, a project's own `.prettierrc` and `.editorconfig` win over these settings, so you match the project you work in.

## The right-click menu

Right-click in the code for a menu with icons and keys. What it shows depends on the file and its language server:

- **Go to**: Go to Definition, Go to Type Definition, Go to Implementations, Go to References, Go to Symbol.
- **Aether AI**: Explain, Edit with Instruction, Refactor, Add Docs, Find Bugs (see [AI](ai.md)).
- **Change**: Rename Symbol, Change All Occurrences, Format Document (or Format Selection), Refactor, Source Action, Quick Fix.
- **With a selection**: Search Selection on GitHub, Search Selection on the Web.
- **Clipboard**: Cut, Copy, Paste, Save Selection as Template, Insert Code Template.
- **More**: Toggle Line Comment, Command Palette.

Use the arrows and **Enter** to pick with the keyboard; **Esc** closes it.

## The tab bar's buttons

At the right end of the tab bar, for the open file:

| Button | What it does |
|---|---|
| Run | Runs the file (**F5**). While it runs, it turns into **Stop**. |
| Live Run | Runs the file again on every change (**Ctrl+Alt+F5**). |
| All tabs | The list of open tabs (**Ctrl+Alt+W**). |
| Live preview | Markdown, HTML, SVG and CSV drawn beside the code (**Ctrl+Shift+V**). |
| Explain with AI | Asks the AI what this code does. |
| Word wrap | Long lines on or off (**Alt+Z**). |

Each button only shows when it can do something for the file. See [Running code](run.md).

## TODO notes

`TODO`, `FIXME`, `BUG`, `HACK`, `XXX` and `NOTE` (in capitals, as whole words) stand out in their own colours in the code.

```python
# TODO: load the level from a file
# FIXME: the player falls through thin floors
```

- The **TODOs** button in the dock lists every one in the open folder, by file, with a coloured chip for each tag and its count. Click a chip to see only those, and **Scan again** to read the folder again. The dock button shows how many TODO, FIXME and BUG notes there are.
- **Settings > Editor > Highlight TODO notes** turns the colours in the code off or on.

## Auto save and files changed outside

- **Settings > Editor > Auto save** saves a file one second after you stop typing.
- Without it, a dot on the tab shows unsaved changes. **Ctrl+S** saves, **Ctrl+Alt+S** saves all. Closing a tab or Aether with unsaved changes asks first.
- **Revert File** (a command) goes back to what is on disk, as an undo step.
- **Files changed by other programs**: while Aether is in front, it checks the open files every few seconds. If another program (Git, a formatter, another editor) changed one and you have no unsaved changes in it, Aether loads the new text. Only the part that changed is replaced, so the cursor stays and **Ctrl+Z** can go back. If you do have unsaved changes, Aether tells you once and keeps yours.

## Settings for the editor

**Settings > Editor** (open Settings with **Ctrl+,** or the gear in the title bar):

| Setting | What it does |
|---|---|
| Word wrap | Long lines go on in the next row. |
| Minimap | The file in small on the right. |
| Sticky scroll | The block lines stay at the top. |
| Auto save | Save a second after you stop typing. |
| Language servers | Completions, problems and the rest. |
| Highlight TODO notes | TODO, FIXME and the like in colour. |
| Tab size | Normal, Compact, or Fit to width (tabs shrink so all stay in view). |
| Colour tabs by file type | A thin line in the file's colour under each tab. |
| Most open tabs | When you open more, the tab you used least long ago closes (never a pinned or unsaved one). |
| Ask before deleting | Ask before a file or folder is deleted. |
| Keyboard shortcuts | Opens the shortcuts page. |
