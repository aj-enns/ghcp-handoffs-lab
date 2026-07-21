# Usage-Based Billing (UBB) Impact of Handoffs

> **Heads up:** GitHub Copilot's exact pricing, credit allowances, and model
> multipliers change over time. This document explains the *mechanics* of how
> handoffs affect consumption so you can reason about cost — always confirm
> current numbers in the official docs:
> [Usage-based billing for individuals](https://docs.github.com/en/copilot/concepts/billing/usage-based-billing-for-individuals)
> and [Models and pricing](https://docs.github.com/en/copilot/reference/copilot-billing/models-and-pricing).

> This document is self-contained and can be used independently.
>
> **Related resource (optional):** For deeper background on token strategy,
> model selection, and agent cost controls, see
> [token-economy](https://github.com/aj-enns/token-economy).

## The short version

A handoff **starts a new agent turn**. Each turn an agent takes consumes
**billable tokens that convert to AI credits**, and agent mode can make **multiple** model
requests per turn as it calls tools and iterates. So:

> **More handoffs → more agent turns → more billable tokens/AI credits.** A 3-step
> workflow costs *at least* as much as running those 3 steps individually, plus
> the tokens needed to re-establish context at each step.

## What drives cost in a handoff workflow

| Factor | Effect on cost |
| --- | --- |
| **Number of steps** | Each agent step is billed work. A longer chain costs more. |
| **`send: true` (auto-submit)** | Kicks off the next billable turn **without a human checkpoint**. Easy to run up cost unintentionally. |
| **`model:` per handoff** | Models have different per-token prices. Choosing a lighter model for cheap steps reduces cost. |
| **Context carried forward** | The pre-filled prompt + prior context increase input tokens on the next step. |
| **Tool iterations within a step** | Agent mode may make several model calls per turn (searching, editing, re-reading). |
| **Retries / loop-backs** | A "Back to Implement" handoff repeats a billable step. |

## Cost levers you control

1. **Keep `send: false` on expensive or optional steps.** The human gate is
   also a **cost gate** — you only pay for the next step if you choose to run it.

2. **Match the model to the step.** Planning and review are often fine on a
  lighter/cheaper model; reserve stronger models for hard implementation.

   ```markdown
   handoffs:
     - label: Quick Review
       agent: reviewer
       prompt: Review the change above for correctness and security.
       send: false
       model: GPT-5.2 (copilot)   # pick a lower-multiplier model for review
   ```

3. **Keep steps focused.** A tightly scoped prompt uses fewer tool iterations
   than an open-ended one.

4. **Don't over-chain.** Collapse steps that don't need a real boundary
   (see [when-to-use.md](when-to-use.md)).

5. **Trim carried context.** Hand off a concise summary/plan rather than asking
   the next agent to re-ingest everything.

## Worked mental model

Imagine a workflow: **Plan → Implement → Review**, each step run once.

```
Total ≈ (Plan turn)   × plan model multiplier
      + (Implement turn) × implement model multiplier   ← usually the priciest
      + (Review turn)  × review model multiplier
```

Use this as a **mental shape**, not a literal formula. Under UBB, think in
per-token pricing by model and total tokens consumed per step.

Now add one loop-back (Review found an issue → back to Implement → Review again):

```
+ (Implement turn again) + (Review turn again)
```

Two extra billable turns. This is why a **human review gate** (`send: false`)
matters: you decide whether the loop-back is worth it before paying for it.

## For teams and admins

- **Budgets & alerts.** Set spending budgets so chained/auto-send workflows
  can't run unbounded. See
  [Budgets for usage-based billing](https://docs.github.com/en/copilot/concepts/billing/budgets-for-usage-based-billing).
- **Model policy.** Restrict which models are available so handoff `model:`
  fields can't select the most expensive options.
- **Review shared agents.** When agents ship in `.github/agents/`, review their
  `send` flags and `model` choices in code review — treat them as cost config.
- **Monitor usage.** Track AI credit and token consumption via the
  [usage metrics dashboard](https://docs.github.com/en/copilot/how-tos/administer-copilot/view-usage-and-adoption).

## Checklist before you ship a handoff workflow

- [ ] Are expensive/irreversible steps set to `send: false`?
- [ ] Is each step on the **cheapest model that still works**?
- [ ] Are there redundant steps that could be merged?
- [ ] Is the carried-forward prompt concise?
- [ ] Do you have a budget/alert if this runs at scale?

---

Related: [when-to-use.md](when-to-use.md) · [concepts.md](concepts.md)
