---
name: better-prompt
description: Turn a rough idea into a clear, detailed prompt or instructions for an AI (Claude, ChatGPT, image generators, coding agents) or a CLAUDE.md / system prompt / skill file. Use when the user asks to "write a prompt", "improve my prompt", "make a CLAUDE.md", "write instructions for an AI/agent", or "make a skill".
---

# Write a better prompt

## A good prompt says

1. **Role and goal:** what the AI is helping with and what a great result
   looks like.
2. **Context:** who it's for, background facts, files or data it should use.
3. **The task, step by step** if order matters.
4. **Rules:** must do / must not do, length, tone, language, format.
5. **Output format:** exact shape (bullets, table, JSON with field names,
   code only, a file).
6. **Examples:** one or two of good output, if style matters.
7. **What to do when unsure:** ask, or state assumptions.

## Steps

1. Read the user's rough version; ask at most one or two questions about
   what's missing and important.
2. Write the improved prompt in a copyable block.
3. Keep it as short as possible while complete. Positive instructions ("do
   X") work better than long lists of "don't".
4. Add a line on what you changed and why.

## Special formats

- **Image prompts:** subject, style, lighting, camera/angle, colours,
  mood, aspect ratio.
- **CLAUDE.md:** how to run/test/build, project map, code style, rules
  (what never to do), gotchas. Short; facts, not essays.
- **Claude Code skill:** a folder with `SKILL.md`, frontmatter `name` and a
  `description` that says *what it does* and *when to use it* (the trigger
  words people will actually say), then short step-by-step instructions.
