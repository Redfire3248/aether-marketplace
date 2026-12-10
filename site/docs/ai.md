# AI

Aether AI talks about your code, explains it, finds bugs, writes tests, changes the lines you pick, finishes your lines as you type, and writes your commit messages. It can run **on your own PC** (private, free, works offline) or use a **cloud model with your own key**.

## Open the AI panel

- **Ctrl+Shift+A** (**AI: Toggle Chat Panel**), or the **AI** button in the dock.
- The panel opens on the right. At the top: the **Server** (where the model runs) and the **Model**. In the middle, when the chat is empty: the **starters**. At the bottom: the box where you type.

### Ask something

1. Type your question in the box (**Ask about your code...**).
2. Press **Enter** to send. **Shift+Enter** starts a new line in your message.
3. The answer streams in as it is written, as Markdown with coloured code.
4. Press **Stop** to end an answer early.

Your messages show in the accent colour, the answers in cards. Each answer has:

| Button | What it does |
|---|---|
| Copy | Copies the answer. |
| Insert code | Puts the answer's code at the cursor in the open file. |
| Replace selection | Puts the answer's code in place of what you selected. |

**AI: New Chat** starts over with an empty chat.

### What the AI sees

- **The open file goes with your question**, or only the selected lines when you selected some. A chip over the box shows this; click it to leave the file out.
- **@file**: type `@` and a file name from your folder (like `@player.py` or `@styles.css`) to add that file too.

```text
@enemy.py why does the enemy stop moving after it turns?
```

Nothing else from your PC goes along.

### Starters

When the chat is empty, the panel offers starters: one click asks a good question, or puts the start of one in the box for you to finish. They change with what you are doing.

| With a file open | With no file open |
|---|---|
| Explain this file | Write a function |
| Find bugs | Explain an error |
| Improve this code | Find a command |
| Write tests | Teach me |
| Create a file for me | |

They ask for short answers, so they come back fast, even on a small local model.

## Models on your PC

A local model runs on your own computer. Nothing you send leaves your PC, it costs nothing, and it works without the internet. You need a program that runs models: **Ollama** or **LM Studio**. Aether finds them by itself.

> A local model needs memory. A 3B model runs on most PCs; a 7B or 8B model wants about 8 GB of RAM (or a graphics card with 6 GB or more). Bigger models are smarter but slower.

### Ollama

