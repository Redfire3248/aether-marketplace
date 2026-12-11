---
name: refactor-safely
description: Clean up, reorganise, rename or split messy code without changing what it does, in small checked steps. Use when the user says "clean this up", "make this code better/shorter/readable", "split this big file", "rename X everywhere", or "refactor".
---

# Refactor safely

A refactor changes the shape of code, **not** its behaviour.

## Steps

1. **Make a safety net first.** Run the existing tests. If the code has none,
   write a few quick tests that pin today's behaviour (or at least record the
   current output of a run) before changing anything.
2. **Small steps.** One kind of change at a time: rename, then extract a
   function, then move a file. Run tests after each step.
3. **Find every user** of what you rename or move: `grep -rn "old_name"` in
   all file types (code, HTML, config, scripts, docs), not only `.py`/`.js`.
4. **Match the project's style.** Don't introduce new patterns, frameworks
   or folder layouts the project doesn't use.
5. **Don't mix in new features or bug fixes.** If you find a bug, note it and
   tell the user; fix it separately.
6. **Delete dead code** only when you've confirmed nothing uses it.

## Good targets

- Long functions (do one job each), deep nesting (return early),
  duplicated blocks (one shared helper), unclear names, magic numbers (named
  constants), giant files (split by topic).

## Not worth it

- Changing working code only for taste, adding layers "for the future",
  reformatting a whole file in the same change as a real edit (makes review
  impossible).

Finish with `verify-before-done`.
