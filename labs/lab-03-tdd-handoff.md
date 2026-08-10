# Lab 03 — TDD via Handoff, with Cost Control

**Goal:** Use the **test-author → test-fixer** handoff to drive a change
test-first, and practice the UBB cost levers from
[docs/ubb-impact.md](../docs/ubb-impact.md).

**Time:** ~20 minutes · **Prereqs:** [Lab 02](lab-02-review-gate.md)

---

## Why test-first via handoff?

Small **failing tests** are far easier to review than a large implementation
diff. The handoff enforces a clean boundary:

- **test-author** may edit **tests only**.
- **test-fixer** may edit **source only** — it must not touch the tests.

Open [test-author.agent.md](../.github/agents/test-author.agent.md) and
[test-fixer.agent.md](../.github/agents/test-fixer.agent.md).

## Step 1 — Write failing tests

Select **test-author** and prompt:

> Add failing tests to `sample-app/test/cart.test.js` for a new
> `applyDiscount(cart, percent)` function that reduces the subtotal by `percent`
> (0–100). Cover 0%, 50%, 100%, and an invalid percent that should throw.

The agent adds tests and runs them. Confirm they **fail** because
`applyDiscount` doesn't exist yet — that's expected.

## Step 2 — Review the failing tests (cheap gate)

Read the tests before moving on. This is a **free** review — you're just reading.
Catching a bad spec here avoids paying for a wrong implementation.

## Step 3 — Hand off to make them pass

1. Select **Make Tests Pass**. The chat switches to **test-fixer** with the
   pre-filled prompt.
2. Submit it. The fixer implements `applyDiscount` in `src/cart.js` **without
   editing the tests**.
3. Verify:

   ```bash
   cd sample-app
   npm test
   ```

All tests should pass.

## Step 4 — Practice the cost levers

Apply the checklist from [docs/ubb-impact.md](../docs/ubb-impact.md):

1. **Keep gates manual.** Confirm every handoff here is `send: false`. Count how
   many billable agent turns your workflow took (author, fixer, any review).
2. **Right-size the model.** Set the `test-author` handoff `model:` to a lighter
   model (test-writing is cheaper work) and keep a stronger model only if the
   implementation is hard.
3. **Avoid over-chaining.** Ask: did every boundary add value (a real review or
   tool-scope change)? If a step added none, note how you'd merge it.

## Step 5 — Reflect

- The **tool-scope split** (tests-only vs. source-only) made the TDD contract
  enforceable, not just a convention.
- You controlled cost by keeping **manual gates** and **matching models to
  steps**.

---

## Checkpoint

- [ ] `applyDiscount` is implemented; all tests pass.
- [ ] The test-fixer did **not** modify the tests.
- [ ] You counted your billable turns and picked a model per step.

## Wrap-up

You've built three handoff workflows and practiced the trade-offs. Revisit:

- [docs/when-to-use.md](../docs/when-to-use.md) — decide where handoffs earn
  their keep.
- [docs/ubb-impact.md](../docs/ubb-impact.md) — ship workflows that are
  cost-aware by default.

Next: [Lab 04 — Post-Build Design Critique](lab-04-design-critique.md)
