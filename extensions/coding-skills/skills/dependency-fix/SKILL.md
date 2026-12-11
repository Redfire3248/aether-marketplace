---
name: dependency-fix
description: Fix package install and version problems - pip/npm install errors, "No module named", version conflicts, "Microsoft Visual C++ required", wrong Python version, broken virtual environments, lockfiles. Use when installing packages fails or code breaks after installing/updating something.
---

# Fix package / dependency problems

## First, find out which Python/Node is actually used

```bash
python --version && python -c "import sys; print(sys.executable)"
python -m pip --version
node --version && npm --version
```

Most "I installed it but it says not found" problems are **two different
Pythons**. Always install with `python -m pip install ...` using the same
`python` that runs the code (or activate the venv first).

## Common errors

| Error | Fix |
|---|---|
| `No module named X` | `python -m pip install X` (the PyPI name can differ: `cv2` → `opencv-python`, `PIL` → `pillow`, `yaml` → `pyyaml`, `sklearn` → `scikit-learn`, `dotenv` → `python-dotenv`) |
| `Microsoft Visual C++ 14.0 is required` | The package has no ready wheel for your Python. Use a Python version it supports (often the newest Python is too new), or install "Build Tools for Visual Studio" |
| `Could not find a version that satisfies` | Package doesn't support your Python version/OS; check its PyPI page |
| Version conflict (`ResolutionImpossible`, `ERESOLVE`) | Find which packages need which versions; pin compatible versions; npm: try `npm install` with the versions the error lists, avoid `--force` unless understood |
| Works on one PC, not another | Pin versions: `pip freeze > requirements.txt` / commit `package-lock.json` |
| Broken venv / node_modules | Delete and recreate it: `.venv` → `python -m venv .venv` + reinstall; `node_modules` → delete + `npm ci` |
| Permission denied | Use a venv instead of `sudo pip`/admin; on Windows close programs using the files |

## Rules

- Prefer a **virtual environment per project**.
- Don't upgrade everything at once to fix one error; change one package,
  test, repeat.
- After fixing, run the code/tests to prove it works.
