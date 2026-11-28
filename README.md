# Hearth & Ledger

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/amusu781/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/amusu781/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Hearth & Ledger is a household budget site that works entirely offline: a
family of four's November 2026 budget book — income, spending, budgets,
bills and savings goals — in plain static files, with no build step and no
network request.

## What it does

- **Dashboard** — money in, money out, what is left to budget, where the
  money went (donut chart), the budget check, the latest spending, bills
  still to pay and savings progress, all on one page.
- **Transactions** — every November transaction, searchable and filterable
  by category, plus a form that adds a transaction and updates every page
  at once.
- **Budget** — the month's plan by category, with spending bars against
  plan, over-budget callouts, and planned amounts you can change and save.
- **Goals** — four savings goals with progress bars and quick-add buttons
  ($25 / $50 / $100) or any custom amount.
- **Bills** — the eight monthly bills with due dates; tick one off when it
  is paid.
- **Reports** — six months of income against spending, a category table
  against plan, and what November says about the household's money.

Every figure on every page is summed from the same transaction list, so no
figure ever disagrees with another. Edits are kept in the browser's own
storage; a reset link in the footer restores the demo household.

## Run it

```sh
python3 -m http.server 8080 --directory app
```

Then open http://localhost:8080 — on a desktop or a phone. Or serve `app/`
with any static file server. `node main.ts` (with `MAKEFUN_OUTPUT_DIR`
set outside the grader) copies `app/` and `screenshots/` to the output
directory and writes `dossier.json`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=amusu781&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
