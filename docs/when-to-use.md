# When to Use Handoffs — and When to Avoid Them

Handoffs are powerful, but they are not free (see [ubb-impact.md](ubb-impact.md))
and they add process overhead. Use this guide to decide.

## ✅ Use handoffs when...

| Situation | Why handoffs help |
| --- | --- |
| **The work has distinct phases** | Plan → implement → review maps cleanly to separate agents with different tools and instructions. |
| **You want a human gate between steps** | With `send: false`, each phase pauses for your approval before continuing. |
| **Different steps need different tools** | Read-only planning, then edit-capable implementation, then read-only review — least privilege per step. |
| **The workflow is repeated often** | Encoding it in `.agent.md` files makes it shareable and consistent across the team. |
| **You want smaller, reviewable diffs** | E.g. "write failing tests" then hand off to "make them pass." |
| **Onboarding / standardization** | New teammates follow the same guided path instead of improvising prompts. |

## ⛔ Avoid (or reconsider) handoffs when...

| Situation | Better alternative |
| --- | --- |
| **The task is a single, small step** | Just prompt one agent. A handoff chain adds cost and clicks for no benefit. |
| **You're exploring / prototyping** | Free-form Agent mode is faster; formalize into handoffs only once the workflow stabilizes. |
| **Steps are tightly coupled and iterative** | Rapid back-and-forth in one agent avoids repeated context-loading across handoffs. |
| **You'd set `send: true` everywhere** | Auto-submitting every step removes the human gate — the main reason to use handoffs — and can silently multiply cost. |
| **A prompt file or instructions file would do** | For "run these steps" without switching persona/tools, a [prompt file](https://code.visualstudio.com/docs/agent-customization/prompt-files) is lighter weight. |
| **Org policy disables custom agents/Agent mode** | Handoff buttons won't render; use standard chat. |

## Handoffs vs. other customizations

| Need | Use |
| --- | --- |
| Switch persona **and** tools mid-workflow, with review gates | **Custom agents + handoffs** |
| Reuse a fixed prompt/command | **Prompt file** (`.prompt.md`) |
| Always-on guidance for a repo or file type | **Instructions file** (`.instructions.md`) |
| Package specialized domain knowledge/skills | **Agent skills** |
| Fully autonomous parallel sub-tasks | **Subagents** |

## Anti-patterns to avoid

1. **The auto-send chain.** Setting `send: true` on every handoff turns a
   review workflow into an unattended pipeline that consumes billable tokens/AI credits
   with no checkpoint. Keep at least the expensive/irreversible steps at
   `send: false`.
2. **Persona sprawl.** Ten near-identical agents that differ by one sentence.
   Prefer a few well-scoped agents.
3. **Context re-explaining.** If two steps constantly need each other's full
   output, they probably belong in one agent, not two.
4. **Handoff for a one-liner.** If the "next step" is trivial, do it inline.

## Rule of thumb

> Use a handoff when the **boundary between steps has value** — a review gate, a
> tool-scope change, or a persona change. If the boundary adds no value, it only
> adds clicks and cost.

---

Related: [ubb-impact.md](ubb-impact.md) · [concepts.md](concepts.md)
