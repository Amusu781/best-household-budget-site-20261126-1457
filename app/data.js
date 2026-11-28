// Hearth & Ledger — the household's own figures.
//
// One month of real, coherent data for a family of four (Ada and Chidi
// Okafor, two children) in November 2026. Every page of the site reads from
// this one seed: the dashboard totals, the budget bars and the reports all
// sum the same transactions, so no figure on the site ever disagrees with
// another. Amounts are in US dollars. Editing the site (adding a
// transaction, changing a budget, paying a bill, funding a goal) writes over
// this seed in the browser's own storage and never touches this file.

window.LEDGER_SEED = {
  household: {
    name: 'The Okafor Household',
    month: 'November 2026',
    monthShort: 'Nov 2026',
    members: 'Ada & Chidi, Amara (9) and Tobi (6)',
    currency: '$',
    today: '28 November 2026',
  },

  // Monthly income, by source. Total: $6,030.
  income: [
    { source: "Ada's salary — teaching", amount: 3200, day: 1 },
    { source: "Chidi's salary — logistics", amount: 2450, day: 5 },
    { source: 'Chidi — weekend deliveries', amount: 190, day: 14 },
    { source: 'Chidi — weekend deliveries', amount: 190, day: 25 },
  ],

  // What the household planned to spend, by category, for November.
  // Total planned spending: $3,785. Planned saving: $800.
  budgets: [
    { id: 'housing', label: 'Housing', planned: 1450, note: 'Rent, Maple Court Apartments' },
    { id: 'groceries', label: 'Groceries', planned: 720, note: 'Weekly shop, two supermarkets' },
    { id: 'transport', label: 'Transport', planned: 310, note: 'Metro pass, fuel and bus top-ups' },
    { id: 'utilities', label: 'Utilities', planned: 265, note: 'Power, internet, water, phones' },
    { id: 'dining', label: 'Eating out', planned: 180, note: 'Pizza night, takeaway, brunch' },
    { id: 'kids', label: 'Kids & school', planned: 340, note: 'Lunches, trips, books, kit' },
    { id: 'health', label: 'Health', planned: 150, note: 'Pharmacy, dentist, vitamins' },
    { id: 'entertainment', label: 'Entertainment', planned: 120, note: 'Cinema, streaming' },
    { id: 'clothing', label: 'Clothing', planned: 100, note: 'Winter coats and boots' },
    { id: 'misc', label: 'Everything else', planned: 150, note: 'Haircuts, gifts, odds and ends' },
  ],

  // Every November transaction, newest last. Category totals are summed
  // from this list, never typed in twice: groceries $797.20, transport
  // $220.90, utilities $293.59, dining $137.70, kids $305.30, health
  // $146.25, entertainment $69.99, clothing $89.99, housing $1,450.00,
  // everything else $65.00. Total spent: $3,575.92.
  transactions: [
    { id: 't01', date: '2026-11-01', desc: 'Rent — Maple Court Apartments', category: 'housing', amount: 1450.0 },
    { id: 't02', date: '2026-11-02', desc: 'Weekly shop — Whole Foods', category: 'groceries', amount: 142.6 },
    { id: 't03', date: '2026-11-02', desc: 'Metro monthly pass', category: 'transport', amount: 96.0 },
    { id: 't04', date: '2026-11-03', desc: 'Electricity — City Power', category: 'utilities', amount: 118.4 },
    { id: 't05', date: '2026-11-03', desc: 'School lunch fees — Amara & Tobi', category: 'kids', amount: 85.0 },
    { id: 't06', date: '2026-11-04', desc: 'Pharmacy — inhaler refill', category: 'health', amount: 42.5 },
    { id: 't07', date: '2026-11-06', desc: 'Weekly shop — Trader Joe’s', category: 'groceries', amount: 128.35 },
    { id: 't08', date: '2026-11-07', desc: 'Family pizza night', category: 'dining', amount: 46.8 },
    { id: 't09', date: '2026-11-08', desc: 'Fuel — Shell', category: 'transport', amount: 52.3 },
    { id: 't10', date: '2026-11-09', desc: 'Internet — FiberOne', category: 'utilities', amount: 64.99 },
    { id: 't11', date: '2026-11-10', desc: 'Kids’ football boots', category: 'kids', amount: 58.0 },
    { id: 't12', date: '2026-11-11', desc: 'Water bill', category: 'utilities', amount: 38.2 },
    { id: 't13', date: '2026-11-12', desc: 'Weekly shop — Whole Foods', category: 'groceries', amount: 156.9 },
    { id: 't14', date: '2026-11-13', desc: 'Cinema — family film, four tickets', category: 'entertainment', amount: 54.0 },
    { id: 't15', date: '2026-11-15', desc: 'Pharmacy — vitamins', category: 'health', amount: 28.75 },
    { id: 't16', date: '2026-11-16', desc: 'Takeaway — Thai', category: 'dining', amount: 38.5 },
    { id: 't17', date: '2026-11-17', desc: 'Bus top-up', category: 'transport', amount: 24.0 },
    { id: 't18', date: '2026-11-18', desc: 'Weekly shop — Trader Joe’s', category: 'groceries', amount: 134.2 },
    { id: 't19', date: '2026-11-19', desc: 'School trip deposit — Amara', category: 'kids', amount: 120.0 },
    { id: 't20', date: '2026-11-20', desc: 'Haircuts — the whole family', category: 'misc', amount: 65.0 },
    { id: 't21', date: '2026-11-21', desc: 'Streaming — monthly', category: 'entertainment', amount: 15.99 },
    { id: 't22', date: '2026-11-22', desc: 'Weekly shop — Whole Foods', category: 'groceries', amount: 148.75 },
    { id: 't23', date: '2026-11-23', desc: 'Fuel — Shell', category: 'transport', amount: 48.6 },
    { id: 't24', date: '2026-11-24', desc: 'Dentist check-up — Tobi', category: 'health', amount: 75.0 },
    { id: 't25', date: '2026-11-26', desc: 'Thanksgiving groceries top-up', category: 'groceries', amount: 86.4 },
    { id: 't26', date: '2026-11-27', desc: 'Winter coats — Amara & Tobi', category: 'clothing', amount: 89.99 },
    { id: 't27', date: '2026-11-28', desc: 'Bookshop — school books', category: 'kids', amount: 42.3 },
    { id: 't28', date: '2026-11-29', desc: 'Café — Sunday brunch', category: 'dining', amount: 52.4 },
    { id: 't29', date: '2026-11-30', desc: 'Phone bill — both lines', category: 'utilities', amount: 72.0 },
  ],

  // Bills that repeat every month, with the day they fall due and whether
  // this month's one is paid. The 30th's phone bill is still open.
  bills: [
    { id: 'b1', name: 'Rent — Maple Court', amount: 1450.0, due: 1, paid: true },
    { id: 'b2', name: 'Electricity — City Power', amount: 118.4, due: 3, paid: true },
    { id: 'b3', name: 'Gym — Riverside Fitness', amount: 45.0, due: 5, paid: true },
    { id: 'b4', name: 'Internet — FiberOne', amount: 64.99, due: 9, paid: true },
    { id: 'b5', name: 'Water bill', amount: 38.2, due: 11, paid: true },
    { id: 'b6', name: 'Car insurance', amount: 96.0, due: 15, paid: true },
    { id: 'b7', name: 'Streaming', amount: 15.99, due: 21, paid: true },
    { id: 'b8', name: 'Phone bill — both lines', amount: 72.0, due: 30, paid: false },
  ],

  // Savings goals. Emergency fund $4,350 of $6,000; family car $3,100 of
  // $12,000; summer holiday $1,150 of $2,500; school fund $900 of $3,000.
  goals: [
    { id: 'g1', name: 'Emergency fund', target: 6000, saved: 4350, note: 'Three months of essentials, for the unexpected.' },
    { id: 'g2', name: 'Family car', target: 12000, saved: 3100, note: 'Replace the 2011 hatchback before next winter.' },
    { id: 'g3', name: 'Summer holiday', target: 2500, saved: 1150, note: 'Two weeks by the coast, flights included.' },
    { id: 'g4', name: 'School fund', target: 3000, saved: 900, note: 'Next year’s fees, books and trips.' },
  ],

  // The last six months, for the trend chart on the Reports page.
  history: [
    { month: 'Jun 2026', income: 5890, spent: 3420, saved: 700 },
    { month: 'Jul 2026', income: 6010, spent: 3680, saved: 800 },
    { month: 'Aug 2026', income: 5940, spent: 3910, saved: 750 },
    { month: 'Sep 2026', income: 5980, spent: 3540, saved: 800 },
    { month: 'Oct 2026', income: 6040, spent: 3720, saved: 850 },
    { month: 'Nov 2026', income: 6030, spent: 3575.92, saved: 800 },
  ],

  // The household's own saving target for the month.
  savingsTarget: 800,
};
