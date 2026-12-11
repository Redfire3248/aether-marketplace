---
name: write-docs
description: Write clear documentation for code - README files, setup guides, docstrings, comments, usage examples, changelogs. Use when the user asks for a README, docs, comments, "explain how to use this", or a project has no instructions.
---

# Write documentation

## README (most important)

```
# Project name
One or two sentences: what it does and who it's for.

## Features        (short bullet list)
## Requirements    (OS, Python/Node version, accounts, hardware)
## Install         (exact commands, copy-pasteable, in order)
## Usage           (the most common commands/examples, with real output)
## Configuration   (settings and .env keys, with defaults)
## Troubleshooting (common errors -> fix)
## License
```

Rules:
- Write for someone who has never seen the project.
- **Test every command** you write in the README, or say it is untested.
- Show, don't tell: a real example beats a paragraph.
- Keep it up to date: remove docs for deleted features.

## Docstrings and comments

- Docstrings say **what** a function does, its inputs, output and errors,
  in the project's existing style (Google, NumPy, JSDoc...).
- Comments explain **why**, not what the code obviously does.
  Good: `# retry: the API sometimes drops the first request`.
  Bad: `# add 1 to i`.
- Don't comment every line. Match how much the rest of the code comments.

## Changelog

Newest first; for each version: Added / Changed / Fixed, written for users
("Login no longer fails with emails containing +").
