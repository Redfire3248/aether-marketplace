---
name: add-logging
description: Add useful logging to a program so problems can be found later - log files, levels, timestamps, error details - instead of scattered print statements. Use when the user says "I don't know what it's doing", "it fails sometimes", "add logs", or a background/hidden program fails silently.
---

# Add good logging

## Python

```python
import logging
from logging.handlers import RotatingFileHandler

log = logging.getLogger("myapp")

def setup_logging(path="myapp.log", level=logging.INFO):
    handler = RotatingFileHandler(path, maxBytes=1_000_000, backupCount=3,
                                  encoding="utf-8")
    handler.setFormatter(logging.Formatter(
        "%(asctime)s %(levelname)-7s %(name)s: %(message)s"))
    root = logging.getLogger()
    root.setLevel(level)
    root.addHandler(handler)
    root.addHandler(logging.StreamHandler())
```

Call `setup_logging()` once at startup; in other files use
`log = logging.getLogger(__name__)`.

Node: use `console.error` for errors at minimum, or `pino`/`winston` for
files and levels.

## What to log

- **INFO:** start/stop, settings in use (not secrets), each big step
  ("connected to phone", "loaded 120 files").
- **WARNING:** something odd but handled (retrying, falling back).
- **ERROR:** failures, with the full traceback: `log.exception("upload
  failed")` inside `except`.
- **DEBUG:** detailed values, off by default.

## Rules

- Never log passwords, keys, tokens or private personal data.
- Background threads/loops: catch errors, log them, keep going. A thread that
  dies silently is the worst bug to find.
- Programs run without a console (`pythonw`, services, scheduled tasks)
  **must** log to a file, or errors vanish.
- Rotate log files so they can't fill the disk.
- Replace leftover `print` debugging with `log.debug`.
