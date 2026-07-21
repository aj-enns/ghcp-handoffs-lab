# Lab 01 — Your First Handoff (Plan → Implement)

**Goal:** Author and run a single handoff that moves you from a read-only
**planner** to an edit-capable **implementer**.

**Time:** ~15 minutes · **Prereqs:** [concepts.md](../docs/concepts.md)

---

## Step 1 — Inspect the agents

Open [.github/agents/planner.agent.md](../.github/agents/planner.agent.md).
Notice the `handoffs` block in the frontmatter:

```yaml
handoffs:
  - label: Start Implementation
    agent: implementer
    prompt: Implement the plan you produced above, one step at a time. Keep changes minimal and focused.
    send: false
```

- `agent: implementer` targets [implementer.agent.md](../.github/agents/implementer.agent.md).
- `send: false` means the prompt is **pre-filled but not auto-submitted** — the
  human gate.

## Step 2 — Confirm the agents load

1. Open the Chat view (Agent mode).
2. Open the **agents dropdown**. You should see `planner` and `implementer`.
   (They load from `.github/agents/`.)

> Not showing? Right-click the Chat view → **Diagnostics** to see loaded
> customizations and errors. Ensure custom agents are enabled by policy.

## Step 3 — Run the planner

1. Select the **planner** agent.
2. Prompt:

   > Add a `removeItem(cart, sku)` function to `sample-app/src/cart.js` that
   > removes the matching item. Plan it.

3. The planner (read-only) returns a numbered plan without editing files.

## Step 4 — Take the handoff

1. After the response, a **Start Implementation** button appears.
2. Select it. The chat switches to **implementer** with the prompt pre-filled.
3. Review the pre-filled prompt, then submit it.
4. The implementer edits `cart.js`. Run the tests:

   ```bash
   cd sample-app
   npm test
   ```

## Step 5 — Reflect

- You kept a **human gate** between planning and editing (`send: false`).
- The planner had **no edit tools**, so it couldn't change code by accident.

---

## Checkpoint

- [ ] `removeItem` exists in `cart.js`.
- [ ] Tests still pass.
- [ ] You understand `label`, `agent`, `prompt`, and `send`.

## Challenge

Change the planner handoff to `send: true` and re-run. Notice the implementer
starts **immediately** with no gate. Then read
[docs/ubb-impact.md](../docs/ubb-impact.md) and decide when that trade-off is
worth it. (Set it back to `send: false` when done.)

Next: [Lab 02 — Review Gate](lab-02-review-gate.md)
