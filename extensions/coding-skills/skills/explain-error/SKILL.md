---
name: explain-error
description: Read an error message, traceback, red text, crash log or warning and explain in plain words what it means, why it happened and exactly how to fix it. Use when the user pastes an error, a screenshot of an error, or asks "what does this error mean".
---

# Explain an error

## Steps

1. **Find the important line.** In a Python traceback it is the *last* line
   (the error type and message) plus the deepest line that is in the user's
   own files. In JavaScript/Node, the first line and the first stack frame in
   their code. In compiler output, the *first* error (later ones are often
   caused by it).
2. **Say what it means** in one plain sentence.
   `ModuleNotFoundError: No module named 'requests'` → "Python can't find the
   `requests` package; it isn't installed in the Python you're running."
3. **Say why it probably happened** for *this* user, using their code and
   files if you have them. If there are several likely reasons, list the top
   two or three, most likely first.
4. **Give the fix** as exact steps or commands they can copy. If you have
   access to the project, check the fix (run it) instead of only describing it.
5. **If it's only a warning,** say whether it is safe to ignore.

## Answer shape

```
What it means: ...
Why: ...
Fix:
1. ...
2. ...
```

Keep it short. Use `debug-anything` if the cause isn't clear from the error.
