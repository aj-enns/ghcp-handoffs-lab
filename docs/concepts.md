# Concepts: How Copilot Handoffs Work

Read this before starting the labs. It takes about 5 minutes.

## 1. Custom agents are the foundation

A **custom agent** is a persona for Copilot Chat, defined in a Markdown file with
the `.agent.md` extension. It bundles:

- **Instructions** (the file body) — how the AI should behave.
- **Tools** (frontmatter) — what it is allowed to do (e.g. read-only vs. edit).
- **Model** (frontmatter) — which model runs the prompt.

Custom agents live in one of these locations:

| Scope | Location |
| --- | --- |
| Workspace | `.github/agents/` |
| Workspace (Claude format) | `.claude/agents/` |
| User profile | `~/.copilot/agents/` or VS Code user data |

This lab ships its agents in `.github/agents/` so they load automatically when
you open the folder.

## 2. A handoff is a suggested next step

A **handoff** is an entry in an agent's frontmatter that produces a **button**
after the agent's response completes. Selecting the button:

1. Switches the chat to a **target agent**.
2. **Pre-fills a prompt** (carrying context forward).
3. Optionally **auto-submits** that prompt (`send: true`).
4. Optionally runs the next step on a **specific model** (`model:`).

```mermaid
flowchart LR
    A[Planner agent] -->|"Start Implementation" button| B[Implementer agent]
    B -->|"Request Review" button| C[Reviewer agent]
    C -->|"Back to Implement" button| B
```

## 3. Anatomy of a handoff

```markdown
---
name: planner
description: Generate an implementation plan
tools: ['search', 'web']
handoffs:
  - label: Start Implementation      # text on the button
    agent: implementer               # target agent (name/identifier)
    prompt: Now implement the plan outlined above.  # pre-filled prompt
    send: false                      # true = auto-submit, false = wait for user
    model: GPT-5.2 (copilot)         # optional model for the next step
---

You are a planning agent. Produce a concise, step-by-step implementation plan...
```

### Frontmatter fields for handoffs

| Field | Purpose |
| --- | --- |
| `handoffs.label` | Button text shown to the user. |
| `handoffs.agent` | The target agent to switch to. |
| `handoffs.prompt` | Prompt text sent to the target agent. |
| `handoffs.send` | `true` auto-submits; `false` (default) waits for the user to hit enter. |
| `handoffs.model` | Optional model, e.g. `Claude Sonnet 4.5 (copilot)`. |

## 4. Why handoffs (vs. one big prompt)?

- **Human review gates.** You approve each step before moving on.
- **Right tool for each step.** Planning uses read-only tools; implementation
  gets edit tools; review gets read-only again.
- **Repeatability.** The workflow is encoded in files and shared via the repo.
- **Smaller, reviewable diffs.** E.g. failing tests first, then an
  implementation that makes them pass.

## 5. The golden rule

> A handoff **suggests** the next step. With `send: false`, **you** stay in
> control of when — and whether — the next agent runs. That control is also your
> primary cost lever (see [ubb-impact.md](ubb-impact.md)).

---

Next: [when-to-use.md](when-to-use.md) or jump into
[Lab 01](../labs/lab-01-first-handoff.md).
