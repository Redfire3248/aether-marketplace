# Superpowers Skills

Skills from Superpowers by Jesse Vincent (github.com/obra/superpowers, MIT License, in LICENSE.txt). Only their instructions and reference files are here, not their scripts.

## Skills

- **brainstorming**: You MUST use this before any creative work - creating features, building components, adding functionality, modifying behavior, or planning anything new, in software or out of it (a talk, a business, a renovation).
- **systematic-debugging**: Use when encountering any bug, test failure, or unexpected behavior, before proposing fixes
- **test-driven-development**: Use when implementing any feature or bugfix, before writing implementation code
- **writing-plans**: Use when you have a spec or requirements for a multi-step task, before touching code
- **executing-plans**: Use when executing an implementation plan in the current session as the implementer yourself — your human partner chose inline execution, or no subagent tool is available
- **verification-before-completion**: Use when about to claim work is complete, fixed, or passing, before committing or creating PRs - requires running verification commands and confirming output before making any success claims; evidence before assertions always
- **requesting-code-review**: Use when completing tasks, implementing major features, or before merging to verify work meets requirements
- **receiving-code-review**: Use when receiving code review feedback, before implementing suggestions, especially if feedback seems unclear or technically questionable - requires technical rigor and verification, not performative agreement or blind implementation
- **writing-skills**: Use when creating new skills, editing existing skills, or verifying skills work before deployment
- **finishing-a-development-branch**: Use when implementation is complete, all tests pass, and you need to decide how to integrate the work

## How to use them

Install the pack from the Marketplace. In Aether Lab the agent picks the skill that fits each message, with any model (local ones too); write `$name` in a message to pick one yourself. Each skill is a folder with a SKILL.md, the open skill format, so the folders also work in Claude Code (`~/.claude/skills`) and Codex (`~/.codex/skills`).
