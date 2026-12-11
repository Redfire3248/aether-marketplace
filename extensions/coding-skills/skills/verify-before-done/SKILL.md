---
name: verify-before-done
description: Before saying a task is finished, check the work really does what was asked - run it, test it, re-read the diff - and report honestly what was and wasn't checked. Use at the end of every coding or file-changing task, and before committing or telling the user "done".
---

# Verify before saying "done"

"Done" means it works, not "I wrote some code".

## Checklist

1. **Re-read the request.** Did you do everything asked, and nothing big
   that wasn't asked?
2. **Run it.** Execute the script, start the app, call the function, open
   the page: whatever proves the change works. Look at the real output.
3. **Run the checks the project has:** tests, linter, type checker, build.
4. **Read your own diff** (`git diff`) like a strict reviewer:
   - leftover debug prints, commented-out code, TODOs you added,
   - secrets, passwords, personal files,
   - files changed by accident,
   - broken edge cases (empty input, missing file, no internet).
5. **Check you didn't break neighbours:** other places that call what you
   changed (`grep` for the name).

## Report honestly

- Say what you checked and how ("ran the tests: 42 passed").
- Say clearly what you could **not** check and why ("needs your phone",
  "needs Windows", "needs your API key").
- If something failed, say so with the output. Never call it a "flaky test"
  without proof.
- Don't hedge when it is verified; don't claim it is verified when it isn't.