1. Install Ollama from [ollama.com](https://ollama.com), or in the terminal:

```powershell
winget install Ollama.Ollama
```

2. Get a model. In Aether's terminal:

```powershell
ollama pull qwen2.5-coder:7b
```

3. Open the AI panel. Aether finds Ollama and its models. If Ollama is installed but not running, the panel says so: press **Start Ollama** (or the command **AI: Start Ollama**).

Good models for code:

| Model | Size to download | Good for |
|---|---|---|
| `qwen2.5-coder:1.5b` | about 1 GB | Autocomplete on a slow PC |
| `qwen2.5-coder:7b` | about 4.7 GB | Chat and autocomplete about code |
| `qwen2.5-coder:14b` | about 9 GB | Better answers, with a strong PC |
| `llama3.2:3b` | about 2 GB | Quick general chat |
| `llama3.1:8b` | about 4.9 GB | General chat and explaining |
| `deepseek-coder-v2:16b` | about 9 GB | Harder code questions |
| `gemma3:4b` | about 3.3 GB | General chat on a small PC |

See every model at [ollama.com/library](https://ollama.com/library). `ollama list` shows the ones you have; `ollama rm name` deletes one.

### LM Studio

1. Install [LM Studio](https://lmstudio.ai) (or `winget install ElementLabs.LMStudio`).
2. In LM Studio, search for a model (for example "Qwen2.5 Coder 7B") and download it.
3. Go to its **Developer** page, load the model, and start the server. It listens on `http://localhost:1234`.
4. In Aether, open the AI panel. If the model does not show, use **AI: Detect Local Models**.

### Your own model server

Any server that speaks the OpenAI way works (llama.cpp's server, vLLM, LocalAI, Jan and others). Put its address in **Settings > AI > Your model server**, for example:

```text
http://localhost:8080/v1
```

The panel also offers this box when it finds no model.

### Pick the model

- In the panel: pick the **Server**, then the **Model**.
- Or **Settings > AI > AI model**: every model from every server and key found, in one list.
- **Settings > AI > Look for models** (**Look again**), or **AI: Detect Local Models**, asks Ollama, LM Studio and your server again, after you install a new model.

Picture models are never picked as the default: they are slow to load for chat.

## Cloud models with your own key

A cloud model is often stronger than a local one, but what you send goes to that company, and they may charge you for it. You bring your own key from the company; Aether does not sell or share one.

| Provider | Get a key at | Models listed first |
|---|---|---|
| Claude | console.anthropic.com | Claude Opus, Sonnet and Haiku |
| OpenAI / Codex | platform.openai.com | GPT-5, GPT-5 mini, GPT-5 Codex |
| Gemini | aistudio.google.com | Gemini 2.5 Pro and Flash |
| OpenRouter | openrouter.ai | Many companies' models with one key |
| Groq | console.groq.com | Llama, very fast |
| Mistral | console.mistral.ai | Mistral Large, Codestral |
| DeepSeek | platform.deepseek.com | DeepSeek Chat and Reasoner |
| xAI Grok | console.x.ai | Grok |

### Add a key

1. Open the AI panel and click the **key** button (or **Settings > AI > Cloud models**). With no model yet, the panel offers **Or use a cloud model with your key**.
2. Pick the provider. **Get a key** opens the page where you make one.
3. Paste the key into the box (it shows as dots) and press **Save** or **Enter**.
4. The provider shows in the model list: its well-known models first, then the rest your account can use.

**Remove** takes the key away from this PC.

### How your key is kept

- The key is **encrypted by Windows** for your user account and kept in its own file in Aether's folder.
- It is **never written to the settings**, so **Export Settings** can never include it, and you can share your settings file safely.
- Aether only ever shows its **last four characters**.
- When Aether calls the provider, the key is handed to the request over its input, not on a command line where other programs could read it.

> Never paste a key into a chat, a file in your project, or a commit. If one leaks, delete it on the provider's page and make a new one.

### Claude Code and Codex with your plan

If you have a Claude or ChatGPT plan, you can use it with no key:

| Tool | Install | Sign in |
|---|---|---|
| Claude Code | `npm install -g @anthropic-ai/claude-code` | run `claude` once in the terminal |
| Codex | `npm install -g @openai/codex` | `codex login` |

Once installed, they show in the model list. In Aether's chat they answer questions only: they can't change your files or run commands from there. If one is not signed in, Aether says which command to run.

## AI on your code

These are in the command palette (**Ctrl+Shift+P**, type "AI") and in the editor's right-click menu under **Aether AI**:

| Command | What it does |
|---|---|
| AI: Explain Code | Explains the selection (or the file) in plain words. |
| AI: Find Bugs | Lists risky spots, each with a fix. |
| AI: Write Tests | Writes unit tests for the code, in its language's usual style. |
| AI: Fix Problems in File | Sends the Problems the language server found, and gets fixes. |
| AI: Edit Selection with Instruction (**Ctrl+Alt+E**) | You say what to change; the AI rewrites the selected lines. |
| AI: Add Documentation Comments | Adds doc comments without changing what the code does. |
| AI: Refactor Selection | Makes the selection clearer and faster without changing what it does. |
| AI: Write Commit Message | Writes a commit message from your changes. |

The **Explain with AI** button at the right of the tab bar does Explain Code for the open file.

### Edit the selection

1. Select the lines you want changed.
2. Press **Ctrl+Alt+E**.
3. Say what to do, for example: "use a dictionary instead of the if chain", "add type hints", "handle an empty list".
4. Press **Enter**. The AI rewrites only the selected lines, in place.
5. Not what you wanted? **Ctrl+Z** puts the old lines back in one step.

**Add Documentation Comments** and **Refactor Selection** work the same way, with the instruction already written.

### Commit messages

1. Make your changes and open **Source Control** (**Ctrl+Shift+G**).
2. Run **AI: Write Commit Message**.
3. The AI reads what changed (and the new files) and writes a message into the message box. Read it, change it if you like, and commit.

## Autocomplete

AI autocomplete finishes your line as you type. After a short pause at the end of a line, the code around the cursor goes to the model, and its suggestion shows in grey at the cursor.

- **Tab** takes the suggestion.
- Keep typing to ignore it.
- **AI: Toggle Autocomplete**, or **Settings > AI > AI autocomplete**, turns it off and on.
- With a local model, it uses the model you picked. With a cloud key, it uses the provider's quick model (like Claude Haiku or Gemini Flash).
- If no model is ready, turning it on says so: start Ollama or LM Studio, or add a cloud key.
- **Lite mode** turns autocomplete off.

> With a cloud model, every suggestion is a request, and requests can cost money. A small local model such as `qwen2.5-coder:1.5b` is the best fit for autocomplete: fast and free.

## Settings

**Settings > AI**:

| Setting | What it does |
|---|---|
| AI model | The model chat and autocomplete use. |
| Look for models | Asks Ollama, LM Studio and your server again. |
| AI autocomplete | Grey suggestions at the cursor; Tab takes one. |
| Your model server | The address of an OpenAI-style server. |
| Cloud models | Add or remove keys. |

## Privacy

- **Local models**: nothing leaves your PC. Aether talks to Ollama or LM Studio on `localhost` only.
- **Your own server**: what you send goes to the address you gave.
- **Cloud models**: your question, the open file (or selection) and any `@files` go to that company, under its rules. Leave the file out with the chip, and don't send secrets.
- **Keys** are encrypted by Windows, never in the settings or their export, and only their last four characters are shown.
- Aether has no account and no AI server of its own; it does not see your chats.

## Agents and Claude

- **An AI that changes files and runs commands for you** (an agent) is **Aether Lab**, the AI app of the Aether family. See [Aether Lab](lab.md). An agent inside Aether Code's panel is coming.
- **Making games with Claude**: Game Maker sets up a game folder so Claude Code can read the engine's guide, change your scenes and test the game. See [The game engine](games.md).
- The command **Add the Aether Skills to Claude Code** puts Aether's skills (games, pixel art, sound, Aether Script, publishing) into Claude Code, and **Prompt for a New Claude Session** gives a ready prompt.

## When it does not work

| You see | What to do |
|---|---|
| No AI model yet | Install Ollama or LM Studio and get a model, or add a cloud key. |
| Ollama is installed but not running | Press **Start Ollama**. |
| A model you pulled does not show | **AI: Detect Local Models**. |
| Very slow answers | Pick a smaller model, close big programs, or use a cloud model. |
| The provider says the key is wrong, has no credit, or the model does not exist | Check the key on the provider's page, add credit, or pick another model. Aether shows the provider's message as it is. |
| Claude Code or Codex says to sign in | Run `claude` or `codex login` in the terminal once. |
