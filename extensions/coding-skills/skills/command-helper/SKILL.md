---
name: command-helper
description: Give or explain terminal commands for Windows cmd, PowerShell, Mac or Linux - what a command does, how to do something from the command line, and whether it is safe to run. Use when the user asks "what command", "how do I do X in the terminal/cmd/PowerShell", pastes a command and asks what it does, or is about to run something from the internet.
---

# Terminal command helper

## Giving a command

1. **Use the right shell.** cmd, PowerShell, bash and zsh differ (paths,
   quotes, `&&`, environment variables). Ask or guess from context (Windows
   user → PowerShell by default), and label each command block with the shell.
2. **Copy-pasteable:** full command, paths in quotes if they may contain
   spaces, placeholders clearly marked like `<your-folder>`.
3. **Explain each part** briefly, especially flags.
4. Say if it needs **admin/sudo**, and what output to expect.

## Explaining a pasted command

Break it into parts in a table (command, each flag, each pipe step), then say
in one line what the whole thing does, and whether it is safe.

## Safety: warn clearly before commands that

- delete: `rm -rf`, `del /s /q`, `Remove-Item -Recurse -Force`, `rmdir /s`
- wipe disks or partitions: `format`, `diskpart`, `dd`, `mkfs`
- download and run code at once: `curl ... | sh`, `iwr ... | iex`
  (read the script first; only from a source the user trusts)
- change security: disabling Defender/firewall, `chmod 777`,
  `Set-ExecutionPolicy Unrestricted`
- change the registry, boot settings, or system files

For risky commands: explain the risk, suggest a safer option or a dry run
(`-WhatIf` in PowerShell, `ls` before `rm`), and suggest a backup.

## Handy equivalents

| Task | PowerShell | cmd | bash |
|---|---|---|---|
| List files | `ls` / `Get-ChildItem` | `dir` | `ls -la` |
| Show file | `cat file` | `type file` | `cat file` |
| Find text | `Select-String "x" *.py` | `findstr "x" *.py` | `grep -rn "x" .` |
| Env var | `$env:NAME` | `%NAME%` | `$NAME` |
| Where is program | `Get-Command python` | `where python` | `which python` |
