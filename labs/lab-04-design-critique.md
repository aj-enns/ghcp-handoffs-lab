# Lab 04 — Post-Build Design Critique

**Goal:** Switch from an edit-capable implementation mode to an independent,
read-only **design critic**, approve selected findings, and hand only those
findings back for revision.

**Time:** ~20 minutes · **Prereqs:** [Lab 03](lab-03-tdd-handoff.md)

---

## The workflow

```mermaid
flowchart LR
    I[implementer] -->|Critique Design| D[design-critic]
    D -->|Revise Approved Findings| I
    I -->|Critique Design again| D
```

This workflow deliberately separates two modes:

- **implementer** builds and validates the solution with edit-capable tools.
- **design-critic** evaluates the completed design with read-only tools.

The critic is different from the code reviewer in Lab 02. The reviewer asks,
"Is this change correct and safe?" The design critic asks, "Is this solution
coherent, usable, simple, and easy to change?"

Open [implementer.agent.md](../.github/agents/implementer.agent.md) and
[design-critic.agent.md](../.github/agents/design-critic.agent.md) to compare
their instructions and tool scopes.

## Step 1 — Establish a completed build

The previous labs added several operations to the cart module. Select
**implementer** and prompt:

> Treat the current `sample-app` implementation as feature-complete. Run its
> tests, inspect its public API, and summarize the finished design. Do not add
> new behavior.

Confirm the tests pass before continuing:

```bash
cd sample-app
npm test
```

## Step 2 — Switch into critique mode

Select **Critique Design** after the implementer responds. Review the pre-filled
prompt, then submit it.

The design critic should inspect source, tests, documentation, and recent
changes without modifying anything. Its findings must contain evidence, user or
maintainer impact, a focused recommendation, and the recommendation's
trade-off.

## Step 3 — Apply the human design gate

Design feedback is often subjective. Classify each finding before allowing
another agent to act:

| Decision | Meaning |
| --- | --- |
| **Approve** | The evidence is sound and the improvement is worth its cost. |
| **Defer** | The concern is valid, but it does not belong in this change. |
| **Reject** | The recommendation assumes requirements the project does not have. |

Choose at most one finding to approve for this exercise. If none of the
findings improves this small sample, approve none; a good design gate may end
without another implementation turn.

## Step 4 — Revise only approved findings

If you approved a finding:

1. Select **Revise Approved Findings**.
2. Edit the pre-filled prompt to identify the exact approved finding.
3. Submit it to the implementer.
4. Confirm the implementer changes only that item and runs the tests.

Keeping `send: false` is essential here. It creates the approval point between
subjective advice and a code change, while preventing an unnecessary billable
turn when you approve nothing.

## Step 5 — Re-review deliberately

Use **Critique Design** again only when the revision materially changed the
public design. For a naming or documentation-only adjustment, reading the diff
and running the tests may be enough.

This is the cost-control decision: a loop is available, but it is not
automatic.

---

## Checkpoint

- [ ] You switched from an edit-capable mode to a read-only design mode.
- [ ] The critic cited repository evidence and made no edits.
- [ ] You explicitly approved, deferred, or rejected its findings.
- [ ] Any revision addressed only an approved finding and left tests passing.
- [ ] You can explain how design critique differs from correctness review.

## Challenge

Adapt the critic for a frontend project. Give it browser and screenshot tools,
then replace the API rubric with visual hierarchy, responsive behavior,
interaction states, accessibility, and design-system consistency. Keep the
critic read-only and retain the manual approval gate before implementation.

## Wrap-up

You now have four handoff patterns:

1. Plan → Implement
2. Implement → Review → Fix
3. Write failing tests → Make tests pass
4. Build → Critique design → Approve → Revise

The common rule is unchanged: use a handoff when the boundary adds a meaningful
tool-scope change, perspective change, or human decision.