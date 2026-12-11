# Anthropic Skills

A selection of the skills Anthropic publishes at github.com/anthropics/skills (Apache License 2.0, in LICENSE.txt). Only their instructions and reference files are here, not their scripts.

## Skills

- **frontend-design**: Guidance for distinctive, intentional visual design when building new UI or reshaping an existing one. Helps with aesthetic direction, typography, and making choices that don't read as templated defaults.
- **webapp-testing**: Toolkit for interacting with and testing local web applications using Playwright. Supports verifying frontend functionality, debugging UI behavior, capturing browser screenshots, and viewing browser logs.
- **mcp-builder**: Guide for creating high-quality MCP (Model Context Protocol) servers that enable LLMs to interact with external services through well-designed tools.
- **skill-creator**: Create new skills, modify and improve existing skills, and measure skill performance.
- **algorithmic-art**: Creating algorithmic art using p5.js with seeded randomness and interactive parameter exploration.
- **canvas-design**: Create beautiful visual art in .png and .pdf documents using design philosophy. You should use this skill when the user asks to create a poster, piece of art, design, or other static piece. Create original visual designs, never copying existing artists' work to avoid copyright violations.
- **theme-factory**: Toolkit for styling artifacts with a theme. These artifacts can be slides, docs, reportings, HTML landing pages, etc. There are 10 pre-set themes with colors/fonts that you can apply to any artifact that has been creating, or can generate a new theme on-the-fly.
- **web-artifacts-builder**: Suite of tools for creating elaborate, multi-component claude.ai HTML artifacts using modern frontend web technologies (React, Tailwind CSS, shadcn/ui).

## How to use them

Install the pack from the Marketplace. In Aether Lab the agent picks the skill that fits each message, with any model (local ones too); write `$name` in a message to pick one yourself. Each skill is a folder with a SKILL.md, the open skill format, so the folders also work in Claude Code (`~/.claude/skills`) and Codex (`~/.codex/skills`).
