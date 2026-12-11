---
name: make-exe
description: Turn a Python script into a Windows .exe (or Mac/Linux app) that runs on computers without Python, using PyInstaller - with an icon, no console window, and bundled files. Use when the user asks to "make an exe", "make it an app", "run without Python", or "share my program with friends".
---

# Make an .exe from Python

## Steps

1. **Make sure the script runs** normally first: `python app.py`.
2. **Use a clean virtual environment** with only the needed packages (keeps
   the .exe smaller and avoids surprises):
   ```bat
   python -m venv .venv
   .venv\Scripts\activate
   pip install -r requirements.txt pyinstaller
   ```
3. **Build:**
   ```bat
   pyinstaller --onefile --name MyApp app.py
   ```
   Useful options:
   - `--windowed` (or `--noconsole`): no black console window, for GUI apps.
     Don't use it for programs that print or ask for input.
   - `--icon app.ico`: the program icon (needs a `.ico` file).
   - `--add-data "assets;assets"`: include a folder (`;` on Windows, `:` on
     Mac/Linux).
4. **Find files correctly inside the exe:** bundled files are unpacked to a
   temp folder:
   ```python
   import sys, os
   def resource(path):
       base = getattr(sys, "_MEIPASS", os.path.dirname(os.path.abspath(__file__)))
       return os.path.join(base, path)
   ```
   Save user data next to the exe or in `%APPDATA%`, not in `_MEIPASS`.
5. **Test** `dist\MyApp.exe` on the same PC, then ideally on a PC without
   Python.

## Common problems

- **"ModuleNotFoundError" in the exe:** add `--hidden-import name`.
- **Antivirus warns:** common with `--onefile` exes that aren't signed. Try
  `--onedir`, or code signing for public release. Never tell users to turn
  off their antivirus.
- **Huge file:** use a clean venv; avoid importing big libraries you don't use.
- Build on the same OS you're targeting (Windows exe on Windows).
