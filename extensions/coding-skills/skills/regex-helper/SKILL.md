---
name: regex-helper
description: Write, explain, test and fix regular expressions (regex) for finding, checking or replacing text in Python, JavaScript, editors or grep. Use when the user asks for a regex, a pattern to match something, or a regex that matches too much or too little.
---

# Regex helper

## Steps

1. **Get examples:** at least 3 texts that **should** match and 3 that
   **should not**. Make up sensible ones if the user gives none, and show them.
2. **Write the simplest pattern** that works. Prefer clarity over cleverness.
3. **Test it for real** with code, never by eye:

   ```python
   import re
   pat = re.compile(r"...")
   for s in should_match:     assert pat.search(s), s
   for s in should_not_match: assert not pat.search(s), s
   ```
4. **Explain it piece by piece** in a small table:

   | Part | Means |
   |---|---|
   | `\b` | a word edge |
   | `\d{3}` | exactly 3 digits |

5. Give the final pattern in the user's language syntax (Python raw string
   `r"..."`, JavaScript `/.../g`, grep `-E`).

## Tips

- Use `\b` word boundaries so "cat" doesn't match "category".
- Anchor with `^...$` (or `re.fullmatch`) when checking whole input.
- `.*` is greedy; use `.*?` or a specific class like `[^"]*`.
- Escape special characters: `. * + ? ( ) [ ] { } | \ ^ $`.
- Case: `re.IGNORECASE` / `/i`.
- Don't use regex to parse HTML, JSON or full email/URL rules; use a
  parser or library.
- Avoid nested repeats like `(a+)+` (can freeze on long input).
