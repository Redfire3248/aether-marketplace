# Files, search and Git

This guide covers opening folders and files, the file list and everything you can do in it, saving, searching every file, and keeping versions of your work with Git and GitHub.

## Open a folder

Most work starts with a folder: a project, a website, a game.

- **Ctrl+Alt+O** (**Open Folder**) picks a folder. Its files show in the file list on the left.
- **Drag a folder** from File Explorer onto Aether to open it.
- The start screen lists your **Recent** folders and files: click one to open it again.
- **Close Folder** (a command) closes it.

Aether remembers the open folder and your open tabs, and brings them back the next time it starts.

### Open one file

- **Ctrl+O** (**Open File**) picks a file.
- Drag files from File Explorer onto the editor to open them.
- **Ctrl+P** (**Go to File**) finds a file in the open folder by name: type a few letters of it (they don't have to be next to each other) and press **Enter**.

## The file list

**Ctrl+Shift+E**, or the **Files** button at the top of the dock, shows the file list. **Ctrl+B** hides or shows the whole sidebar.

- Click a folder to open or close it; click a file to open it.
- Every kind of file has its own icon, and programming languages show their logos. Folders are coloured by name.
- Files whose names start with a dot (`.gitignore`, `.env`) are shown in a fainter colour.

### Make things

- **New File** and **New Folder**: the buttons at the top of the list, or right-click a folder. **Ctrl+N** makes a new file in the folder you picked in the list.
- **New File in Selected Folder** and **New Folder** are commands too.

### The right-click menu

Right-click a file or folder:

| Item | What it does |
|---|---|
| New File..., New Folder... | Make one inside (folders only). |
| Find in Folder... | Search only this folder (folders only). |
| Open | Open the file. |
| Open to the Side | Open it in a pane beside the one you are in. |
| Open Changes (Git) | What changed in it since the last commit. |
| Cut, Copy, Paste | Move or copy files (see below). |
| Duplicate | A copy right next to it, with a new name. |
| Rename... (F2) | Give it a new name. |
| Delete | Delete it (see below). |
| Copy Path, Copy Relative Path, Copy Name | The full path, the path from the folder, or only the name. |
| Reveal in File Explorer | Show it in Windows' File Explorer. |
| Open in Terminal | Open the terminal in that folder. |
| Refresh | Read the folder again. |
| Collapse All Folders | Close every open folder in the list. |

### Rename, move and copy

- **F2**, or right-click > **Rename**, renames the file you picked. A renamed folder takes its open files with it.
- **Drag** a file or folder onto another folder to move it there. The folder lights up; **Esc** stops the drag. Open tabs follow the move.
- **Ctrl+C**, **Ctrl+X** and **Ctrl+V** in the file list copy, cut and paste the picked file. They use the Windows clipboard, so you can copy here and paste in File Explorer, or the other way round.
- A copy gets a free name (`notes copy.txt`) so nothing is overwritten.
- **Drag files in** from File Explorer onto a folder in the list to copy them there.

### Delete, and get it back

1. Pick a file or folder and press **Delete** (or right-click > **Delete**).
2. Aether asks first (turn that off with **Don't ask again**, or in **Settings > Editor > Ask before deleting**).
3. The file's tabs close.

**Ctrl+Z in the file list brings it back**, where it was. It reaches back over the last 20 things you deleted. Older ones go on to the Windows Recycle Bin, so you can still restore them from there.

### Your own file icons

Put PNG, SVG or WebP pictures named after a file name or an extension (`py.png`, `package.json.png`), or `folder.png` and `folder-open.png`, into the custom icons folder. Run **Open Custom File-Icons Folder** to find it (it has a README), then **Reload File Icons**.

## Tabs

- A dot on a tab means unsaved changes.
- Drag tabs to put them in order, or onto a side of the editor to split it.
- Middle-click a tab, or **Ctrl+W**, closes it. **Ctrl+Shift+T** opens the last closed one again.
- Right-click a tab for **Close**, **Close Others**, **Close Tabs to the Right**, **Close Saved Tabs**, **Pin**, **Open to the Side**, **Rename**, **Copy Path** and **Reveal in File Explorer**. A pinned tab stays at the left, comes back next time, and is left open by Close All and Close Others.
- **Ctrl+Alt+W** lists every open tab, the latest first.

## Saving

| Keys | What it does |
|---|---|
| **Ctrl+S** | Save. |
| **Ctrl+Shift+S** | Save as: a new name or place. |
| **Ctrl+Alt+S** | Save every open file. |

- **Settings > Editor > Auto save** saves a file one second after you stop typing.
- **Revert File** (a command) goes back to the copy on disk.
- With auto-format on save, the file is tidied as it saves (see [Formatting](editor.md#formatting)).
- Closing a tab, or Aether, with unsaved changes asks first.
- If another program changes an open file, Aether loads the new text when you have no unsaved changes in it, and tells you when you do (see [The code editor](editor.md#auto-save-and-files-changed-outside)).

### The status bar

At the bottom of the window, for the open file:

| Item | Click it to |
|---|---|
| Ln, Col | Go to a line (Ctrl+G). |
| Spaces: 4 (or Tabs) | Change the indent, or convert the file. |
| UTF-8 | The text's encoding. |
| LF or CRLF | Change the line endings (Windows uses CRLF, Mac and Linux LF). |
| The language | Change the language (Ctrl+Alt+M). |
| The formatter | Format the file. |
| The branch | The Git branch you are on. |

## Search every file

**Ctrl+Shift+F**, or the **Search** button in the dock:

1. Type what you are looking for. The results come as you type.
2. Turn on **Match case** or **Regular expression** if you need them. A regular expression that is not right says why.
3. Results are grouped under each file, with its icon, its folder and how many matches it has. Each line shows its number with the match marked.
4. Click a result to open the file with the match selected.

- Pictures, sounds, archives, programs and other non-text files are skipped.
- It stops at 3,000 matches; type more to narrow it down.
- **Find in Folder** (right-click a folder) searches only there. A chip shows the folder; click it to search everywhere again.

### Replace

The **Replace** box under the search replaces every match **in the open file**, as one undo step. With a regular expression, `$1`, `$2` put back what each group caught.

```text
Search:   console\.log\((.*)\)
Replace:  logger.debug($1)
```

> To change a name everywhere it is used in code, **Rename Symbol** (**Shift+F2**) is safer: the language server knows which uses are really that name. See [Language smarts](editor.md#language-smarts-the-language-servers).

### Find in this file

**Ctrl+F** finds in the open file and **Ctrl+H** replaces, with Match case, Whole word and Regular expression. See [Find and replace](editor.md#find-and-replace).

## Git

Git keeps every version of your work. You can see what changed, go back to an older version, and share your work on GitHub.

### Install Git

1. Install it from [git-scm.com](https://git-scm.com), or in the terminal:

```powershell
winget install Git.Git
```

2. Restart Aether, so it finds Git.
3. Tell Git who you are (once per PC):

```powershell
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

### Source Control

**Ctrl+Shift+G**, or the **Git** button in the dock (it shows how many files changed), opens Source Control:

- The **branch** you are on and how many changes there are.
- A **message** box.
- **Commit all**.
- The **changed files**, each with a letter:

| Letter | Means |
|---|---|
| M | Changed (modified) |
| U | New: Git does not know it yet (untracked) |
| A | Added |
| D | Deleted |
| R | Renamed |

Git is read again after you save, commit, open a folder, or come back to Aether. **Git: Refresh** reads it at once.

### Start a repository

If the folder is not a Git repository yet, Source Control says **No Git here yet**. Press **Initialize repository** to start one.

> Add a `.gitignore` file first, listing what Git should not keep: build folders, `node_modules`, `__pycache__`, `.env` files with secrets.

### See what changed

Click a changed file in Source Control (or right-click it in the file list > **Open Changes (Git)**, or run **Git: Open Changes of Active File**). A tab opens with its changes since the last commit:

- lines taken out in red, lines put in green,
- three lines around each change, so you see where it is,
- both line numbers, before and after.

A new file opens as it is.

### Commit

1. Write a message that says what you did ("Add the jump sound", "Fix the score reset").
2. Press **Commit all**, or **Ctrl+Enter** in the message box.
3. Aether saves your open files first, then commits every change (`git add -A` and `git commit`).

**AI: Write Commit Message** writes the message for you from your changes (see [AI](ai.md#commit-messages)).

### Branches, staging, push and pull

Buttons for these are coming. Until then, use the terminal (**Ctrl+`**). Aether's Git view updates as soon as you come back to it.

| Task | Command |
|---|---|
| See the state | `git status` |
| Stage one file only | `git add path/to/file`, then `git commit -m "message"` |
| Undo changes to a file | `git restore path/to/file` |
| List branches | `git branch` |
| Make a branch and go to it | `git switch -c new-idea` |
| Go to a branch | `git switch main` |
| Join a branch into this one | `git merge new-idea` |
| See the history | `git log --oneline` |
| Get others' changes | `git pull` |
| Send your commits | `git push` |
| Copy a repository | `git clone https://github.com/user/repo.git` |

## GitHub

GitHub keeps your repository online, so you have a backup and can share it.

### Put a project on GitHub

The easiest way is the GitHub CLI:

1. Install it: `winget install GitHub.cli`, then restart Aether.
2. Sign in once: `gh auth login` (pick GitHub.com and the browser).
3. In your project folder (with at least one commit):

```powershell
gh repo create my-project --private --source . --push
```

After that, `git push` sends new commits.

Or make an empty repository on [github.com/new](https://github.com/new), then:

```powershell
git remote add origin https://github.com/you/my-project.git
git branch -M main
git push -u origin main
```

### Publish a web page or app

Apps and web pages can go on **GitHub Pages**, a free link anyone can open. Aether makes the repository and turns Pages on for you. See [Publish to the web](apps.md#publish-to-the-web).

### Search GitHub

The dock's **Web** view searches GitHub or code on GitHub, and the editor's right-click menu has **Search Selection on GitHub**.

> Never commit passwords, API keys or tokens. Keep them in a `.env` file that is listed in `.gitignore`. If one gets pushed, delete it on the service's page and make a new one: removing it from the code is not enough.
