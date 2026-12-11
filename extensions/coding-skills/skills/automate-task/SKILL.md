---
name: automate-task
description: Write a safe script that automates a boring computer task - renaming or sorting files, cleaning folders, downloading things, filling spreadsheets, sending reminders, running something on a schedule - on Windows, Mac or Linux. Use when the user says "automate", "do this for all my files", "every day at", "make a script that".
---

# Automate a task safely

## Steps

1. **Pin down the task.** Which folder/files/site? What exactly should happen
   to each item? Ask for one real example of before → after.
2. **Choose the tool:**
   - Python for most things (works everywhere; `pathlib`, `shutil`, `csv`,
     `openpyxl`, `requests`, `schedule`).
   - PowerShell or a `.bat` for very small Windows-only jobs.
   - Bash for small Mac/Linux jobs.
3. **Make it safe by default:**
   - **Dry run first:** print what *would* happen; only change things with a
     `--apply` flag (or after the user confirms).
   - Never delete; move to a `_trash`/backup folder instead, or ask.
   - Don't overwrite: if the target exists, add ` (1)` or skip.
   - Handle spaces and unicode in names; use `pathlib`, not string joining.
   - Log what was done to a file so it can be undone.
4. **Settings at the top** of the script (folder paths, patterns) so the user
   can edit them without reading the code.
5. **Test** on a copy or a temp folder with a few fake files, show the
   output, then let the user run it for real.

## Running it on a schedule

- **Windows:** Task Scheduler (`schtasks /create /sc daily /st 09:00 /tn
  "MyTask" /tr "pythonw C:\path\script.py"`). `pythonw` avoids a console
  window.
- **Mac/Linux:** `crontab -e` (`0 9 * * * /usr/bin/python3 /path/script.py`).

Explain how to stop or remove the schedule too.
