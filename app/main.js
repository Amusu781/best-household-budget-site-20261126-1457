// Hearth & Ledger — main: routing and the site's controls.
//
// Hash routing only: each page is a #/ address the header links to. All
// controls are handled here by delegation, so a page re-render never loses
// its buttons: adding a transaction, saving a budget, funding a goal,
// ticking a bill paid, searching the transactions, resetting the demo data.

(function () {
  'use strict';

  var L = window.Ledger;

  function rerender() {
    window.Views.render();
  }

  // Adding a transaction from the form on the Transactions page.
  document.addEventListener('submit', function (ev) {
    var form = ev.target;
    if (form.id === 'add-tx') {
      ev.preventDefault();
      var data = new FormData(form);
      var amount = parseFloat(data.get('amount'));
      var desc = String(data.get('desc') || '').trim();
      var date = String(data.get('date') || '2026-11-28');
      if (!desc || !(amount > 0)) return;
      L.addTransaction({
        date: date,
        desc: desc,
        category: String(data.get('category') || 'misc'),
        amount: Math.round(amount * 100) / 100,
      });
      form.reset();
      var dateInput = form.querySelector('input[name="date"]');
      if (dateInput) dateInput.value = '2026-11-28';
      var note = document.getElementById('add-tx-note');
      if (note) note.textContent = 'Added. The dashboard, budget bars and reports already include it.';
      rerender();
      return;
    }
    if (form.classList.contains('budget-edit')) {
      ev.preventDefault();
      var planned = parseFloat(new FormData(form).get('planned'));
      if (!isNaN(planned) && planned >= 0) {
        L.setBudget(form.getAttribute('data-budget'), planned);
        rerender();
      }
      return;
    }
    if (form.classList.contains('goal-add')) {
      ev.preventDefault();
      var gAmount = parseFloat(new FormData(form).get('amount'));
      if (!isNaN(gAmount) && gAmount > 0) {
        L.addToGoal(form.getAttribute('data-goal'), Math.round(gAmount * 100) / 100);
        rerender();
      }
      return;
    }
  });

  // Quick goal buttons (+$25 / +$50 / +$100) and the footer reset link.
  document.addEventListener('click', function (ev) {
    var el = ev.target.closest('[data-action]');
    if (!el) return;
    var action = el.getAttribute('data-action');
    if (action === 'add-goal') {
      var amount = parseFloat(el.getAttribute('data-amount'));
      if (amount > 0) {
        L.addToGoal(el.getAttribute('data-id'), amount);
        rerender();
      }
    } else if (action === 'reset') {
      ev.preventDefault();
      L.resetAll();
      rerender();
    }
  });

  // Bill checkboxes.
  document.addEventListener('change', function (ev) {
    var el = ev.target;
    if (el && el.getAttribute('data-action') === 'toggle-bill') {
      L.toggleBill(el.getAttribute('data-id'));
      rerender();
    }
  });

  // Transaction search and category filter, live, without re-rendering
  // the page (so the search box never loses focus mid-word).
  document.addEventListener('input', function (ev) {
    if (ev.target && (ev.target.id === 'tx-search' || ev.target.id === 'tx-category')) {
      window.Views.filterTransactions();
    }
  });
  document.addEventListener('change', function (ev) {
    if (ev.target && ev.target.id === 'tx-category') {
      window.Views.filterTransactions();
    }
  });

  window.addEventListener('hashchange', rerender);
  rerender();
})();
