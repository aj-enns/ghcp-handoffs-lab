# GitHub Copilot Handoffs Lab

A hands-on lab that teaches you how to use **Copilot handoffs** in VS Code —
guided, sequential workflows that pass work from one custom agent to the next
with a single click.

> **What are handoffs?** After an agent finishes a response, VS Code can show
> **handoff buttons** that switch you to another custom agent with relevant
> context and a pre-filled prompt. They turn ad-hoc prompting into a repeatable
> workflow: *Plan → Implement → Review*.

---

## Who this is for

Developers who already use Copilot **Agent mode** in VS Code and want to build
structured, multi-step workflows instead of copy-pasting between chats.

## What you'll learn

1. The mental model behind handoffs and custom agents.
2. How to author `.agent.md` files with `handoffs` frontmatter.
3. How to chain agents into review-gated workflows.
4. **When to use handoffs — and when to avoid them.**
5. The **usage-based billing (UBB) impact** of chaining agents.
6. How to switch into a read-only post-build design critique mode.

---

## Prerequisites

| Requirement | Notes |
| --- | --- |
| VS Code | 1.106+ (custom agents + handoffs support) |
| GitHub Copilot | Signed in, with Agent mode enabled |
| Node.js | 18+ (only to run the sample app's tests) |
| A Copilot plan | Handoffs consume billable tokens/AI credits under UBB — see [UBB impact](docs/ubb-impact.md) |

> Handoffs are configured through **custom agents**. If your organization
> disables custom agents or Agent mode, handoff buttons will not appear.

---

## Repo layout

```
ghcp-handoffs-lab/
├─ README.md                     ← you are here
├─ docs/
│  ├─ concepts.md                ← how handoffs work (read first)
│  ├─ when-to-use.md             ← when to use / when to avoid
│  └─ ubb-impact.md              ← usage-based billing impact
├─ .github/agents/               ← the custom agents used in the labs
│  ├─ planner.agent.md
│  ├─ implementer.agent.md
│  ├─ reviewer.agent.md
│  ├─ test-author.agent.md
│  ├─ test-fixer.agent.md
│  └─ design-critic.agent.md
├─ labs/
│  ├─ lab-01-first-handoff.md    ← Plan → Implement
│  ├─ lab-02-review-gate.md      ← Plan → Implement → Review
│  ├─ lab-03-tdd-handoff.md      ← Failing tests → Passing tests
│  └─ lab-04-design-critique.md  ← Build → Critique → Approve → Revise
└─ sample-app/                   ← a tiny cart module to practice on
   ├─ package.json
   ├─ src/cart.js
   └─ test/cart.test.js
```

---

## Quick start

1. Clone or open this folder in VS Code.
2. Read [docs/concepts.md](docs/concepts.md) (5 minutes).
3. Open the Chat view, select the **agents dropdown**, and confirm the lab
   agents (`Planner`, `Implementer`, `Reviewer`, ...) appear. They load
   automatically from `.github/agents/`.
4. Start with [labs/lab-01-first-handoff.md](labs/lab-01-first-handoff.md).

Run the sample app tests any time with:

```bash
cd sample-app
npm test
```

---

## Per-step model routing

Yes, this lab now wires different models to different handoff steps.

| Handoff | Model |
| --- | --- |
| `planner` -> `implementer` | `GPT-5.3-Codex (copilot)` |
| `implementer` -> `reviewer` | `GPT-5.2 (copilot)` |
| `implementer` -> `design-critic` | `GPT-5.2 (copilot)` |
| `implementer` -> `planner` | `GPT-5.3-Codex (copilot)` |
| `reviewer` -> `implementer` | `GPT-5.3-Codex (copilot)` |
| `design-critic` -> `implementer` | `GPT-5.3-Codex (copilot)` |
| `test-author` -> `test-fixer` | `GPT-5.3-Codex (copilot)` |
| `test-fixer` -> `reviewer` | `GPT-5.2 (copilot)` |

Where this is configured:

- `.github/agents/planner.agent.md`
- `.github/agents/implementer.agent.md`
- `.github/agents/reviewer.agent.md`
- `.github/agents/test-author.agent.md`
- `.github/agents/test-fixer.agent.md`
- `.github/agents/design-critic.agent.md`

If your org/plan exposes different model names, keep the same pattern and swap
the `model:` values.

---

## Lab path

| Lab | Workflow | Skill |
| --- | --- | --- |
| [01](labs/lab-01-first-handoff.md) | Plan → Implement | Author your first handoff |
| [02](labs/lab-02-review-gate.md) | Plan → Implement → Review | Chain a review gate |
| [03](labs/lab-03-tdd-handoff.md) | Failing tests → Passing tests | TDD via handoff, control cost |
| [04](labs/lab-04-design-critique.md) | Build → Critique → Approve → Revise | Switch modes for post-build design critique |

---

## Key references

- [Custom agents in VS Code](https://code.visualstudio.com/docs/agent-customization/custom-agents)
- [docs/when-to-use.md](docs/when-to-use.md) — decision guide
- [docs/ubb-impact.md](docs/ubb-impact.md) — cost model

## Related resource (optional)

This lab is self-contained and can be used independently.

If you want deeper background on token strategy and cost governance, see:

- [token-economy](https://github.com/aj-enns/token-economy)
