---
name: windows-fix
description: Fix Windows PC problems and do Windows tasks safely - slow PC, full disk, apps not opening, Python/PATH problems, startup programs, drivers, Wi-Fi, sound, permissions, PowerShell or .bat scripts. Use when the user has a Windows problem or wants something done in Windows, cmd or PowerShell.
---

# Fix Windows problems safely

## Rules

- **Look first, change second.** Run read-only checks and explain what you
  found before changing settings.
- **Ask before** anything risky: registry edits, deleting files, disabling
  services, driver changes, `diskpart`, `format`, `bcdedit`, turning off
  Defender or the firewall. Suggest a restore point first
  (`Checkpoint-Computer` in an admin PowerShell).
- Say whether a command needs an **admin** terminal.
- Give commands for the shell the user actually uses (cmd vs PowerShell
  differ). Quote paths with spaces.
- Never suggest random "PC cleaner" or "driver updater" software.

## Useful read-only checks (PowerShell)

| Need | Command |
|---|---|
| Windows version | `winver` or `Get-ComputerInfo OsName,OsVersion` |
| Disk space | `Get-PSDrive -PSProvider FileSystem` |
| Biggest folders | `Get-ChildItem $env:USERPROFILE -Directory \| % { "{0,8:N1} GB  {1}" -f ((gci $_ -Recurse -File -EA 0 \| measure Length -Sum).Sum/1GB), $_.Name }` |
| What uses CPU/RAM | `Get-Process \| Sort CPU -Desc \| Select -First 15` |
| Startup apps | `Get-CimInstance Win32_StartupCommand` (and Task Manager → Startup) |
| Which Python runs | `where python`, `py -0p` |
| What uses a port | `netstat -ano \| findstr :8080` then `tasklist /fi "PID eq <pid>"` |
| Network | `ipconfig /all`, `Test-NetConnection google.com -Port 443` |
| System file check | `sfc /scannow` (admin) |

## Common fixes

- **"python is not recognized"** → reinstall from python.org with "Add to
  PATH", or use `py`; turn off the Microsoft Store alias in Settings → Apps →
  Advanced app settings → App execution aliases.
- **pip installs but import fails** → two Pythons; use `py -m pip install`
  or the venv's python.
- **Disk full** → Storage Sense, `cleanmgr`, empty Downloads/Recycle Bin,
  move big folders; check `%TEMP%`.
- **App won't open** → run it from a terminal to see the error; check Event
  Viewer → Windows Logs → Application.
- **Script blocked** → `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`
  (explain what it does).
