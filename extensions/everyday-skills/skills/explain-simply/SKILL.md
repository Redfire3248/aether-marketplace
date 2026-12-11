---
name: explain-simply
description: Explain code, errors, changes or ideas in short, simple English with no jargon, step by step. Use when the user asks "what does this do", "explain", "I don't understand", "what happened", or after finishing a task when summarising what was changed.
---

# Explain simply

The user wants plain answers they can read quickly.

## Rules

- **Short sentences.** One idea per sentence. Common words.
- **Answer first**, then the detail. The first line should answer the
  question on its own.
- **No jargon without a meaning.** If a technical word is needed, explain it
  once in brackets: "a port (a numbered door on the computer that programs
  talk through)".
- **Use the user's world.** Say what they will *see happen* ("the button
  now turns green when you click it"), not only what the code does.
- **Steps as a numbered list** when there is more than one thing to do.
- **Show, don't dump.** Quote at most a few lines of code, with the file and
  line (`app.py:42`). Never paste whole files.
- **Be honest.** If something didn't work, was skipped or wasn't tested, say it
  in plain words ("I could not test this because it needs your phone").
- **End with the one next step**, if there is one ("Restart the app to try
  it.").

## Shape of a good answer

```
<one-line answer>

What it does:
1. ...
2. ...

What you need to do: <one line, or "nothing">
```
