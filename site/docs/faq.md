# Questions and answers

Short answers to the questions people ask most. Each one links to the guide with the details.

## About Aether

### What is Aether?

A family of apps for making things, with one look and the same themes, keys, AI and Marketplace:

- **Aether Code**: the code editor.
- **Aether Game Maker**: 2D and 3D games, with their art, sound and menus.
- **Aether Lab**: plan a project and build it with an AI agent.
- **Aether Studio**: videos, pictures, sound and motion, and PDFs (being made now).

And **Aether Script**, Aether's own easy programming language. See [Welcome](start.md).

### Is Aether Script an app?

No, it is a language. Aether Code and Game Maker run it by themselves (press **F5** on a `.aes` file), and games are scripted with it. To use it anywhere else there is the `aes` command, a window runner and a VS Code extension. See [Aether Script](aether-script.md).

### Which app should I install?

For code, **Aether Code**. For games, **Aether Game Maker**. To plan and build with AI, **Aether Lab**. For video, photos or PDFs, **Aether Studio**. Not sure? Start with Aether Code: it opens almost any file. See [Which one do I need?](start.md#which-one-do-i-need).

### Can I install more than one?

Yes. Each app installs on its own, with its own settings, and they work side by side. They share Marketplace extensions (a theme pack installed in one shows in the others).

## Cost and accounts

### Is it free?

Yes. Every app is free to download and use, with every feature, and no time limit. There are no ads.

The only things that may cost money are not Aether's: a **cloud AI** model is paid to its company with your own key (local models are free), and **Premium themes**, which are coming, will be an optional extra. Nothing in Aether will ever need them.

### Do I need an account?

No. There is no sign-up, no sign-in and no email. You only sign in to other services when you use them: GitHub to publish, or a cloud AI company for its key.

### Are there Premium themes?

A few Premium themes (Obsidian Gold, Porcelain, Midnight Orchid and Opal) are shown in their own pack, locked, and a licence key will unlock them. Premium themes and keys are coming; every other theme is free. See [Premium themes](themes.md#premium-themes).

## Privacy

### Does it work offline?

Yes. Everything works without the internet: the editor, running and debugging code, the game engine and its studios, local AI, Aether Studio. The internet is only used for:

| What | When |
|---|---|
| Updates | The app asks GitHub for a newer version when it opens and every 4 hours (you can turn this off). |
| The Marketplace | When you open it. |
| Cloud AI | Only when you pick a cloud model. |
| Things you ask for | Searching the web, GitHub, publishing a game. |

### Is my code private?

Yes. Your files stay on your PC. Aether does not upload your code, has no account to send it to, and collects no usage data: no tracking, no analytics.

Your code only leaves your PC when **you** send it:

- To a **cloud AI** model you picked (Claude, OpenAI, Gemini and others), when you ask it something. That company then has what you sent, under its own rules. Use a **local model** (Ollama or LM Studio) and nothing leaves your PC at all.
- To **GitHub**, when you push or publish.

See [AI: Privacy](ai.md#privacy).

### Where are my API keys kept? Are they safe?

Keys are encrypted by Windows for your user, and kept in their own file, never in the settings. They are never in a settings export, never in a project, and only their last four characters are ever shown. Another Windows user cannot read them.

### Does Aether send anything about me?

No. When it looks for updates, it asks GitHub's public releases page, like a browser would. It sends nothing about you, your files or how you use the app.

## Computers

### Does it work on a Mac or on Linux?

Not yet. The new apps are native Windows programs, built for Windows first. Mac and Linux versions come later.

### What PC do I need?

Windows 10 or 11 (64-bit), 4 GB of memory (8 GB is better), graphics with OpenGL 3.3 or DirectX 12, and about 200 MB for each app. Most PCs from the last ten years are fine. The full table is in [What your PC needs](install.md#what-your-pc-needs).

### Do I need admin rights?

No. Each app installs for your Windows user only, into your own Programs folder. It works on a school or work PC where you cannot install for everyone (if your school or work allows it).

### Will it run on an old or slow PC?

Usually, yes. The apps are native, start in a moment and use little memory. On an older PC, turn on **Lite mode** (**Settings > Look**), pick a theme that is not marked **May be slow**, and use a small local AI model or a cloud one. See [The app is slow](troubleshooting.md#the-app-is-slow).

### Can I use it on a tablet or phone?

The apps are for Windows PCs, so a Windows tablet works. Phones are not supported. But games you make in Game Maker can be played on phones, and the App Maker builds Android apps.

## AI

### Which AI does Aether use?

The one you choose:

| Kind | Examples | Cost | Your code goes to |
|---|---|---|---|
| **On your PC** | Models from Ollama or LM Studio (Qwen Coder, Llama, Gemma...) | Free | Nowhere: it stays on your PC |
| **Your own server** | Anything that speaks the OpenAI way (llama.cpp, vLLM, LocalAI, Jan) | Free | Your server |
| **Cloud, with your key** | Claude, OpenAI, Gemini, OpenRouter, Groq, Mistral, DeepSeek, xAI | Paid to that company | That company |

Aether Lab also works with **Claude Code**, **Codex** and **Gemini CLI**, so you can build with your Claude, ChatGPT or Google plan. See [AI](ai.md) and [Aether Lab](lab.md#connect-an-ai).

### Do I have to use AI?

No. AI is there when you want it, and never needed. Without a model, nothing changes except that the AI panel tells you how to get one. You can turn AI autocomplete off with one click in the status bar.

### Does Aether have its own AI model?

No. Aether finds the models you have (local or cloud) and talks to them. It does not sell AI, so you pay nothing to Aether for it.

## Making things

### Can I sell the games and apps I make?

Yes. What you make with Aether is yours: games, apps, programs, art, music and videos. You can sell them, give them away or publish them anywhere, with no fee to Aether and no "made with" screen added to your game. (When you publish a game to GitHub Pages from Aether, its repository's description says "Made with Aether"; you can change that.)

Just check the rules of anything else you put in it: fonts, sounds or pictures you got from somewhere else, and the terms of any AI service you used.

### Can I use Aether for work or school?

Yes, for anything. It is free for everyone, including companies and schools.

### What can Aether Code open?

Almost anything: code in every common language, Markdown, JSON, CSV, pictures, PDFs and more. See [The code editor](editor.md) and [PDFs and other files](documents.md).

### Can I open my VS Code themes and snippets?

Yes. Aether Code installs colour themes, snippets and languages from VS Code extensions (from Open VSX). VS Code extensions that run their own code need VS Code itself. See [Extensions](extensions.md#vs-code-themes-and-languages).

### Can I make my own themes and extensions?

Yes. A theme is a few lines of colours; an extension is a folder with two files. Share them on the Marketplace for everyone. See [Make your own theme](themes.md#make-your-own-theme) and [Making extensions](API.md).

## Updates and data

### How do updates work?

Each app looks for a new version when it opens and every 4 hours, downloads it, checks it, and installs it quietly while you work. A small note then offers **Restart now**. You can turn this off. See [Updates](install.md#updates).

### Will an update delete my work or settings?

No. An update replaces only the app. Your settings, extensions, keys, projects and games stay.

### How do I move to a new PC?

Export your settings to a file, copy it over, and import it. Keys stay behind on purpose: add them again. See [Move your settings to another PC](install.md#move-your-settings-to-another-pc).

### How do I uninstall?

Windows' **Settings > Apps > Installed apps**, then **Uninstall** on the app. Your settings stay, in case you come back. See [Uninstall](install.md#uninstall).

## Help

### Something is broken. What do I do?

See [When something goes wrong](troubleshooting.md). Most problems have a fix there: graphics, slow themes, running code, AI, updates and settings.

### How do I get help or report a bug?

- **In the app**: **Ctrl+Shift+P** finds every command; **Keyboard Shortcuts** (**Ctrl+Alt+K**) lists every key; the **Aether Script Guide**, **How Debugging Works** and **How to Make an Aether Extension** open from the command palette.
- **These docs**: search them with the box at the top of the list.
- **Report a bug or ask for a feature**: on [Aether's GitHub page](https://github.com/Redfire3248/aether). What to include is in [Report a bug](troubleshooting.md#report-a-bug).
- **Extensions**: on the [Marketplace's GitHub page](https://github.com/Redfire3248/aether-marketplace).

### Is Aether open source?

The Marketplace and its extensions are on GitHub for anyone to read and add to. The apps' own code is kept private for now; their installers and releases are public on GitHub.
