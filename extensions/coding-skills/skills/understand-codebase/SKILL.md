---
name: understand-codebase
description: Quickly learn an unfamiliar project - what it does, how it is organised, how to run it, where the main pieces are - and explain it simply. Use when opening a new repo, when the user asks "how does this project work", "where is the code for X", or before a big change in code you haven't seen.
---

# Understand a codebase fast

Don't read every file. Read the right ones.

## Steps

1. **Top level first:** list files (`ls`, `git ls-files | head -200`). Read
   `README`, `CLAUDE.md`, `docs/`, `CONTRIBUTING`.
2. **Find the type and tools:** `package.json`, `pyproject.toml`,
   `requirements.txt`, `go.mod`, `Cargo.toml`, `pom.xml`/`build.gradle`,
   `Dockerfile`, CI files in `.github/workflows/`. These tell you the
   language, how to run, test and build.
3. **Find the entry point:** `main.py`, `app.py`, `index.js`, `src/main.*`,
   the `"scripts"` in `package.json`, `if __name__ == "__main__"`.
4. **Follow one real flow** end to end (one request, one command, one
   button click) rather than reading files in order.
5. **Use search, not reading:** `grep -rn "function_name"`, look at file
   sizes (`wc -l`) and skip huge or vendored files (`*.min.js`, `vendor/`,
   `node_modules/`, generated code).
6. **Check recent history:** `git log --oneline -20` shows what is active.

## Give the user a map

```
What it is: one sentence.
How to run: command.
How to test: command.
Main parts:
- folder/file: job
- ...
How a typical X flows: A -> B -> C
Watch out for: surprises, huge files, things that need special hardware/keys.
```

Keep it to one screen. Offer to save it as a `CLAUDE.md` if the project has
none.
