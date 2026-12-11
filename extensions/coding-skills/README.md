# Coding Skills

Skills that make an AI agent work the careful way on code: find the real cause of a bug, test before saying done, refactor in small steps.

## Skills

- **add-logging**: Add useful logging to a program so problems can be found later - log files, levels, timestamps, error details - instead of scattered print statements.
- **automate-task**: Write a safe script that automates a boring computer task - renaming or sorting files, cleaning folders, downloading things, filling spreadsheets, sending reminders, running something on a schedule - on Windows, Mac or Linux.
- **better-prompt**: Turn a rough idea into a clear, detailed prompt or instructions for an AI (Claude, ChatGPT, image generators, coding agents) or a CLAUDE.md / system prompt / skill file.
- **browser-extension**: Build a Chrome/Edge/Firefox browser extension (Manifest V3) - popups, buttons, changing web pages, blocking things, shortcuts, saving settings - and load it for testing.
- **build-a-website**: Build a good-looking, working website, landing page, portfolio, dashboard or web app UI that looks good on phones and computers.
- **command-helper**: Give or explain terminal commands for Windows cmd, PowerShell, Mac or Linux - what a command does, how to do something from the command line, and whether it is safe to run.
- **convert-code**: Translate code from one programming language, framework or version to another (Python to JavaScript, JS to TypeScript, Python 2 to 3, jQuery to plain JS, class components to hooks, etc.) so it works the same.
- **data-analysis**: Analyse data from CSV, Excel, JSON or logs - clean it, find answers, totals and trends, make clear charts and explain what it means.
- **database-help**: Design, query and fix databases - SQLite, PostgreSQL, MySQL, MongoDB, Firebase - including tables, SQL queries, slow queries, migrations and backups.
- **debug-anything**: Find and fix the real cause of any bug, crash, wrong output or "it doesn't work" in any language, step by step instead of guessing.
- **dependency-fix**: Fix package install and version problems - pip/npm install errors, "No module named", version conflicts, "Microsoft Visual C++ required", wrong Python version, broken virtual environments, lockfiles.
- **deploy-app**: Put a website, web app, API or bot online so others can use it - choosing a host (GitHub Pages, Netlify, Vercel, Cloudflare, Render, Railway, Fly.io, a VPS), setting environment variables, domains and HTTPS.
- **explain-error**: Read an error message, traceback, red text, crash log or warning and explain in plain words what it means, why it happened and exactly how to fix it.
- **fix-layout**: Fix CSS and page layout problems - things not centred, overlapping, overflowing, wrong on phones, sideways scrolling, flexbox/grid confusion, z-index, broken in dark mode.
- **git-rescue**: Help with git safely - undo a mistake, recover lost work, fix a merge conflict, sort out branches, explain what git did, push/pull problems.
- **make-a-bot**: Build a chat bot for Discord, Telegram, Slack or WhatsApp (official APIs) - commands, buttons, messages, AI replies - and keep it running.
- **make-a-game**: Make a fun, playable game - browser (HTML5 canvas/JS), Python (pygame), or help with Roblox (Luau) and Unity/Godot scripts - starting with a small playable version and adding features step by step.
- **make-a-plan**: Turn a big or vague goal into a clear, small-step plan before starting - for coding projects, big features, studying, events, business ideas or any multi-step job.
- **make-exe**: Turn a Python script into a Windows .exe (or Mac/Linux app) that runs on computers without Python, using PyInstaller - with an icon, no console window, and bundled files.
- **new-project**: Start a new coding project the right way - folder layout, git, .gitignore, virtual environment or package.json, README, a first runnable version and a test.
- **refactor-safely**: Clean up, reorganise, rename or split messy code without changing what it does, in small checked steps.
- **regex-helper**: Write, explain, test and fix regular expressions (regex) for finding, checking or replacing text in Python, JavaScript, editors or grep.
- **secure-code**: Write and check code so it doesn't leak passwords or keys, can't be hacked through user input, and keeps personal data safe - logins, forms, file uploads, servers, bots, databases.
- **speed-it-up**: Make slow code, scripts, apps, web pages or startups faster by measuring first and fixing the real bottleneck.
- **understand-codebase**: Quickly learn an unfamiliar project - what it does, how it is organised, how to run it, where the main pieces are - and explain it simply.
- **use-an-api**: Connect code to a web API or service (weather, OpenAI/Anthropic, Discord, Telegram, Spotify, Google, payment, any REST/JSON API) safely - keys in .env, error handling, timeouts, rate limits.
- **verify-before-done**: Before saying a task is finished, check the work really does what was asked - run it, test it, re-read the diff - and report honestly what was and wasn't checked.
- **web-scraper**: Get data from websites responsibly - an official API first, otherwise requests + BeautifulSoup, or Playwright for pages that need JavaScript - and save it to CSV/JSON.
- **windows-fix**: Fix Windows PC problems and do Windows tasks safely - slow PC, full disk, apps not opening, Python/PATH problems, startup programs, drivers, Wi-Fi, sound, permissions, PowerShell or .bat scripts.
- **write-docs**: Write clear documentation for code - README files, setup guides, docstrings, comments, usage examples, changelogs.
- **write-tests**: Write useful automated tests for any code (pytest, Jest/Vitest, Go, etc.) that catch real bugs, following the project's existing test style.

## How to use them

Install the pack from the Marketplace. In Aether Lab the agent picks the skill that fits each message, with any model (local ones too); write `$name` in a message to pick one yourself. Each skill is a folder with a SKILL.md, the open skill format, so the folders also work in Claude Code (`~/.claude/skills`) and Codex (`~/.codex/skills`).
