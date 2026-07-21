# Lab 02 — Chain a Review Gate (Plan → Implement → Review)

**Goal:** Extend the workflow into three agents and experience a **loop-back**
handoff (Reviewer → Implementer).

**Time:** ~20 minutes · **Prereqs:** [Lab 01](lab-01-first-handoff.md)

---

## The workflow

```mermaid
flowchart LR
    P[planner] -->|Start Implementation| I[implementer]
    I -->|Request Review| R[reviewer]
    R -->|Fix Issues| I
    I -->|Back to Planning| P
```

- **implementer** has two handoffs: `Request Review` and `Back to Planning`.
- **reviewer** is **read-only** and offers `Fix Issues` back to the implementer.

Open [implementer.agent.md](../.github/agents/implementer.agent.md) and
[reviewer.agent.md](../.github/agents/reviewer.agent.md) to see them.

## Step 1 — Plan a slightly bigger change

Select the **planner** and prompt:

> Add input validation to `addItem`: reject `qty <= 0` and `price < 0` by
> throwing a `TypeError`. Plan it, including tests.

Approve and select **Start Implementation**.

## Step 2 — Implement, then request review

1. Submit the pre-filled implementer prompt. It edits `cart.js` and adds tests.
2. Run `npm test` in `sample-app`.
3. Select **Request Review** to hand off to the reviewer.

## Step 3 — Review (read-only)

The reviewer reports findings as **Blocker / Should-fix / Nit**. Because its
tools are read-only, it **cannot edit** — it can only advise. This is the
tool-scope boundary that makes review trustworthy.

## Step 4 — Loop back (optional, and billable)

If the reviewer finds an issue, select **Fix Issues** to hand back to the
implementer.

> ⚠️ **Cost note:** each loop-back is another billable agent turn. This is
> exactly why the gate is `send: false` — *you* decide whether the fix is worth
> running. See [docs/ubb-impact.md](../docs/ubb-impact.md).

## Step 5 — Reflect

- Each step used the **right tools**: read-only plan, edit implement, read-only
  review.
- The **human gates** let you stop the chain at any point.

---

## Checkpoint

- [ ] Validation is implemented and tested.
- [ ] You triggered a Reviewer → Implementer loop-back at least once.
- [ ] You can explain why the reviewer is intentionally read-only.

## Challenge

Give the reviewer handoff a cheaper `model:` and the implementer a stronger one.
Justify the split using [docs/ubb-impact.md](../docs/ubb-impact.md).

Next: [Lab 03 — TDD Handoff](lab-03-tdd-handoff.md)
