// Inclusive day range on local time: 'YYYY-MM-DD' bounds become timestamps
const startOfDay = (day) => new Date(`${day}T00:00:00`).getTime();
const endOfDay = (day) => new Date(`${day}T23:59:59.999`).getTime();

export const getVisibleExpenses = (expenses, { text, sortBy, startDate, endDate }) => {
    const search = text.toLowerCase();
    const from = startDate ? startOfDay(startDate) : null;
    const to = endDate ? endOfDay(endDate) : null;

    return expenses
        .filter((expense) =>
            (from === null || expense.createdAt >= from) &&
            (to === null || expense.createdAt <= to) &&
            expense.description.toLowerCase().includes(search)
        )
        .sort((a, b) => (sortBy === 'amount' ? b.amount - a.amount : b.createdAt - a.createdAt));
};

export const getExpensesTotal = (expenses) =>
    expenses.reduce((total, expense) => total + expense.amount, 0);
