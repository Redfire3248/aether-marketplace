# The terminal

The panel under the editor holds a real terminal, plus the **Problems** and **Debug** tabs. It runs PowerShell, shows colours and full-screen programs, keeps 10,000 lines you can scroll back through, and is where your programs run when you press F5.

## Open and close it

- **Ctrl+`** (the key under Esc) or **Ctrl+J** opens and closes the panel. When it opens, the terminal has the keyboard.
- **Focus Terminal** (a command) opens it and puts the cursor in it.
- Click the terminal to type in it; click the code to go back. The part of the window you are in wears the accent outline.
- **Ctrl+F6** and **Ctrl+Shift+F6** move between the parts of the window (files, editor, panel) with the keyboard.

### Its size

- Drag the line between the editor and the panel to make it taller or shorter.
- **Make it tall** (the button over the panel) fills the editor's space; press it again to go back.
- **Close the panel** (the **x**) hides it. **Settings > Terminal > Terminal panel** keeps it open or closed when Aether starts.

## The shell

The terminal runs **PowerShell 7** when it is on your PC, otherwise **Windows PowerShell**, the one that comes with Windows. It starts in the open folder.

> PowerShell 7 is faster and nicer than the old one. Install it with `winget install Microsoft.PowerShell`, then restart Aether.

### Other shells

You can start another shell inside it. Type its name and press **Enter**; type `exit` to come back to PowerShell.

| Type | You get |
|---|---|
| `cmd` | The Command Prompt (good for `.bat` habits) |
| `bash` | Git Bash, when [Git for Windows](https://git-scm.com) is installed and on PATH |
| `wsl` | Linux, when WSL is installed (`wsl --install`) |
| `python` | Python's own prompt (`exit()` leaves it) |
| `node` | Node's own prompt (**Ctrl+D** or `.exit` leaves it) |

> Choosing the shell in Settings, and several terminals side by side, are coming. For now there is one terminal, and you start other shells inside it.

### When the shell ends

If you type `exit` in PowerShell, the terminal says the shell ended. Press **Enter** in it to start a new one.

## Typing in it

It works the way Windows Terminal does:

| Keys | What they do |
|---|---|
| **Up** / **Down** | The commands you typed before (PowerShell's history). |
| **Tab** | Finish a file name, folder or command. Press again for the next match. |
| **Ctrl+C** | Copy, when text is selected. With nothing selected, stop the running program. |
| **Ctrl+V** | Paste. Long pastes go in as one block when the program asks for that. |
| **Ctrl+X** | Stops the running program too. |
| **Left** / **Right**, **Home** / **End** | Move in the line you are typing. |
| **Ctrl+L** | Clear the screen (PowerShell's own key). |
| **Esc** | Clear the line you are typing (in PowerShell). |

Most **Ctrl** + letter keys go to the shell or the program, as in any terminal. A few stay Aether's: **Ctrl+B** (sidebar), **Ctrl+P** (go to file) and **Ctrl+J** (the panel).

> To find an old command, press **Ctrl+R** in PowerShell and type part of it.

## The mouse

- **Scroll** with the wheel to read back through the output (up to 10,000 lines). Typing jumps back to the bottom.
- **Drag** to select text, **double-click** to select a word. **Ctrl+C** copies it.
- A click with no drag clears the selection.

## Colours

Programs show their own colours: error messages in red, test results in green, `git` and `npm` in their colours, and programs that use the full 256 or true colour range look as they should. The 16 basic colours follow Aether's palette and your theme's text colour, so every theme reads well.

**Colour the output** (**Settings > Terminal**, or the settings button over the panel) also colours a run's plain output: numbers, text in quotes, and `True`, `False`, `None` or `null`. It colours only what your program printed, from the run until the next prompt.

```text
>>> scores.py
Best: 98  Average: 71.5
Name: "Ada"  Passed: True
```

## Running your files

**F5** runs the open file here. Aether types the command for you: `cd` into the file's folder, then the language's command (see [Running code](run.md)). You can also run anything yourself:

```powershell
python main.py --level 3
npm install
git status
```

### How runs show

The settings button over the panel (or the command **Terminal: How Runs Show**) has:

| Choice | What shows before your program's output |
|---|---|
| Prompt and command | The prompt and the whole command, as if you typed it. |
| >>> and the file name | A short `>>> main.py` line. |
| Only the output | Nothing: just what the program prints. |
| Clear before each run | Every run starts on an empty terminal. |
| Colour numbers, text and True / False | The output colours above. |
| More in Settings... | Opens Settings > Terminal. |

## Stop and clear

The buttons over the panel, right side:

| Button | What it does |
|---|---|
| Stop | Stop the running command (the same as Ctrl+C). |
| Clear | Empty the terminal. |
| Make it tall | Fill the editor's space with the panel, or go back. |
| x | Close the panel. |

The commands **Stop Running Command** and **Clear Terminal** do the same. Clearing only clears the screen; the shell, its folder and its history stay.

## Open it in another folder

- **Open Terminal in Folder of Active File** (a command) goes to the open file's folder.
- In the file list, right-click a folder or file and pick **Open in Terminal**.
- Or type `cd` and the folder:

```powershell
cd "C:\Users\you\Documents\My Game"
```

## The prompt

The prompt is the shell's own (`PS C:\path>` in PowerShell). To change it, change PowerShell's: put a `prompt` function in your PowerShell profile.

```powershell
notepad $PROFILE      # make the file if it asks, then add:
function prompt { "$(Split-Path -Leaf (Get-Location))> " }
```

Type `exit`, then press **Enter** for a new shell, to see it. Tools like Oh My Posh and Starship work too.

## Problems

The **Problems** tab lists the errors and warnings the language servers found in your open files, grouped by file, with how many on the tab. Click one to go to its line. **Ctrl+Shift+M** opens it.

- It fills in when a file with a language server is open: Python, Rust, C, C++, Lua, Go and more (see [Language smarts](editor.md#language-smarts-the-language-servers)).
- If the servers are off, it says so (**Settings > Editor > Language servers**).
- The same problems show in the code as wavy lines.

## Debug

The **Debug** tab is the debugger's panel: the buttons, Variables, Watch, Call stack, Breakpoints and the Debug console. It opens by itself when you press **F6**. See [Debugging](debugging.md).

## Settings

**Settings > Terminal** (**Ctrl+,** or the gear in the title bar):

| Setting | What it does |
|---|---|
| How runs show | Prompt and command, >>> and the file, or only the output. |
| Clear before each run | Every F5 starts on an empty terminal. |
| Colour the output | Numbers, quoted text and True / False in colour. |
| Terminal panel | Whether the panel is open. |

The terminal's text follows **Settings > Fonts & size > Editor font size** (a point smaller than the code).

## Tips

> If a command says it is "not recognized" right after you installed it, the terminal still has the old PATH. Restart Aether, or load the new PATH into this terminal:
>
> `$env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')`

> A program that waits for input looks stuck. Click the terminal and type, or press **Ctrl+C**.

> `Get-History` lists what you typed in this session, and `Clear-History` forgets it.
