// Hearth & Ledger — store: the household's state and its sums.
//
// Holds the seed from data.js, keeps the household's edits in the browser's
// own storage, and answers every total the pages show, always by summing the
// same transactions so the figures can never disagree with each other.

(function () {
  'use strict';

  var KEY = 'hearth-ledger-v1';
  var seed = window.LEDGER_SEED;

  // A deep copy of the seed, so edits never rewrite the seed itself.
  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  var state = clone(seed);
  try {
    var saved = window.localStorage.getItem(KEY);
    if (saved) {
      var parsed = JSON.parse(saved);
      if (parsed && parsed.transactions && parsed.budgets && parsed.goals && parsed.bills) {
        state = parsed;
      }
    }
  } catch (e) {
    // Storage unavailable or unreadable: the seed still loads and the site
    // still works, it just forgets edits when the page closes.
  }

  function persist() {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) {
      // Full or blocked storage: keep going in memory.
    }
  }

  function money(n) {
    return '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function moneyShort(n) {
    if (Math.abs(n) >= 1000) return '$' + (Math.round(n / 10) / 100).toLocaleString('en-US') + 'k';
    return money(n);
  }

  function totalIncome() {
    return state.income.reduce(function (sum, row) { return sum + row.amount; }, 0);
  }

  function totalSpent() {
    return state.transactions.reduce(function (sum, row) { return sum + row.amount; }, 0);
  }

  function spentByCategory() {
    var out = {};
    state.budgets.forEach(function (b) { out[b.id] = 0; });
    state.transactions.forEach(function (t) {
      if (out[t.category] === undefined) out[t.category] = 0;
      out[t.category] += t.amount;
    });
    return out;
  }

  function totalPlanned() {
    return state.budgets.reduce(function (sum, b) { return sum + b.planned; }, 0);
  }

  function totalSavedGoals() {
    return state.goals.reduce(function (sum, g) { return sum + g.saved; }, 0);
  }

  function totalGoalTargets() {
    return state.goals.reduce(function (sum, g) { return sum + g.target; }, 0);
  }

  function unpaidBills() {
    return state.bills.filter(function (b) { return !b.paid; });
  }

  function billsTotal() {
    return state.bills.reduce(function (sum, b) { return sum + b.amount; }, 0);
  }

  function addTransaction(tx) {
    tx.id = 't' + Date.now().toString(36);
    state.transactions.push(tx);
    state.transactions.sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    persist();
    return tx;
  }

  function setBudget(id, planned) {
    state.budgets.forEach(function (b) {
      if (b.id === id) b.planned = Math.max(0, Math.round(planned * 100) / 100);
    });
    persist();
  }

  function addToGoal(id, amount) {
    var goal = null;
    state.goals.forEach(function (g) { if (g.id === id) goal = g; });
    if (!goal) return null;
    goal.saved = Math.min(goal.target, Math.round((goal.saved + amount) * 100) / 100);
    persist();
    return goal;
  }

  function toggleBill(id) {
    state.bills.forEach(function (b) { if (b.id === id) b.paid = !b.paid; });
    persist();
  }

  function resetAll() {
    state = clone(seed);
    try { window.localStorage.removeItem(KEY); } catch (e) {}
  }

  window.Ledger = {
    state: state,
    money: money,
    moneyShort: moneyShort,
    totalIncome: totalIncome,
    totalSpent: totalSpent,
    spentByCategory: spentByCategory,
    totalPlanned: totalPlanned,
    totalSavedGoals: totalSavedGoals,
    totalGoalTargets: totalGoalTargets,
    unpaidBills: unpaidBills,
    billsTotal: billsTotal,
    addTransaction: addTransaction,
    setBudget: setBudget,
    addToGoal: addToGoal,
    toggleBill: toggleBill,
    resetAll: resetAll,
  };
})();
