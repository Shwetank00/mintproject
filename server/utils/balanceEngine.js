// Simplifies debts to minimize transactions
const simplifyDebts = (transactions) => {
  let balances = {};

  // Calculate net balance for each person
  transactions.forEach((t) => {
    balances[t.from] = (balances[t.from] || 0) - t.amount;
    balances[t.to] = (balances[t.to] || 0) + t.amount;
  });

  let debtors = [];
  let creditors = [];

  for (const [person, amount] of Object.entries(balances)) {
    if (amount < -0.01) debtors.push({ person, amount });
    if (amount > 0.01) creditors.push({ person, amount });
  }

  debtors.sort((a, b) => a.amount - b.amount);
  creditors.sort((a, b) => b.amount - a.amount);

  let settlements = [];
  let i = 0; // debtor index
  let j = 0; // creditor index

  while (i < debtors.length && j < creditors.length) {
    let debtor = debtors[i];
    let creditor = creditors[j];

    // The amount to settle is the minimum of what's owed vs what's receivable
    let amount = Math.min(Math.abs(debtor.amount), creditor.amount);

    settlements.push({
      from: debtor.person,
      to: creditor.person,
      amount: parseFloat(amount.toFixed(2)),
    });

    debtor.amount += amount;
    creditor.amount -= amount;

    if (Math.abs(debtor.amount) < 0.01) i++;
    if (creditor.amount < 0.01) j++;
  }

  return settlements;
};

module.exports = { simplifyDebts };
