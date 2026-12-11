---
name: new-project
description: Start a new coding project the right way - folder layout, git, .gitignore, virtual environment or package.json, README, a first runnable version and a test. Use when the user says "start a new project", "make me an app/bot/tool from scratch", "set up a Python/Node project".
---

# Start a new project

## 1. Agree on the basics (ask only if unclear)

- What it does, in one sentence.
- Where it runs: Windows PC, phone, browser, server.
- Language: pick the simplest that fits. Python for scripts, bots,
  automation, data. HTML/JS for anything in a browser. Node/TypeScript for
  web servers and web apps.

## 2. Create the skeleton

**Python**
```
myproject/
  myproject/__init__.py
  myproject/main.py
  tests/test_main.py
  requirements.txt
  README.md
  .gitignore
  .env.example
```
```bash
python -m venv .venv
# Windows: .venv\Scripts\activate    Mac/Linux: source .venv/bin/activate
pip install -r requirements.txt
```

**Web page:** `index.html`, `style.css`, `script.js`. No build tools unless
needed.

**Node:** `npm init -y`, `src/`, `tests/`, scripts for `start` and `test`.

## 3. Always include

- `.gitignore` for the language plus `.env`, `.venv/`, `node_modules/`,
  `__pycache__/`, logs, build output, personal data files.
- `.env.example` listing needed keys with fake values. Real keys go in
  `.env` and are never committed.
- `README.md`: what it is, how to install, how to run, how to test.
- `git init` and a first commit.

## 4. First version

Make the smallest version that runs end to end ("hello world" through the
whole path), run it, then add features one at a time. Pin package versions
once it works.
