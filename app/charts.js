// Hearth & Ledger — charts: small SVG charts drawn by hand.
//
// No chart library: a donut and two bar charts, built as SVG strings from
// the household's own figures. Keeping them hand-rolled keeps the first
// load small and the site working with no network at all.

(function () {
  'use strict';

  // One colour per budget category, in the site's palette.
  var COLORS = {
    housing: '#1f4d3a',
    groceries: '#c96f4a',
    transport: '#d9a441',
    utilities: '#4a7a96',
    dining: '#a8576e',
    kids: '#7a9a5b',
    health: '#8a6fb8',
    entertainment: '#c98a2e',
    clothing: '#5b8a8a',
    misc: '#9a8f7a',
  };

  function colorFor(id) {
    return COLORS[id] || '#888888';
  }

  // A donut of spending by category. Centre shows the total spent.
  function donut(spent, total) {
    var cx = 110, cy = 110, r = 84, inner = 58;
    var start = -Math.PI / 2;
    var parts = [];
    var legend = [];
    Object.keys(spent).forEach(function (id) {
      var value = spent[id];
      if (value <= 0 || total <= 0) return;
      var frac = value / total;
      var end = start + frac * Math.PI * 2;
      var large = frac > 0.5 ? 1 : 0;
      var x1 = cx + r * Math.cos(start), y1 = cy + r * Math.sin(start);
      var x2 = cx + r * Math.cos(end), y2 = cy + r * Math.sin(end);
      var ix1 = cx + inner * Math.cos(end), iy1 = cy + inner * Math.sin(end);
      var ix2 = cx + inner * Math.cos(start), iy2 = cy + inner * Math.sin(start);
      parts.push(
        '<path d="M ' + x1.toFixed(1) + ' ' + y1.toFixed(1) +
        ' A ' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x2.toFixed(1) + ' ' + y2.toFixed(1) +
        ' L ' + ix1.toFixed(1) + ' ' + iy1.toFixed(1) +
        ' A ' + inner + ' ' + inner + ' 0 ' + large + ' 0 ' + ix2.toFixed(1) + ' ' + iy2.toFixed(1) +
        ' Z" fill="' + colorFor(id) + '"><title>' + id + '</title></path>'
      );
      start = end;
    });
    var svg = '<svg viewBox="0 0 220 220" role="img" aria-label="Spending by category donut chart">' +
      parts.join('') +
      '<text x="110" y="104" text-anchor="middle" class="donut-total">' + window.Ledger.money(total) + '</text>' +
      '<text x="110" y="124" text-anchor="middle" class="donut-label">spent in November</text>' +
      '</svg>';
    return svg;
  }

  // Horizontal bars: one row per category, amount against its budget.
  function budgetBars(budgets, spent) {
    var rows = budgets.map(function (b) {
      var used = spent[b.id] || 0;
      var pct = b.planned > 0 ? Math.round((used / b.planned) * 100) : 0;
      var over = used > b.planned;
      var width = Math.min(100, pct);
      return '<div class="bar-row">' +
        '<div class="bar-head"><span>' + b.label + '</span>' +
        '<span class="bar-figures">' + window.Ledger.money(used) + ' of ' + window.Ledger.money(b.planned) +
        ' &middot; ' + pct + '%</span></div>' +
        '<div class="bar-track"><div class="bar-fill' + (over ? ' over' : '') +
        '" style="width:' + width + '%;background:' + colorFor(b.id) + '"></div></div>' +
        (over ? '<div class="bar-note">Over budget by ' + window.Ledger.money(used - b.planned) + '</div>' : '') +
        '</div>';
    });
    return rows.join('');
  }

  // Vertical bars: income against spending for each of the last six months.
  function trendBars(history) {
    var max = 0;
    history.forEach(function (h) { max = Math.max(max, h.income, h.spent); });
    var cols = history.map(function (h) {
      var ih = Math.round((h.income / max) * 120);
      var sh = Math.round((h.spent / max) * 120);
      return '<div class="trend-col">' +
        '<div class="trend-bars">' +
        '<div class="trend-bar income" style="height:' + ih + 'px" title="Income ' + window.Ledger.money(h.income) + '"></div>' +
        '<div class="trend-bar spent" style="height:' + sh + 'px" title="Spent ' + window.Ledger.money(h.spent) + '"></div>' +
        '</div>' +
        '<div class="trend-month">' + h.month + '</div>' +
        '<div class="trend-figures">' + window.Ledger.moneyShort(h.income) + ' in<br>' + window.Ledger.moneyShort(h.spent) + ' out</div>' +
        '</div>';
    });
    return '<div class="trend">' + cols.join('') + '</div>';
  }

  window.Charts = {
    donut: donut,
    budgetBars: budgetBars,
    trendBars: trendBars,
    colorFor: colorFor,
  };
})();
