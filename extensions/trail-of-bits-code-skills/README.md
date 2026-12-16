# Trail of Bits Code Skills

Skills from github.com/trailofbits/skills by Trail of Bits, under the Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0) (in LICENSE.txt). Only their instructions and reference files (.md and .txt) are here; their scripts, pictures, evals and agent settings are left out, and nothing else was changed. A skill folder with its own LICENSE.txt keeps that licence too.

## Skills

- **property-based-testing**: Writes, reviews, and debugs property-based tests — Hypothesis, fast-check, proptest, jqwik, rapid, and Echidna or Medusa for Solidity invariants. Use whenever tests should cover a whole input domain instead of a hand-picked list of examples: encode/decode and serialize/deserialize pairs, parsers, canonicalizers and normalizers, validators, numeric and Decimal types, comparators and sort order, data structures, and smart-contract state invariants. Also use when adding cases to an existing @given, fast-check, or proptest suite, when judging whether existing property tests assert anything real, and when a generator has shrunk a counterexample and you need to tell a wrong property from a genuine bug. Not for coverage-guided binary fuzzing (libFuzzer, AFL), mutation-testing campaigns, static analysis, benchmarking, or end-to-end UI tests.
- **modern-python**: Configures Python projects with modern tooling (uv, ruff, ty). Use when creating projects, writing standalone scripts, or migrating from pip/Poetry/mypy/black.
- **modern-cpp**: Guides C++ code toward modern idioms (C++20/23/26). Use when writing new C++ code, modernizing legacy patterns, or working on security-critical C++. Replaces raw pointers with smart pointers, SFINAE with concepts, printf with std::print, error codes with std::expected.

## How to use them

Install the pack from the Marketplace. In Aether Lab the agent picks the skill that fits each message, with any model (local ones too), and reads it with its skill tool; write `$name` in a message to pick one yourself. Each skill is a folder with a SKILL.md, the open skill format, so the folders also work in Claude Code (`~/.claude/skills`) and Codex (`~/.codex/skills`).
