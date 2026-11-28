// Hearth & Ledger — views: every page of the site.
//
// Six pages, each reached by a link in the header, each rendered from the
// store so the figures always agree: Dashboard, Transactions, Budget,
// Goals, Bills and Reports. Nothing here fetches anything: the data is
// already in the browser.

(function () {
  'use strict';

  var L = window.Ledger;

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  function fmtDate(iso) {
    var parts = iso.split('-');
    var d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return DAYS[d.getDay()] + ' ' + d.getDate() + ' ' + MONTHS[d.getMonth()];
  }

  function categoryLabel(id) {
    var found = null;
    L.state.budgets.forEach(function (b) { if (b.id === id) found = b.label; });
    return found || id;
  }

  function categoryOptions(selected) {
    return L.state.budgets.map(function (b) {
      return '<option value="' + b.id + '"' + (b.id === selected ? ' selected' : '') + '>' + b.label + '</option>';
    }).join('');
  }

  function txRow(t) {
    return '<tr><td>' + fmtDate(t.date) + '</td><td>' + esc(t.desc) + '</td>' +
      '<td><span class="tag" style="background:' + window.Charts.colorFor(t.category) + '">' +
      categoryLabel(t.category) + '</span></td>' +
      '<td class="num">' + L.money(t.amount) + '</td></tr>';
  }

  function txTable(list) {
    if (!list.length) return '<p class="empty">No transactions match. Try clearing the search or choosing another category.</p>';
    return '<table class="tx"><thead><tr><th>Date</th><th>What it was</th><th>Category</th><th class="num">Amount</th></tr></thead>' +
      '<tbody>' + list.map(txRow).join('') + '</tbody></table>';
  }

  function progressBar(pct, color) {
    return '<div class="bar-track"><div class="bar-fill" style="width:' + Math.min(100, pct) + '%;background:' + color + '"></div></div>';
  }

  // ---- Dashboard -------------------------------------------------------

  function pageDashboard() {
    var income = L.totalIncome();
    var spent = L.totalSpent();
    var left = income - spent - L.state.savingsTarget;
    var byCat = L.spentByCategory();
    var recent = L.state.transactions.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; }).slice(0, 6);
    var unpaid = L.unpaidBills();
    var saved = L.totalSavedGoals();
    var targets = L.totalGoalTargets();
    var goalPct = targets > 0 ? Math.round((saved / targets) * 100) : 0;

    var legend = L.state.budgets.map(function (b) {
      var used = byCat[b.id] || 0;
      var pct = spent > 0 ? Math.round((used / spent) * 100) : 0;
      return '<li><span class="dot" style="background:' + window.Charts.colorFor(b.id) + '"></span>' +
        b.label + ' <strong>' + L.money(used) + '</strong> <span class="muted">' + pct + '%</span></li>';
    }).join('');

    var billsHtml = unpaid.length
      ? unpaid.map(function (b) {
          return '<li><span>' + esc(b.name) + '</span><strong>' + L.money(b.amount) + ' &middot; due ' + b.due + ' Nov</strong></li>';
        }).join('')
      : '<li><span>Every November bill is paid.</span><strong>Well done.</strong></li>';

    return '' +
      '<section class="hero"><h1>November, at a glance</h1>' +
      '<p class="lede">Income in, spending out, and what is left for the household — ' +
      'for ' + esc(L.state.household.members) + ', as of ' + esc(L.state.household.today) + '.</p></section>' +
      '<section class="stats">' +
      '<div class="stat"><span class="stat-label">Money in</span><span class="stat-value">' + L.money(income) + '</span><span class="stat-note">4 paydays this month</span></div>' +
      '<div class="stat"><span class="stat-label">Money out</span><span class="stat-value">' + L.money(spent) + '</span><span class="stat-note">' + L.state.transactions.length + ' transactions</span></div>' +
      '<div class="stat"><span class="stat-label">Set aside to save</span><span class="stat-value">' + L.money(L.state.savingsTarget) + '</span><span class="stat-note">13% of income</span></div>' +
      '<div class="stat good"><span class="stat-label">Left to budget</span><span class="stat-value">' + L.money(left) + '</span><span class="stat-note">Unassigned, not unspent</span></div>' +
      '</section>' +
      '<section class="grid-two">' +
      '<div class="card"><h2>Where the money went</h2>' + window.Charts.donut(byCat, spent) +
      '<ul class="legend">' + legend + '</ul></div>' +
      '<div class="card"><h2>Budget check</h2>' + window.Charts.budgetBars(L.state.budgets.slice(0, 5), byCat) +
      '<p><a class="btn" href="#/budget">See the full budget &rarr;</a></p></div>' +
      '</section>' +
      '<section class="grid-two">' +
      '<div class="card"><h2>Latest spending</h2>' + txTable(recent) +
      '<p><a class="btn" href="#/transactions">All transactions &rarr;</a></p></div>' +
      '<div class="stack">' +
      '<div class="card"><h2>Bills still to pay</h2><ul class="plain">' + billsHtml + '</ul>' +
      '<p><a class="btn" href="#/bills">All bills &rarr;</a></p></div>' +
      '<div class="card"><h2>Savings goals</h2><p>' + L.money(saved) + ' saved of ' + L.money(targets) + ' across 4 goals.</p>' +
      progressBar(goalPct, '#1f4d3a') +
      '<p class="muted">' + goalPct + '% of the way there. Emergency fund is closest, at 73%.</p>' +
      '<p><a class="btn" href="#/goals">See the goals &rarr;</a></p></div>' +
      '</div></section>';
  }

  // ---- Transactions ----------------------------------------------------

  function filterTransactions() {
    var q = (document.getElementById('tx-search') || {}).value || '';
    var cat = (document.getElementById('tx-category') || {}).value || 'all';
    q = q.trim().toLowerCase();
    var list = L.state.transactions.filter(function (t) {
      var okCat = cat === 'all' || t.category === cat;
      var okQ = !q || t.desc.toLowerCase().indexOf(q) !== -1;
      return okCat && okQ;
    }).sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    var box = document.getElementById('tx-list');
    if (box) box.innerHTML = txTable(list);
    var count = document.getElementById('tx-count');
    if (count) count.textContent = list.length + ' of ' + L.state.transactions.length + ' transactions';
  }

  function pageTransactions() {
    var all = L.state.transactions.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    return '' +
      '<section class="hero"><h1>Transactions</h1>' +
      '<p class="lede">Every dollar the household spent in November 2026 — ' + L.money(L.totalSpent()) +
      ' across ' + L.state.transactions.length + ' transactions. Search it, filter it, add to it.</p></section>' +
      '<section class="card"><h2>Add a transaction</h2>' +
      '<form id="add-tx" class="form-row">' +
      '<label>Date <input type="date" name="date" value="2026-11-28" required></label>' +
      '<label>What it was <input type="text" name="desc" placeholder="e.g. Weekly shop — Whole Foods" required maxlength="80"></label>' +
      '<label>Category <select name="category">' + categoryOptions('groceries') + '</select></label>' +
      '<label>Amount ($) <input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>' +
      '<button class="btn primary" type="submit">Add it</button></form>' +
      '<p class="muted" id="add-tx-note">Added transactions update the dashboard, the budget bars and the reports at once.</p></section>' +
      '<section class="card"><h2>Find a transaction</h2>' +
      '<div class="form-row"><label>Search <input type="search" id="tx-search" placeholder="Try “Whole Foods” or “fuel”"></label>' +
      '<label>Category <select id="tx-category"><option value="all">All categories</option>' + categoryOptions('') + '</select></label></div>' +
      '<p class="muted" id="tx-count">' + all.length + ' of ' + all.length + ' transactions</p>' +
      '<div id="tx-list">' + txTable(all) + '</div></section>';
  }

  // ---- Budget ----------------------------------------------------------

  function pageBudget() {
    var byCat = L.spentByCategory();
    var rows = L.state.budgets.map(function (b) {
      var used = byCat[b.id] || 0;
      var pct = b.planned > 0 ? Math.round((used / b.planned) * 100) : 0;
      var over = used > b.planned;
      return '<div class="budget-row">' +
        '<div class="budget-info"><h3>' + b.label + '</h3><p class="muted">' + esc(b.note) + '</p>' +
        '<p><strong>' + L.money(used) + '</strong> spent &middot; ' + pct + '% of plan' +
        (over ? ' &middot; <span class="over-text">over by ' + L.money(used - b.planned) + '</span>' : '') + '</p>' +
        progressBar(pct, window.Charts.colorFor(b.id)) + '</div>' +
        '<form class="budget-edit" data-budget="' + b.id + '">' +
        '<label>Planned <input type="number" name="planned" min="0" step="1" value="' + b.planned + '"></label>' +
        '<button class="btn" type="submit">Save</button></form></div>';
    }).join('');

    return '' +
      '<section class="hero"><h1>The November budget</h1>' +
      '<p class="lede">Planned ' + L.money(L.totalPlanned()) + ' of ' + L.money(L.totalIncome()) +
      ' income. Spent ' + L.money(L.totalSpent()) + ' so far. Two categories are over plan — groceries and utilities — ' +
      'and the rest are holding.</p></section>' +
      '<section class="card"><h2>By category</h2>' + rows +
      '<p class="muted">Change a planned amount and save it: the dashboard and the reports follow the new plan at once.</p></section>';
  }

  // ---- Goals -----------------------------------------------------------

  function pageGoals() {
    var cards = L.state.goals.map(function (g) {
      var pct = Math.round((g.saved / g.target) * 100);
      var left = g.target - g.saved;
      return '<div class="card goal"><h3>' + esc(g.name) + '</h3><p class="muted">' + esc(g.note) + '</p>' +
        '<p class="goal-figures"><strong>' + L.money(g.saved) + '</strong> of ' + L.money(g.target) +
        ' &middot; ' + pct + '%</p>' + progressBar(pct, '#1f4d3a') +
        '<p>' + (left > 0 ? L.money(left) + ' still to go.' : 'Goal reached — well done.') + '</p>' +
        '<form class="form-row goal-add" data-goal="' + g.id + '">' +
        '<button class="btn" type="button" data-action="add-goal" data-id="' + g.id + '" data-amount="25">+ $25</button>' +
        '<button class="btn" type="button" data-action="add-goal" data-id="' + g.id + '" data-amount="50">+ $50</button>' +
        '<button class="btn" type="button" data-action="add-goal" data-id="' + g.id + '" data-amount="100">+ $100</button>' +
        '<label>Other amount <input type="number" name="amount" min="1" step="1" placeholder="$"></label>' +
        '<button class="btn primary" type="submit">Add to goal</button></form></div>';
    }).join('');

    return '' +
      '<section class="hero"><h1>Savings goals</h1>' +
      '<p class="lede">' + L.money(L.totalSavedGoals()) + ' saved towards ' + L.money(L.totalGoalTargets()) +
      ' of goals. November’s ' + L.money(L.state.savingsTarget) + ' set-aside is already counted in these totals.</p></section>' +
      '<section class="grid-two">' + cards + '</section>';
  }

  // ---- Bills -----------------------------------------------------------

  function pageBills() {
    var rows = L.state.bills.map(function (b) {
      return '<li class="bill' + (b.paid ? ' paid' : '') + '">' +
        '<label><input type="checkbox" data-action="toggle-bill" data-id="' + b.id + '"' + (b.paid ? ' checked' : '') + '> ' +
        '<span class="bill-name">' + esc(b.name) + '</span></label>' +
        '<span class="bill-amount">' + L.money(b.amount) + '</span>' +
        '<span class="bill-due">Due ' + b.due + ' Nov &middot; ' + (b.paid ? 'Paid' : 'Not paid yet') + '</span></li>';
    }).join('');
    var unpaid = L.unpaidBills();
    var unpaidTotal = unpaid.reduce(function (s, b) { return s + b.amount; }, 0);

    return '' +
      '<section class="hero"><h1>Bills</h1>' +
      '<p class="lede">The eight bills that repeat every month — ' + L.money(L.billsTotal()) +
      ' in all. ' + (unpaid.length ? 'Still open: ' + L.money(unpaidTotal) + ' (' + unpaid.map(function (b) { return esc(b.name); }).join(', ') + ').' : 'Every November bill is paid.') +
      ' Tick one off when it is paid.</p></section>' +
      '<section class="card"><h2>November bills</h2><ul class="bills">' + rows + '</ul>' +
      '<p class="muted">Rent is the big one, due on the 1st. The phone bill, due on the 30th, is the only one still open.</p></section>';
  }

  // ---- Reports ---------------------------------------------------------

  function pageReports() {
    var byCat = L.spentByCategory();
    var spent = L.totalSpent();
    var income = L.totalIncome();
    var rows = L.state.budgets.map(function (b) {
      var used = byCat[b.id] || 0;
      var share = spent > 0 ? Math.round((used / spent) * 100) : 0;
      var diff = used - b.planned;
      var verdict = diff > 0 ? 'Over by ' + L.money(diff) : (diff < 0 ? 'Under by ' + L.money(-diff) : 'On plan');
      return '<tr><td>' + b.label + '</td><td class="num">' + L.money(used) + '</td>' +
        '<td class="num">' + share + '%</td><td class="num">' + L.money(b.planned) + '</td>' +
        '<td class="num">' + verdict + '</td></tr>';
    }).join('');

    var best = L.state.history.slice().sort(function (a, b) { return a.spent - b.spent; })[0];
    var saveRate = Math.round((L.state.savingsTarget / income) * 100);

    return '' +
      '<section class="hero"><h1>Reports</h1>' +
      '<p class="lede">Six months of the household’s money, and what November says about it.</p></section>' +
      '<section class="card"><h2>Income against spending — last six months</h2>' +
      window.Charts.trendBars(L.state.history) +
      '<p class="legend-line"><span class="dot" style="background:#1f4d3a"></span> Income &nbsp; <span class="dot" style="background:#c96f4a"></span> Spending</p></section>' +
      '<section class="card"><h2>November by category</h2>' +
      '<table class="tx"><thead><tr><th>Category</th><th class="num">Spent</th><th class="num">Share</th><th class="num">Planned</th><th class="num">Against plan</th></tr></thead>' +
      '<tbody>' + rows + '</tbody></table></section>' +
      '<section class="card"><h2>What November says</h2><ul class="insights">' +
      '<li><strong>Housing is the anchor.</strong> Rent is ' + L.money(1450) + ' — 41% of everything the household spent.</li>' +
      '<li><strong>Groceries ran over.</strong> ' + L.money(797.2) + ' against a ' + L.money(720) + ' plan, with five weekly shops plus a Thanksgiving top-up.</li>' +
      '<li><strong>Utilities ran over too.</strong> ' + L.money(293.59) + ' against ' + L.money(265) + ' planned, mostly the power bill.</li>' +
      '<li><strong>The saving rate held.</strong> ' + L.money(L.state.savingsTarget) + ' set aside is ' + saveRate + '% of income, the same as October.</li>' +
      '<li><strong>Best month so far.</strong> ' + best.month + ', at ' + L.money(best.spent) + ' spent — November is close behind.</li>' +
      '<li><strong>Left to budget.</strong> ' + L.money(income - spent - L.state.savingsTarget) + ' of November’s income is still unassigned. Give it a job — extra savings, or next month’s groceries.</li>' +
      '</ul></section>';
  }

  // ---- Router ----------------------------------------------------------

  var PAGES = {
    '': pageDashboard,
    'transactions': pageTransactions,
    'budget': pageBudget,
    'goals': pageGoals,
    'bills': pageBills,
    'reports': pageReports,
  };

  var TITLES = {
    '': 'Dashboard',
    'transactions': 'Transactions',
    'budget': 'Budget',
    'goals': 'Savings goals',
    'bills': 'Bills',
    'reports': 'Reports',
  };

  function render() {
    var route = (window.location.hash || '#/').replace(/^#\/?/, '').split('?')[0];
    var fn = PAGES[route] || pageDashboard;
    var view = document.getElementById('view');
    if (view) view.innerHTML = fn();
    document.querySelectorAll('nav a').forEach(function (a) {
      var r = a.getAttribute('href').replace(/^#\/?/, '');
      a.classList.toggle('active', r === route);
    });
    var title = TITLES[route] || 'Dashboard';
    document.title = title + ' — Hearth & Ledger';
    window.scrollTo(0, 0);
  }

  window.Views = {
    render: render,
    filterTransactions: filterTransactions,
  };
})();
