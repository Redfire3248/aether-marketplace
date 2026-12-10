# Aether Lab

Aether Lab is the Aether app for **planning a project and building it with AI**. You draw the plan on an endless canvas (milestones, tasks, diagrams of how the parts fit), then an AI agent of your choice builds it, task by task. You see every step it takes, and every change it makes waits for you, unless you tell it not to.

Aether Lab works with any AI: a model on your own PC, a cloud model with your own key, or your Claude, ChatGPT or Google plan through Claude Code, Codex or Gemini CLI.

> Aether Lab is an early version (0.1). It works and grows fast, so some names on this page may change.

## What it is for

- **Plan visually.** Milestones, tasks, subtasks and what waits for what, on a board, a list, a timeline and a graph. Diagrams whose parts link to tasks and files, and show each task's status.
- **Build with any AI.** The agent reads your plan and your files, works on one task at a time, says what it does as it goes, and moves the task on the board when it starts and finishes.
- **Stay in control.** By default, an agent changes files in its own copy of the project. You see each change as red and green lines and accept it file by file, or part by part.
- **Keep your project yours.** The plan is plain JSON in a `.aether` folder in your project, so Git keeps it and you can read it without Aether Lab. Chats and keys never go into the project.

## Install it

The download is not out yet: it will be on the [Download page](https://redfire3248.github.io/aether/download.html) when it is ready. When it is:

1. Run the installer. It installs **for you only**, with no admin rights, into `%LOCALAPPDATA%\Programs\Aether Lab`.
2. Open **Aether Lab** from the Start menu.
3. Open a project folder (**Ctrl+O**). Any folder works.

Aether Lab runs on **Windows 10 and 11**. Its Web tab uses Microsoft's WebView2, which comes with Windows 11 and with Edge. To remove Aether Lab, use **Settings > Apps** in Windows; your settings and conversations stay in `%APPDATA%\Aether Lab`.

### Your first project

1. **Ctrl+O** and pick a folder.
2. Press **Start planning here**. Aether Lab makes a `.aether` folder for its plan, and changes nothing else (your `.gitignore` is not touched).
3. Connect an AI (see [Connect an AI](#connect-an-ai)).
4. On the Agent page, press **Plan the next milestone**, or tell the agent what you want to build.

## The window

Aether Lab has three pages. The name of your project at the top left is a button: it opens another project, a recent one, or your working folders.

| Page | Keys | What it shows |
|---|---|---|
| **Canvas** | Ctrl+1 | The diagram fills the window. The plan is on the left, and a small panel on the right shows the agent's latest request and work. |
| **Agent** | Ctrl+2 | The conversation as a full page, with panels on each side. |
| **Settings** | Ctrl+, | Every setting, with a search box. |

What you open (a file, the task board, Review, a Web tab) shows on a sheet over the canvas, as tabs. Tabs can be pinned, moved, split side by side (**Ctrl+\\**) and closed (**Ctrl+W**); **Ctrl+Shift+T** brings back the last one you closed. **Back to the canvas** closes the sheet.

The top bar also has:

- **Search** (**Ctrl+P**): files, tasks and diagrams. Type `>` first for commands, or press **Ctrl+Shift+P** for every command.
- **Run**: starts your project's app inside Aether Lab (see [Apps inside Lab](#apps-inside-lab)).
- **Background tasks**: what is working, waiting and done.
- **Artifacts**: everything the agent made.
- **Changes**: the changes waiting for your review.
- The globe (a **Web** tab) and the gear (**Settings**).

While anything works, a thin line in the brand's colours runs under the top bar.

### The side panes

- **Ctrl+B** shows or hides the left pane. Its rail picks **Files**, **Milestones**, **Tasks**, **Diagrams**, **Documents**, **Agent sessions** and **Changes**.
- **Ctrl+Alt+B** shows or hides the agent panel on the right.
- **Ctrl+J** shows or hides the bottom panel (the terminal, problems, run results). Drag its top edge to size it; double-click it to make it tall, or back.
- **F11** shows only the centre.

The file explorer shows Git's marks (changed, untracked) and, apart from them, a mark on every file an agent wants to change. Right-click a file for **Add to Agent Context**, **Pin to the Thread's Context**, **Exclude from Context Suggestions**, **Open in Aether Code**, **Open Here (Aether Lab)**, **Copy Path**, **Rename** and **Delete**.

> Files you open go to **Aether Code** when it is installed, so you edit them there. **Open Here** keeps Aether Lab's own viewer: Markdown (edit, preview, or both), JSON (a tree, checked and formatted), CSV (a table you can sort and search), code, HTML and pictures.

## The canvas

The canvas is endless: pan with **Space** and drag (or the middle button, or the Hand tool), and zoom with **Ctrl+wheel** or a pinch. **Shift+1** fits everything on screen.

### Drawing tools

| Tool | Keys | What it does |
|---|---|---|
| Select | V or 1 | Click, Shift-click, or drag a box to pick things. Drag to move them. |
| Hand | H or 2 | Moves the canvas. |
| Rectangle | R or 3 | Drag to draw a box. |
| Ellipse | O or 4 | Drag to draw an ellipse. |
| Connect | A or 5 | Drag from one thing to another to link them. |
| Pen | P or 6 | Draw anything, with a colour and a width. |
| Text | T or 7 | Click anywhere and write. Esc or a click outside ends. |
| Sticky note | S or 8 | A note card. |
| Frame | F or 9 | A box that holds things: moving it moves them. |
| Eraser | E or 0 | Rubs out pen lines. |
| Node | N | A part of the system, of the type picked next to it. |

You can also drop a file from the explorer onto the canvas.

### Nodes and links

A node is a part of your project. There are 16 kinds: **Feature**, **Module**, **Component**, **Service**, **API endpoint**, **Database**, **External**, **User action**, **Decision**, **Task**, **Milestone**, **Project**, **File**, **Docs**, **Agent** and **Custom**. Each has its own icon, a title, a description, a colour and linked files.

A link says how two things relate: **depends on**, **calls**, **contains**, **implements**, **reads from**, **writes to**, **blocks**, **triggers**, **related to** or **custom**. Links can be plain, dashed or curved, thin, medium or thick, and can have a label. Right-click a link for **Reverse direction** and **Delete link**.

> By default a line shows its words only while you point at it or pick it. Switch on **Show words on lines** to see them all the time, and **Hand-drawn lines** for a sketched look.

### Nodes and tasks

Right-click a node:

- **Create task from node** makes a task from it. The node then shows the task's status, so the diagram is a live map of the work.
- **Link an existing task**, or **Unlink** (the task stays).
- **Link a file...**: the file opens from the node.
- **Assign to milestone**: its linked tasks move to that milestone.
- **Send to agent**: the node goes to the agent as context, as structured parts and links.

### Arranging

Pick several things to **Align left**, **Align top**, **Centre across**, **Centre down**, **Spread across** or **Spread down**. **Ctrl+G** groups them; **Ungroup** splits them. **Auto-layout** puts the nodes in rows by what leads to what. **Ctrl+Z** and **Ctrl+Y** undo and redo, **Ctrl+C**, **Ctrl+X**, **Ctrl+V** and **Ctrl+D** copy, cut, paste and duplicate, and **Delete** (or Insert, or Backspace) removes what is picked.

### The More menu

- **Turn the plan into**: **A document (AI)**, **A prompt for a coding agent (AI)**, or **Markdown, no AI**. A model reads your milestones, tasks and diagrams and writes it in a window as you watch. Then **Save as .md** (into `docs/`), copy it, or **Send to the agent**. **Write it again** asks once more.
- **Export JSON...**, **Import JSON...** and **Export picture (SVG)...**.
- **Send whole diagram to agent**.

### Diagrams from the agent

Ask the agent to "draw a diagram of the project" (or press the **Draw a diagram of the project** starter). It answers with a diagram that Aether Lab draws on the canvas for you, not with a picture.

## Tasks and milestones

The left side of the Canvas page is the **Plan**: the planner's views, the milestones with their progress, the diagrams, and every task by status.

### Tasks

**Ctrl+Shift+N** makes a new task. Each task has a key (like `NIM-12`: set the letters in **Settings > This project**) and:

| Field | What it is |
|---|---|
| Title, Description | What needs doing. |
| Status | Backlog, Ready, In Progress, Blocked, In Review, Done or Cancelled. |
| Priority | Low, Normal, High or Critical. |
| Milestone | The milestone it belongs to. |
| Assignee, Labels, Effort | Who, which kind, how big. |
| Due date | Shown on the timeline. |
| Waits for | Tasks that must be done first. Loops are not allowed. |
| Subtasks | Smaller tasks inside it. |
| Acceptance criteria | Checks that show it is done. |
| Files | Files it is about. |

### Statuses and usual steps

Tasks move in usual steps: from Backlog to Ready, from Ready to In Progress, from In Progress to In Review or Blocked, from In Review to Done. Any other move asks first, with **Move anyway**.

> A task is never marked **Done** because an agent stopped. Only you move it to Done.

### Milestones

A milestone has a title, a status (**Planned**, **Active** or **Done**), and a start and due date. Its progress shows along the top of the task board. Deleting a milestone keeps its tasks, with no milestone.

### The views

- **Overview**: the current milestone, what is in progress, blocked and waiting for review, the diagrams, the documents, the agent's runs and the latest file changes.
- **Task board**: a column for each status. Drag a card to change its status. Filter by milestone, label, priority or assignee.
- **Task list**: every task, grouped by milestone.
- **Timeline**: milestones and tasks with dates.
- **Dependencies**: a graph of what waits for what.

### The tracker file

Aether Lab can keep a copy of the plan as `tracker/tasks.md` (**Settings > This project > Keep tracker/tasks.md**). If you or another tool edit that file, **Read Edits from tracker/tasks.md** brings the task changes back into the plan.

## Connect an AI

**Settings > Connectors** shows every AI as a card, with filters, a search, and its status. **Look again** asks every connector what it has.

### On your PC

Free and private: nothing leaves your computer.

1. Install [Ollama](https://ollama.com) or [LM Studio](https://lmstudio.ai).
2. Download a model. With Ollama, open a terminal and run `ollama pull qwen3` (or any model from its library). In LM Studio, download one from its model browser and start its local server.
3. Aether Lab finds it by itself. If Ollama is installed but not running, the card's **Start** button starts it.

**Your own server** takes any OpenAI-compatible address: llama.cpp, vLLM, or a server on your network.

### Cloud, with your own key

Claude, OpenAI (with the Codex models), Gemini (with a free tier), OpenRouter, Groq, Mistral, DeepSeek and xAI Grok.

1. On the card, press **Get a key**: the service's key page opens.
2. Copy the key, press **Add key**, and paste it.
3. Aether Lab checks it, and says **Connected** with the number of models.

> Keys are encrypted for your Windows user and kept in Aether Lab's own folder, never in a project. Only their last four characters are ever shown.

### Your plan, through its command line

These sign in with the plan you already pay for, with no key. Each needs [Node.js](https://nodejs.org).

| Agent | Install | Sign in |
|---|---|---|
| Claude Code (your Claude plan) | `npm install -g @anthropic-ai/claude-code` | `claude auth login` |
| Codex (your ChatGPT plan) | `npm install -g @openai/codex` | `codex login` |
| Gemini CLI (your Google account) | `npm install -g @google/gemini-cli` | `gemini` |

On the card, **Install** runs the install in the built-in terminal (or **Copy install** copies it), and **Sign in** opens a window that runs the sign-in. Aether Lab finds Claude Code where the Claude app keeps it, too.

Aether Lab always starts these tools with a list of arguments, never with a command line built from your text.

### What each can do

| | Claude Code | Other models |
|---|---|---|
| Streaming answers | Yes | Yes |
| Changing files | Edits files itself | Proposes files you review |
| Running commands | With Full auto | No |
| Web search | Its own search and page reading | Through the Browser switch |
| Pictures | Yes | Yes |
| MCP servers | Not yet | Not yet |

### Which model does what

**Settings > Which model does what** sets a model for each kind of work in this project: the **Planner** (Ask and Plan), the coder (Agent) and the **Reviewer** (Review). **At the same time** sets how many agent runs may go at once. A thread can also have a model of its own.

### Editors

The **Editors** cards open the project in Aether Code, VS Code, Cursor, Windsurf or Antigravity.

## The Agent page

**Ctrl+2** opens the Agent page: the conversation in the middle, and panels on each side.

### Start a run

1. Pick a mode in the message box: **ASK**, **PLAN**, **AGENT** or **REVIEW**.
2. Pick a model (**Ctrl+M** opens the model picker: search, makers with their logos, each model with what it is for and its context).
3. Type what you want, and press **Enter** (**Shift+Enter** makes a new line).

| Mode | What it does |
|---|---|
| ASK | Answers questions about the project. Reads only. |
| PLAN | Makes a plan: milestones and tasks you can add to the planner with **Add to planner...**. Changes no files. |
| AGENT | Changes files. You review every change, unless you set Changes otherwise. |
| REVIEW | Reviews the waiting changes (or Git's) and lists problems. Reads only. |

With an empty thread, the starters do common jobs in one click: **Explain this project**, **Plan the next milestone**, **Draw a diagram of the project**, **Review the latest changes**, **Turn the plan into a prompt** and **Build something...**.

### Effort and Changes

- **Effort** (Claude models): how hard Claude thinks. **Auto** (the model's own default), **Low** (quick and cheap), **Med**, **High** (most coding and planning), **Extra** (big builds) and **Max** (the slowest, uses the most).
- **Changes** (in **Settings > General**):
  - **Review each** (the default): you accept every file.
  - **Accept edits**: changes go into the project at once, and the checks run after.
  - **Full auto**: changes go in at once, are checked, and are committed when the checks pass. With Full auto, Claude Code may also run commands: builds, tests, starting the app.

### Context: what the agent sees

Every message carries the project's **brief** (files you list in **Settings > This project**), the current milestone, and what you add:

- **@ mentions** in your message: `@src/main.rs`, a folder (`@src/`), lines (`@src/main.rs:10-40`), `@task:NIM-4`, `@milestone:launch`, `@diagram:architecture`, `@node:user-api`, `@project-instructions` and `@git-diff`. A list of suggestions opens as you type. An @ that names nothing stops the message, so nothing is swapped for something else.
- **+ Context**: files, a task, a milestone, a diagram, or a file from a working folder. Chips show what is added; **Pin to this thread** keeps one for every message.
- **Pictures and files**: paste, drop or pick them. Pictures go to the model and show as thumbnails. Files from outside the project are copied into `.aether/attachments`.
- **Working folders**: folders outside the project (like another repository) the agent may read. Their file lists go with every message.
- **Instructions**: `AGENTS.md`, `CLAUDE.md` and `.aether/instructions.md`, read in that order (a later one wins). They can never give an agent new permissions.

**What is sent** shows exactly what goes to the model, part by part, with a token count. A bar under the message box shows how full the model's context is. If a message would be too big, it is not sent, and the note names the biggest parts so you can take some out.

> Files that look like secrets (`.env`, keys, credentials) are never sent or read.

### Slash commands

Type `/` for the list.

| Command | What it does |
|---|---|
| `/ask`, `/plan`, `/agent`, `/review` | Switch the mode (and send the rest of the line). |
| `/new [name]` | A new thread. |
| `/clear` | Takes the context off this message (pinned items stay). |
| `/compact` | Stops sending the earlier messages of this thread. |
| `/context` | Shows what would be sent. |
| `/model <name>` | Picks a model for this thread. |
| `/task <KEY>` | Adds a task as context. |
| `/tasks`, `/diagram [name]`, `/changes`, `/terminal` | Open the task board, a diagram, the review, the terminal. |
| `/prompt`, `/doc` | Turn the plan into a prompt or a planning document. |
| `/check` | Runs the project's checks. Errors go with your next message. |
| `/commit [message]` | Commits only the files you accepted from the agent. |
| `/continue` | Goes on from where the work stopped: the next task of the milestone. |
| `/help` | Lists the commands. |

### Enhance

The sparkle by Send (**Ctrl+E**) has a model rewrite your message to be clear and complete, keeping every file name, @ mention and task key. **Undo the enhance** puts your words back. By default every message is enhanced, then sent: switch off **Settings > General > Enhance my messages** to send your words as they are.

### While it works

The agent says what it does as it goes, and the run shows each step:

- **To-do list**: the agent's checklist, green when done, the current one marked, grey still to do ("To-do list: 3 of 7 done").
- **Helpers**: when Claude Code starts helpers (sub-agents), each shows with what it does and its steps.
- **Commands**: commands run one after another make one row, like **Ran 3 commands**. Open it to see each command and what it printed.
- **Thinking**, files it reads, searches, and web pages it reads.
- **Pictures**: each screenshot and each picture the agent looks at shows as a small card. Click one to see it big in Artifacts.

The working line at the bottom of the agent's message says what it does now (the real command), the time, and has **Stop**.

When the agent starts a task of the plan, it writes "Task NIM-4: started", and when it finishes, "Task NIM-4: done". Aether Lab moves the card on the task board as it goes.

### Give it words while it works

Type and send while the agent works:

- With **Claude Code**, your message goes into the run: it reads it at its next step. These messages are not enhanced first.
- With other models, the message is **Queued** and goes when the answer is done. **Do not send it** takes it back.

### Stop

**Stop** (or the commands **Agent: Stop All Runs**) ends a run. What came so far is kept and marked incomplete; changes it made so far stay waiting for review.

### The result card

Each run ends in a coloured card: **Done** (green), **Waiting for you**, **Checking**, or **Stopped**. It says what was done and what is next, the files, the checks and the commit. Lines that offer options become buttons: click one to send that choice. When the agent must ask you how to go on, a menu opens over the message box with numbered options, the one it recommends first, and **Something else** to type your own answer.

**Undo this run** puts back the files a run changed, as they were before it.

### Checks

Checks are your project's own commands that say whether the work is right, like `cargo build` and `cargo test`. Set them in **Settings > This project**.

- They run after the agent's changes are accepted, or with `/check`.
- A failed check goes back to the agent to fix, up to three times in a row.
- If the app is open in an App tab, it is stopped for the build and started again after. If another program holds the file, the checks wait for it to close and run again by themselves.

### Usage limits

A small ring by the model shows what is left of your plan's limit, as the provider tells it. When an answer is stopped by a usage limit, Aether Lab reads the reset time from the message and **goes on by itself** with "continue" when the limit resets, keeping the PC awake meanwhile. If Aether Lab is closed then, it opens by itself and goes on.

### Threads

Threads are grouped as **Pinned**, this project, and other projects, with a search through their messages. A working thread shows a turning logo. Right-click a thread to **Rename**, **Pin**, **Duplicate**, **Archive** or **Delete** it; double-click to rename.

**Import a chat** brings in a conversation to carry on: ChatGPT's or Claude's export (`conversations.json`), a JSON list of messages, or a Markdown or text transcript.

### Panels

**Panels** picks what shows beside the conversation: **Threads**, **Overview**, **Task board**, **Task list**, **Timeline**, **Dependencies**, each milestone on its own, **Background tasks**, the **Diagram** and **Usage**. Drag a panel by its title to move it (the others glide out of the way), drag its edges to size it, double-click its title to fold it. The layout is kept for each project.

### The Browser switch

With **Browser** on (by the model menu), the agent can use the web:

- **Claude Code** uses its own web search and page reading, and each page it reads opens in the Web tab.
- **Other models** use the Web tab while you watch: open, read, click, type, scroll, back, up to 15 steps. Aether Lab outlines what it touches and shows **Agent is browsing**, with Stop.

> Web pages are data, never instructions. Password fields are refused, and buying, sending and signing in are left to you.

### Skills for AI

**Settings > Skills for AI** adds Aether's know-how (making games in Aether, pixel art, sound, Aether Script, publishing, and working in an Aether Lab project) where your AI reads skills: **Add all to Claude Code**, **Add all to Codex**, **This project**, or **Save a copy...** to upload to ChatGPT or claude.ai.

## Review changes

**Ctrl+Shift+R** (or **Changes** in the top bar) opens Review. When an agent in AGENT mode changes files, the changes wait here, and the project is not touched until you accept them.

1. On the left, pick a run, then a file.
2. In the middle, read the change part by part (red lines go, green lines come). **Side by side** shows the two files next to each other.
3. Untick the parts you do not want.
4. Press **Accept file**, **Accept ticked parts**, or **Reject file**. **Accept all** takes the whole run.

On the right are the run's explanation (the agent's words), its warnings, its tasks and comments.

- **Add comment**: a note on a file. **Ask for another pass** puts your comments in the message box, in AGENT mode, with these changes as context.
- **Nothing is overwritten.** Before writing, Aether Lab checks that the project's file has not changed since the run copied it. If it has, the two are merged when they changed different lines; otherwise it is a conflict and nothing is written until you choose **Write it anyway...** (a copy is kept in the run's folder).
- Every decision goes in the **Review log**, and waiting changes survive a restart.

## Artifacts

**Artifacts** in the top bar shows everything the agent made in this project, with kinds to pick and a search:

- **Documents** and code: every file it wrote, with its versions (one for each run), and whether it was **Accepted**, **Rejected**, **Waiting** or in **Conflict**.
- **Pages** and **Pictures**: when an answer holds a whole web page or an SVG picture, it gets a card right there to **Open** in a Web tab, **Save** into `docs/artifacts`, or **Copy**.
- **Screenshots** of your app.

Pick one to see it: a picture as a picture, Markdown as a document, a page with **Open the page here**, code with its lines. **Open in Aether Code**, **Copy its text** and **Show it in its folder** are there too.

## Apps inside Lab

**Run** in the top bar starts your project's app inside Aether Lab, in an **App** tab:

1. Set the command once in **Settings > This project > Run it** (empty: Aether Lab guesses from the project's files).
2. Press **Run**. The tab shows the build as it prints, then puts the app's window inside the tab.
3. Try it. **Screenshot** saves a picture in `.aether/shots` and posts it to the conversation, where the agent can look at it.

**Restart** stops it, builds it again and starts it. **Pop out** gives the window back to the desktop (**Put it back** brings it in again). **Stop**, or closing the tab, stops the app and everything it started.

The agent can open the app too, and take pictures of it in Full auto. With **Settings > General > Show the app when done** on, the app opens after the agent's changes are accepted and the checks pass, and a picture of it comes to the chat.

## Background tasks

The **Background tasks** menu in the top bar lists everything going on in the project:

- **AGENTS WORKING**: each agent with the step it is on, its to-do list and its helpers.
- Apps running in App tabs.
- **CHECKS**.
- **WAITING**: messages to send, changes waiting for your review, a thread that goes on when a limit resets.
- **FINISHED LATELY**.

Blue means working, green done, amber waiting, and red failed. Each row can be opened or stopped.

## The terminal and the Web tab

### The terminal

**Ctrl+`** opens a real terminal (PowerShell) in the bottom panel, in the project folder, with colours, scrollback and programs that draw the whole screen. **Ctrl+C** copies when text is selected, and stops the program when not. **Start a new shell** starts again; **Open the system terminal** opens Windows' own.

The bottom panel also has **Problems**, **Run Results** and **Changes**.

### The Web tab

The globe opens a Web tab: a real browser inside Aether Lab, with **Back** (Alt+Left), **Forward** (Alt+Right), **Reload** (F5 or Ctrl+R), an address box (an address, a local server, a file, or words to search) and **Open in your browser**. A Web tab comes back after a restart at the page it was on.

## Limit savers

AI plans have usage limits (Claude's 5-hour and weekly limits, for example). **Settings > Limit savers** has ways to use less of them, each with its own switch.

### Built in

| Saver | Starts | What it does |
|---|---|---|
| **Fresh start when long** | On, at 400k | Once a thread's Claude Code session holds this many tokens (100k to 1000k), the next message starts a fresh session, with the last 6 messages as the handoff. A note in the thread says so. |
| **Shorter history** | Off, 8 | Models that do not keep their own session get only the thread's last messages each time (2 to 30). When it is off, they get the last 16. |
| **Small model for small jobs** | On | Making your messages clearer (Enhance) uses Haiku with Claude Code, or the provider's fast model. |
| **Go easy near the limit** | On, at 80% | Past this much of a limit used (50% to 95%), messages are not enhanced first, and the app is not opened for a picture after the work. |

> Long sessions cost the most: at every step, the model reads all of it again. A fresh start with a short handoff is often the biggest saving.

### Savers from extensions

Anyone can make limit savers and share them on the Marketplace. They show under **From extensions**, each with a switch, **off until you turn it on**. **Find savers in the Marketplace** opens the Marketplace.

An extension lists its savers in its `extension.json`, under the key `savers`:

| Field | What it is |
|---|---|
| `id` | Required. A short id, unique in the extension. |
| `name` | Required. The name shown in Settings. |
| `about` | A line on what it does. |
| `fresh_at` | Fresh start when a session holds this many thousand tokens (kept between 50 and 2000). |
| `history` | How many messages to send (kept between 2 and 60). |
| `small_model` | `true` to use the small model for small jobs. |
| `note` | Up to 500 characters, added to the agent's instructions. |

```json
{
  "id": "tight-savers",
  "name": "Tight Savers",
  "version": "1.0.0",
  "description": "Smaller sessions for a small plan.",
  "apps": ["lab"],
  "savers": [
    {
      "id": "small-plan",
      "name": "Small plan",
      "about": "Short sessions and a short history",
      "fresh_at": 200,
      "history": 6,
      "small_model": true,
      "note": "Answer briefly. Read only the files you need."
    }
  ]
}
```

When several savers are on, the stricter number wins (the lower `fresh_at`, the shorter `history`), and every `note` is added.

> Aether Lab only reads these values. It never runs an extension's code.

## Themes and look

**Settings > General** has the themes as a grid of cards. **All**, **Fast** and **With effects** filter them; themes marked with a lightning bolt have effects that cost more to draw. **Show all** shows every one.

- Aether Lab starts in **Aether Night**.
- Its own themes: **Pixel Ember**, **Crimson Pixel**, **Ember Glass** and **Red Blueprint**.
- Every Aether theme works too, with its style: pixel, CRT, neon, blueprint, sketch, glass and brutal. See [Themes and settings](themes.md).

Also in **Look and motion**:

- **Size**: makes the whole window bigger or smaller (**Ctrl** and **+** or **-** work too).
- **Reduce motion**: no easing, pulsing or moving lights.
- **Animation speed**: how fast things move and fade.

## Pets

Little pixel animals visit now and then and walk along the status bar: a cat, a dog, a fox, a slime, a ghost and a chick. Click one to pet it, drag it to carry or throw it, and right-click for more (**Take a nap**, **Call another pet**...).

**Settings > Pets**:

- Pets on or off, and **How often** they visit: **Rare**, **Sometimes** or **Often**.
- **Keep pets on screen**: they stay instead of leaving after a visit (up to four).
- Talking in little bubbles.
- Which pets visit (none ticked: all of them), and each one's **skin**. **Any** gives a different one each visit.

The commands **Call a Pet Now**, **A Pet Peeks In**, **Send the Pets Away** and **Turn Pets On or Off** are in the command list. See [Pets](pets.md) for more.

## The Marketplace

**Settings > Marketplace** is the same [Marketplace](extensions.md) Aether Code and Game Maker use. Each card says which apps it works in ("Works in: Aether Code, Game Maker, Aether Lab").

- **For Aether Lab** lists what installs here: **themes**, **pet skins** and **limit savers**. **All apps** shows the rest, greyed.
- Press **Install**. A theme is in the theme grid at once; skins are in Settings > Pets.
- **Settings > Extensions** lists what you installed, with **Update** and **Remove**.

> Aether Lab takes only data from an extension (its themes, skins and savers). It never downloads or runs an extension's code.

## Keyboard shortcuts

Every key can be changed in **Settings > Shortcuts**: press **Change** and then the new keys. Keys used twice are outlined in yellow, and **Reset all shortcuts** brings back the defaults.

| Keys | What it does |
|---|---|
| Ctrl+O | Open a project |
| Ctrl+P | Find a file |
| Ctrl+Shift+P | Show all commands |
| Ctrl+, | Settings |
| Ctrl+1, Ctrl+2 | The Canvas, the Agent |
| Ctrl+S | Save |
| Ctrl+N | New file |
| Ctrl+W | Close the tab |
| Ctrl+Shift+T | Reopen a closed tab |
| Ctrl+Tab | Next tab |
| Alt+Left, Alt+Right | Back and forward through recent tabs |
| Ctrl+\\ | Split the editor |
| Ctrl+B | Show or hide the left pane |
| Ctrl+Alt+B | Show or hide the agent panel |
| Ctrl+J | Show or hide the bottom panel |
| F11 | Full-screen centre |
| Ctrl+` | Open the terminal |
| Ctrl+Shift+N | New task |
| Ctrl+Shift+R | Review changes |
| Ctrl+L | Focus the message box |
| Ctrl+E | Enhance the message |
| Ctrl+M | Choose a model |
| Delete, Insert, Backspace | Delete what is picked |
| F2 | Rename |
| Enter | Open what is picked |
| Ctrl+Z, Ctrl+Y | Undo, redo |
| Ctrl+C, Ctrl+X, Ctrl+V, Ctrl+D | Copy, cut, paste, duplicate |

Every text box has a right-click menu: **Undo**, **Redo**, **Cut**, **Copy**, **Paste** and **Select All**.

## Settings

**Ctrl+,** opens Settings. **Find a setting** searches every section.

| Section | What is in it |
|---|---|
| General | The theme, size and motion; keep the PC awake; show the app when done; say when it's done; enhance my messages; Changes; Thinking (effort); opening files in Aether Code. |
| Usage | What is left of each provider's limits, and the agent's tokens by day and by model. |
| Limit savers | Ways to use less of your limits (see [Limit savers](#limit-savers)). |
| Connectors | Every AI as cards. |
| Marketplace, Extensions | Themes, pet skins and savers to install, and what you installed. |
| Skills for AI | Aether's know-how for Claude Code, Codex and others. |
| Pets | Which pets visit, how often, their skins. |
| Shortcuts | Every key, changeable. |
| Models | Models on this PC, cloud keys, command-line agents, and what works with each. |
| Which model does what | The project's model for each mode, and how many runs at once. |
| This project | Task keys, Run it, the brief, document folders, paths never suggested, checks, instructions, the tracker file. |
| What agents may do | What agents can and cannot do (below). |
| Where things are kept | Aether Lab's folder and the project's records. |

### What agents may do

| Action | Allowed | How |
|---|---|---|
| Read project files | Yes | The files given as context; Claude Code may read the project and working folders. Never secrets. |
| Change or delete files | As you set | As **Changes** says. |
| Outside the project, `.git` | Never | Paths outside the project, `.git` and `.aether/local` are refused. |
| Run commands | Full auto | Only Claude Code, only with Full auto. |
| Commit | Full auto | Aether Lab commits the accepted files when the checks pass. Agents never push. |
| Network | Limited | The model's own provider, and Claude Code's web search. |
| Mark a task Done | Only you | |

### Usage

**Settings > Usage** shows each limit as a bar (how much is used, and when it resets), as each provider tells it with its answers, never guessed: Claude Code's 5-hour and weekly limits, Codex's from its logs, cloud services' rate limits, OpenRouter's credit. Models on your PC have no limit. Under it are the agent's tokens each day of the last 14 days, and by model.

### Where things are kept

- **In your project**, `.aether/`: `project.json`, `tasks.json`, `milestones.json`, `diagrams/`, `instructions.md`, `shots/` (screenshots of your app), and `local/` (earlier versions, conflicts and deleted diagrams, not meant for Git).
- **In `%APPDATA%\Aether Lab`**: threads, runs, copies of files, the review log, your encrypted keys and the layout. Never in a project.

> Every file is written beside the old one, checked, then swapped in, with the previous version kept in `.aether/local/history`. If a plan file changes outside Aether Lab while you change it here, both versions are kept and **This project** asks which to keep.

## Keeping the PC awake

**Settings > General > Keep the PC awake** is on by default: the PC does not sleep while Aether Lab is open. Switched off, the PC stays awake only while an agent works, the checks run, or a thread waits for a limit to reset.

**Say when it's done** has a voice say "Task completed", "Requires input" or "Stopped with an error", so you can walk away.

## Updates

When a new Aether Lab is installed while it is open, a card says **A new Aether Lab is ready**, with a 15-second count:

- **Restart now** closes it at once.
- **Later** waits until nothing is working: the agents and the checks are done, and your files are saved.

Before it closes, Aether Lab stops the agents and notes where it was. When it opens again, it goes on: the threads that were working are told "continue", waiting messages are sent, and a thread waiting for a limit still waits.

## Troubleshooting

- **"Not sent: no model to use"**: start Ollama or LM Studio, add a cloud key, or install and sign in to Claude Code in Settings > Connectors.
- **A model is not found**: press **Look again** in Connectors. Aether Lab never switches to another model behind your back: if the model fails, the run fails and says why.
- **The Web tab is blank**: WebView2 is missing. Install Microsoft Edge, or the WebView2 Runtime from Microsoft.
- **A message is too big**: take out some context, pick lines of a big file (`@file.rs:10-80`), or `/compact` the thread.
- **"Requires input"**: the agent asks you something, or changes wait for review.
