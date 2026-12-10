# Keyboard shortcuts

These are the keys of Aether Code, Aether Game Maker and Aether Studio. They are the same in all three (a command that an app does not have is simply not there). Aether Lab has its own list: see [Aether Lab](lab.md#keyboard-shortcuts).

> Lost? **Ctrl+Shift+P** opens every command, and each one shows its key. It is the quickest way to learn them.

## Change a shortcut

Every command's key can be changed, and any command can get a key.

1. Open **Keyboard Shortcuts**: **Ctrl+Alt+K**, the command palette, or **Settings > Editor > Keys > Edit**.
2. Find the command: type in **Search commands or keys**. You can search by name ("zen") or by key ("ctrl+b").
3. **Click its shortcut**, then **press the new keys**. **Esc** stops without changing it; **Backspace** takes the key away.
4. If those keys already run another command, the row says **Also runs ...**. Change one of the two, or both will want the same keys.

| On the page | What it does |
|---|---|
| **Back to** (the default) | Gives one command its own key again. |
| **Reset all** (with how many you changed) | Gives every command its own key again. |
| **No key** | The command has no key: click to give it one. |

The commands are grouped: **File**, **Edit**, **Editor**, **Go**, **View**, **Git**, **Terminal and Run**, and **Settings and Help**. Your keys are saved in the app's `settings.json`, and go with it when you [export your settings](install.md#move-your-settings-to-another-pc).

> Keys with **Ctrl** and a letter go to the terminal while you type in it (**Ctrl+C** stops a program, **Ctrl+R** searches what you typed before), except **Ctrl+B**, **Ctrl+P** and **Ctrl+J**, which still move you around Aether.

## General

| Command | Keys |
|---|---|
| Show All Commands | **Ctrl+Shift+P** |
| Go to File | **Ctrl+P** |
| Open Settings | **Ctrl+,** |
| Color Theme | **Ctrl+Alt+T** |
| Keyboard Shortcuts | **Ctrl+Alt+K** |
| Extensions | **Ctrl+Shift+X** |
| Toggle Developer Tools | **Ctrl+Shift+I** |
| Show frame time in the status bar | **F3** |

## File

| Command | Keys |
|---|---|
| New File | **Ctrl+N** |
| New Untitled Scratch File | **Ctrl+Alt+N** |
| Open File | **Ctrl+O** |
| Open Folder | **Ctrl+Alt+O** |
| Save | **Ctrl+S** |
| Save As | **Ctrl+Shift+S** |
| Save All | **Ctrl+Alt+S** |
| Rename | **F2** |
| Close Editor | **Ctrl+W** |
| Reopen Closed Editor | **Ctrl+Shift+T** |

## Edit

| Command | Keys |
|---|---|
| Undo | **Ctrl+Z** |
| Redo | **Ctrl+Y** or **Ctrl+Shift+Z** |
| Cut, Copy, Paste | **Ctrl+X**, **Ctrl+C**, **Ctrl+V** |
| Select All | **Ctrl+A** |
| Find | **Ctrl+F** |
| Replace | **Ctrl+H** |
| Search in Files | **Ctrl+Shift+F** |
| Toggle Line Comment | **Ctrl+/** |
| Format Document | **Shift+Alt+F** |

## The code editor

These work while you type in a file. See [The code editor](editor.md#editing-keys).

| What it does | Keys |
|---|---|
| Move the line up or down | **Alt+Up**, **Alt+Down** |
| Copy the line up or down | **Shift+Alt+Up**, **Shift+Alt+Down** |
| Delete the line | **Ctrl+Shift+K** or **Shift+Delete** |
| A new line below / above | **Ctrl+Enter**, **Ctrl+Shift+Enter** |
| Select the line (again: the next one too) | **Ctrl+L** |
| Indent less / more | **Ctrl+[**, **Ctrl+]** (or **Shift+Tab**, **Tab** on selected lines) |
| Scroll without moving the cursor | **Ctrl+Up**, **Ctrl+Down** |
| The start / end of the file | **Ctrl+Home**, **Ctrl+End** |
| The line's text, then its very start | **Home** |
| Delete a word | **Ctrl+Backspace**, **Ctrl+Delete** |
| Move by words | **Ctrl+Left**, **Ctrl+Right** |
| Fold / Unfold | **Ctrl+Shift+[**, **Ctrl+Shift+]** |
| Toggle Word Wrap | **Alt+Z** |
| Change Language Mode | **Ctrl+Alt+M** |
| Take an AI suggestion or a suggested word | **Tab** |

### Many cursors

| What it does | Keys |
|---|---|
| A cursor more where you click | **Alt+click** |
| A cursor more above / below | **Ctrl+Alt+Up**, **Ctrl+Alt+Down** |
| The word, then its next match too | **Ctrl+D** |
| Every match of the selection | **Ctrl+Shift+L** |
| A box of cursors (column select) | **Shift+Alt+drag** |
| Back to one cursor | **Esc** |

### Language smarts

| Command | Keys |
|---|---|
| Trigger Suggest | **Ctrl+Space** |
| Show Parameter Hints | **Ctrl+Shift+Space** |
| Go to Definition | **F12** |
| Go to Implementations | **Ctrl+F12** |
| Find All References | **Shift+F12** |
| Rename Symbol (everywhere it is used) | **Shift+F2** |
| Quick Fix | **Ctrl+.** |
| Refactor | **Ctrl+Shift+R** |

## Go

| Command | Keys |
|---|---|
| Go to File | **Ctrl+P** |
| Go to Line | **Ctrl+G** |
| Go to Symbol in Editor | **Ctrl+Shift+O** |
| Next Editor | **Ctrl+Tab** |
| Previous Editor | **Ctrl+Shift+Tab** |
| Show All Open Tabs | **Ctrl+Alt+W** |

## View

| Command | Keys |
|---|---|
| Show Files | **Ctrl+Shift+E** |
| Search in Files | **Ctrl+Shift+F** |
| Show Source Control | **Ctrl+Shift+G** |
| Show Problems | **Ctrl+Shift+M** |
| Toggle Sidebar | **Ctrl+B** |
| Toggle Terminal Panel | **Ctrl+J**, or Ctrl and the key left of 1 |
| Split: Open Active Tab to the Side | **Ctrl+\\** |
| Move Pane Left / Right / Up / Down | **Ctrl+Alt+Shift+Left / Right / Up / Down** |
| Go to the Next Part of the Window | **Ctrl+F6** |
| Go to the Previous Part of the Window | **Ctrl+Shift+F6** |
| Toggle Zen Mode (Esc leaves) | **Ctrl+Alt+Z** |
| Toggle Full Screen | **F11** |
| Zoom In | **Ctrl+=** or **Ctrl++** |
| Zoom Out | **Ctrl+-** |
| Reset Zoom | **Ctrl+0** |
| Toggle Live Preview (Markdown and HTML) | **Ctrl+Shift+V** |

## Run and debug

| Command | Keys |
|---|---|
| Run File | **F5** |
| Live Run: run this file again on every change | **Ctrl+Alt+F5** |
| Stop the program (in the terminal, with nothing selected) | **Ctrl+C** |
| Run Game (Aether Engine project) | **Ctrl+F5** |
| Debug: Start Debugging | **F6** |
| Debug: Toggle Breakpoint | **F9** |
| Debug: Step Over | **F10** |
| Debug: Stop | **Shift+F5** |
| Debug: Restart | **Ctrl+Shift+F5** |

While the debugger is paused, three keys change meaning:

| While paused | Keys |
|---|---|
| Continue | **F5** |
| Step Into | **F11** |
| Step Out | **Shift+F11** |

See [Debugging](debugging.md).

## AI

| Command | Keys |
|---|---|
| AI: Toggle Chat Panel | **Ctrl+Shift+A** |
| AI: Edit Selection with Instruction | **Ctrl+Alt+E** |
| Take an autocomplete suggestion | **Tab** |

See [AI](ai.md).

## Web

| Command | Keys |
|---|---|
| Open Web Browser | **Ctrl+Shift+B** |
| Live Server: Go Live / Stop | **Ctrl+Alt+L** |

## Game Maker

| Command | Keys |
|---|---|
| Run Game | **Ctrl+F5** |
| New Sprite (Pixel Studio, new tab) | **Ctrl+Alt+P** |
| Open a game | **Ctrl+Alt+O** |

In the scene editor:

| What it does | Keys |
|---|---|
| Select, Move, Scale, Rotate tools | **Ctrl+1**, **Ctrl+2**, **Ctrl+3**, **Ctrl+4** |
| Save, Undo, Redo | **Ctrl+S**, **Ctrl+Z**, **Ctrl+Y** |
| Group, Ungroup | **Ctrl+G**, **Ctrl+Shift+G** |
| Duplicate, Delete | **Ctrl+D**, **Delete** |
| Pick everything | **Ctrl+A** |
| Move the picked nodes 1 pixel (Shift: one grid step) | **Arrow keys** |
| Rename a node | **F2** |

More in [The game engine](games.md#the-scene-editor). The studios have their own keys: see [Art Studio and pixel art](art.md), [GUI Studio](gui.md) and [Sound Studio](sound.md).

## Aether Studio

In Video Studio:

| What it does | Keys |
|---|---|
| Play / pause | **Space** |
| Play backward, pause, play forward (press J or L again to go faster) | **J**, **K**, **L** |
| One frame back / forward | **Left**, **Right** |
| The start / end | **Home**, **End** |
| Split the clip at the playhead | **S** |
| Ripple delete | **Shift+Delete** |
| Turn snapping off while dragging | Hold **Alt** |
| Zoom the timeline | **Ctrl+wheel** |
| Scroll the timeline | **Shift+wheel** |
| Undo, redo | **Ctrl+Z**, **Ctrl+Y** |
| Save now | **Ctrl+S** |

More in [Aether Studio](studio.md).

## Arduino

| What it does | Keys |
|---|---|
| Verify (build) the sketch | **Ctrl+R** |
| Simulate / stop | **F5** |
| Turn the picked part | **R** |
| Flip the picked part | **H** |
| Fit the circuit in view | **F** |
| Delete the picked part or wire | **Delete** or **Backspace** |
| Undo, redo in the circuit | **Ctrl+Z**, **Ctrl+Y** |

See [Arduino and circuits](arduino.md).

## Lists and boxes

In the command palette, Go to File and every list:

| What it does | Keys |
|---|---|
| Move through the list | **Up**, **Down** |
| Pick | **Enter** |
| Close (and, in the theme list, go back to your theme) | **Esc** |

In the file list, the dock and the tabs, the **arrow keys** move and **Enter** opens.
