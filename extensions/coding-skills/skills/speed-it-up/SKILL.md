---
name: speed-it-up
description: Make slow code, scripts, apps, web pages or startups faster by measuring first and fixing the real bottleneck. Use when the user says something is slow, laggy, freezes, uses too much CPU/RAM, or takes too long to start.
---

# Make it faster

Never guess where the time goes. Measure.

## Steps

1. **Measure the baseline.** Time the slow thing the same way each run:
   - Python: `python -m cProfile -s cumtime script.py | head -40`, or
     `time.perf_counter()` around suspect parts.
   - Node: `console.time()`, `node --prof`.
   - Browser: DevTools → Performance and Network tabs, Lighthouse.
   - Whole program: `time <command>` (or `Measure-Command { ... }` in PowerShell).
2. **Find the top 1–2 hotspots.** Usually 80% of the time is in one place.
3. **Fix the biggest one with the simplest change.** Common wins:
   - Doing work in a loop that could be done once (move it out, cache it).
   - Many small network/database calls → batch them; add timeouts.
   - Wrong data structure: `in list` inside a loop → use a `set`/`dict`.
   - Loading big models/files/libraries at startup → load lazily, in the
     background, or once and reuse.
   - Blocking the UI/main loop → move slow work to a thread/worker/async.
   - Re-reading or re-downloading the same thing → cache it.
   - Web pages: huge images, too much JS, no caching.
4. **Measure again** and report before/after numbers.
5. **Stop when it's fast enough.** Don't make code unreadable for tiny gains.

Check the result is still correct (`verify-before-done`).
