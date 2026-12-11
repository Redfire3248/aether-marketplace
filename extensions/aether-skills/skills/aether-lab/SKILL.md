---
name: aether-lab
description: Work in a project planned with Aether Lab - read and update its plan (milestones, tasks, the diagrams on its canvas) in the .aether folder, follow its brief and instructions, and hand back plans and diagrams Aether Lab can take in. Use whenever the project has a .aether folder (project.json, tasks.json, milestones.json, diagrams/), the person mentions Aether Lab, its canvas, task board, milestones or a task key like ST-3, or asks to plan or diagram the project.
---

# Working in an Aether Lab project

Aether Lab plans a project on a canvas (diagrams), a task board and milestones. Everything it keeps is readable JSON
in the project's `.aether` folder, so any AI can read it and help.

## The files

- `.aether/project.json`: the project's name, its task key (`key_prefix`, e.g. `ST` makes ST-1, ST-2...), and
  `settings`: `context_files` (the brief: always read these first), `checks` (the commands that say whether work
  is right: run them before saying something works), `parallel_agent_limit`, `ignored_paths` (never read these).
- `.aether/milestones.json`: the milestones in `order`. The one being worked on is the first whose `status` is not
  `Done`.
- `.aether/tasks.json`: every task: `number` (its key is the prefix and the number), `title`, `description`,
  `status` (`Backlog`, `Ready`, `InProgress`, `Blocked`, `InReview`, `Done`, `Cancelled`), `priority`
  (`Low`, `Normal`, `High`, `Critical`), `milestone_id`, `dependencies` (task ids it waits for),
  `acceptance_criteria`, `file_references`.
- `.aether/diagrams/*.json`: the canvas: `nodes` (`title`, `node_type`, `position`, `dimensions`,
  `linked_task_ids`, `linked_file_paths`) and `edges` (`source_node_id`, `target_node_id`, `relationship`, `label`).
- `.aether/instructions.md`: how to work in this project (it wins over CLAUDE.md, which wins over AGENTS.md).
- `.aether/schemas/`: the JSON schemas of these files. `.aether/local/` is private: never read or change it.

## How to work

1. Read `.aether/instructions.md` and every file in `context_files` (the brief) first.
2. Find the milestone being worked on and its tasks that are not done; work on them in order, one at a time, and say
   which task you are on.
3. After a change, run the project's `checks` and fix what they report before moving on.
4. Do not mark tasks Done in tasks.json yourself: the person does that in Aether Lab. You may move a task to
   `InProgress` or `InReview`, keeping every other field and the file's formatting (2-space JSON).
5. Never change ids, numbers or `version` fields; never delete tasks or nodes unless asked.

## Handing back a plan or a diagram

Aether Lab takes these blocks from an answer (in its agent panel, or pasted into it):

A plan (tasks to add to the board):

```aether-plan
{"milestone": "optional milestone name", "tasks": [{"title": "short title", "description": "what and why", "priority": "Normal", "acceptance": ["a check that shows it is done"], "depends_on": [1], "files": ["relative/path"]}]}
```

A diagram (drawn on the canvas, laid out by Aether Lab):

```aether-diagram
{"name": "short name", "nodes": [{"id": "app", "label": "Desktop app", "kind": "component", "note": "one short line", "files": ["src/main.rs"]}], "edges": [{"from": "app", "to": "db", "label": "reads"}]}
```

`kind` is one of: project, feature, module, component, api, database, service, external, decision, user, docs,
note. Never draw a diagram as HTML or SVG when Aether Lab is in use: use the block.
