---
name: git-rescue
description: Help with git safely - undo a mistake, recover lost work, fix a merge conflict, sort out branches, explain what git did, push/pull problems. Use when the user mentions git, GitHub, commit, push, pull, branch, merge, conflict, "I lost my changes" or "undo".
---

# Git rescue (safely)

Golden rule: **nothing is lost until you run a destructive command.** Look
first, back up, then act.

## Always start by looking

```bash
git status
git log --oneline -10
git branch -a
git stash list
```

Explain what you see in plain words before changing anything.

## Safety rules

- Before anything risky, make a backup branch: `git branch backup-before-fix`.
- Ask before: `git reset --hard`, `git clean`, `git push --force`,
  `git checkout -- <file>` / `git restore` on files with changes, deleting a
  branch, rewriting history that was already pushed.
- Prefer `git push --force-with-lease` over `--force`, and only on your own
  branch.
- Never commit secrets. If one was pushed, tell the user to rotate it; history
  rewriting alone is not enough.

## Common fixes

| Problem | Safe fix |
|---|---|
| Undo last commit, keep the changes | `git reset --soft HEAD~1` |
| Fix last commit message (not pushed) | `git commit --amend` |
| Undo a pushed commit | `git revert <sha>` (makes a new commit) |
| "I lost my work" | `git reflog`, then `git branch rescue <sha>` |
| Committed to the wrong branch | `git branch new-branch`, then move the old one back after confirming |
| Stash it for later | `git stash push -m "note"`, later `git stash pop` |
| Pull refused (diverged) | `git pull --rebase` on your own branch, or `git pull` (merge) on a shared one |
| Merge conflict | open each file, keep the right parts between `<<<<<<<` `=======` `>>>>>>>`, remove the markers, `git add`, then `git commit` / `git rebase --continue` |
| Remove a file from git but keep it on disk | `git rm --cached <file>` and add it to `.gitignore` |

## Commit messages

Short title (what changed, for a human), blank line, a few lines of why.
