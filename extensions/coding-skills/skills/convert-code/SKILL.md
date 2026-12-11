---
name: convert-code
description: Translate code from one programming language, framework or version to another (Python to JavaScript, JS to TypeScript, Python 2 to 3, jQuery to plain JS, class components to hooks, etc.) so it works the same. Use when the user asks to "convert", "rewrite in", "port to" or "upgrade" code.
---

# Convert code to another language

## Steps

1. **Understand the original first.** What does it do, what are its
   inputs/outputs, edge cases, side effects (files, network)? If possible, run
   it and save some example inputs and outputs.
2. **Write it the target language's way,** not a word-by-word copy:
   use its normal naming (snake_case vs camelCase), standard library, error
   handling, async style and project layout.
3. **Map the libraries:** find the common equivalent (`requests` →
   `fetch`, `pandas` → no direct match: say so and pick an option).
4. **Watch for differences that cause silent bugs:**
   - integer vs float division, number size limits,
   - string/unicode handling, indexing, slicing,
   - truthiness (`0`, `""`, `[]` are falsy in Python; `[]` is truthy in JS),
   - mutable defaults, copying vs referencing,
   - async/await and event loops,
   - dates, time zones, sorting rules.
5. **Prove it's the same:** run both versions on the saved examples and
   compare outputs. Port the tests too if there are any.
6. **List what changed or couldn't be converted exactly.**

For big projects, convert one module at a time and keep the program working
between steps.
