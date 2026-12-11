---
name: secure-code
description: Write and check code so it doesn't leak passwords or keys, can't be hacked through user input, and keeps personal data safe - logins, forms, file uploads, servers, bots, databases. Use when building anything with users, passwords, payments, uploads, a server or an API, or when the user asks "is this safe/secure".
---

# Write secure code

## The checklist

1. **Secrets:** keys and passwords live in `.env` / environment variables,
   never in code, front-end files, phone apps, logs, screenshots or git. If
   one was ever committed or shared, it must be **rotated** (made new).
2. **Never trust input** (forms, URLs, files, chat messages, API data):
   - SQL: always parameterised queries (`cursor.execute("... WHERE id = ?",
     (id,))`), never string formatting.
   - Shell: no `shell=True` / `os.system` with user text; pass a list of
     arguments.
   - Never `eval`/`exec` user text.
   - HTML: let the framework escape output; never put user text into
     `innerHTML`.
   - File paths: block `..` and absolute paths; keep uploads in one folder,
     check type and size, rename them.
3. **Passwords:** hash with `bcrypt`/`argon2` (never store plain text or
   use MD5/SHA1). Rate-limit login attempts.
4. **Access:** check on the **server** that this user is allowed to do this
   action on this item, every time. Hidden buttons are not security.
5. **Network:** HTTPS only. Servers bind to `127.0.0.1` unless they must be
   reachable from other devices; then require a token or login.
6. **Dependencies:** use well-known packages, keep them updated
   (`pip list --outdated`, `npm audit`).
7. **Errors:** show users a friendly message, keep details in the server
   log; never show stack traces or keys to users.
8. **Personal data:** collect only what you need; don't log it.

## Reporting

For each problem: where (file:line), what an attacker could do, the fix.
Fix the serious ones first. If nothing is wrong, say so briefly.
