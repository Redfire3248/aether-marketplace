---
name: write-tests
description: Write useful automated tests for any code (pytest, Jest/Vitest, Go, etc.) that catch real bugs, following the project's existing test style. Use when the user asks for tests, after adding a feature or fixing a bug, or when code has no tests and is about to change.
---

# Write good tests

## Steps

1. **Find the existing setup.** Look for `tests/`, `__tests__/`, `*_test.go`,
   `pytest.ini`, `pyproject.toml`, `package.json` scripts. Match their
   framework, folder, naming and style. Don't add a new test framework if one
   exists.
2. **Decide what matters.** Test behaviour the user cares about, not private
   details. For each function or feature cover:
   - the normal case,
   - edge cases: empty, zero, one item, very large, unicode, missing fields,
   - error cases: bad input gives a clear error, not a crash.
3. **For a bug fix, write the failing test first,** see it fail, then fix,
   then see it pass.
4. **Keep tests fast and independent.** No real network, real payments, real
   emails or the user's real files. Use temp folders (`tmp_path`), fakes or
   mocks at the boundary only. No sleeping; no reliance on test order.
5. **Name tests as sentences:** `test_empty_cart_total_is_zero`.
6. **One reason to fail per test.** Clear assert messages.
7. **Run them** and report the real result: how many passed, failed,
   skipped.

## Never

- Never weaken, skip or delete a test just to make it pass.
- Never write a test that can't fail (asserting `True`, or asserting what
  the mock returns).
