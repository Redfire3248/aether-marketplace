# Sentry Skills

Skills from github.com/getsentry/skills by Sentry, under the Apache License 2.0 (in LICENSE.txt). Only their instructions and reference files (.md and .txt) are here; their scripts, pictures, evals and agent settings are left out, and nothing else was changed. A skill folder with its own LICENSE.txt keeps that licence too.

## Skills

- **agents-md**: Creates and maintains concise AGENTS.md and CLAUDE.md project instruction files. Use when asked to create AGENTS.md, update AGENTS.md, maintain agent docs, set up CLAUDE.md, document repository agent conventions, or keep coding-agent instructions minimal and reference-backed.
- **find-bugs**: Find bugs, security vulnerabilities, and code quality issues in local branch changes. Use when asked to review changes, find bugs, security review, or audit code on the current branch.
- **pr-writer**: Create or refresh reviewer-facing PR titles and descriptions. Use when opening a PR, updating its title or body, or preparing branch changes for review.
- **prompt-optimizer**: Creates, optimizes, and iteratively refines agent prompts, system prompts, developer prompts, and reusable prompt templates. Use when asked to improve a prompt, optimize a system prompt, rewrite an agent prompt, tune prompt wording, make a prompt more reliable, port prompts between OpenAI, Claude, or Gemini, or build prompt evals.
- **security-review**: Security code review for vulnerabilities. Use when asked to "security review", "find vulnerabilities", "check for security issues", "audit security", "OWASP review", or review code for injection, XSS, authentication, authorization, cryptography issues. Provides systematic review with confidence-based reporting.

## How to use them

Install the pack from the Marketplace. In Aether Lab the agent picks the skill that fits each message, with any model (local ones too), and reads it with its skill tool; write `$name` in a message to pick one yourself. Each skill is a folder with a SKILL.md, the open skill format, so the folders also work in Claude Code (`~/.claude/skills`) and Codex (`~/.codex/skills`).
