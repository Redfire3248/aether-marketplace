---
name: debug-anything
description: Find and fix the real cause of any bug, crash, wrong output or "it doesn't work" in any language, step by step instead of guessing. Use when the user says something is broken, not working, crashing, giving the wrong result, or a fix "didn't work".
---

# Debug anything

Guessing wastes time. Find the cause, then fix it once.

## Steps

1. **Get the facts.** What did the user expect? What happened instead? The
   exact error text, the command they ran, what changed recently. Read the
   full error, especially the last lines of a traceback and the first line
   that points into the user's own code.
2. **Reproduce it.** Run the same thing yourself and see the same failure.
   If you can't run it (needs their hardware, login, phone, OS), say so and
   ask for the output you need.
3. **Make it small.** Cut away everything not needed to show the bug: a
   smaller input, one function, one request.
4. **Form one guess and test it.** Add a print/log, check a value, read the
   code path. Change one thing at a time. Write down what you ruled out.
5. **Find the root cause,** not the symptom. "It crashes because `x` is
   `None`" is a symptom; *why* is it `None`? Keep asking why until you reach
   something that can be fixed.
6. **Fix it simply.** The smallest change that fixes the cause. Don't hide
   the error with a broad `try/except` or by deleting the check.
7. **Prove it.** Run the reproduction again: it must pass now. Run the
   project's tests. Add a test for this bug if the project has tests.
8. **Remove your debug prints.**

## Tell the user

- What was wrong (one line, plain words).
- What you changed (file and line).
- How you checked it works, or what you could *not* check.

## Common causes to check early

- Wrong file/version actually running (old build, other folder, cache).
- Typos in names, paths, environment variables, keys.
- Wrong types: string vs number, `None`, empty list.
- Off-by-one, wrong order of steps, a missing `await`.
- Missing package, wrong Python/Node version, wrong virtualenv.
- Permissions, firewall, port already in use, file locked (Windows).
