import { getExpensesTotal, getVisibleExpenses } from '../selectors';

const expenses = [
    { id: '1', description: 'Rent', amount: 150000, createdAt: new Date(2026, 0, 3, 12).getTime() },
    { id: '2', description: 'Coffee', amount: 450, createdAt: new Date(2026, 0, 10, 12).getTime() },
    { id: '3', description: 'Groceries', amount: 8200, createdAt: new Date(2026, 1, 1, 12).getTime() }
];
const base = { text: '', sortBy: 'date', startDate: null, endDate: null };

test('sorts newest first by default', () => {
    expect(getVisibleExpenses(expenses, base).map((e) => e.id)).toEqual(['3', '2', '1']);
});

test('sorts by amount, largest first', () => {
    expect(getVisibleExpenses(expenses, { ...base, sortBy: 'amount' }).map((e) => e.id)).toEqual(['1', '3', '2']);
});

test('filters by case-insensitive description text', () => {
    expect(getVisibleExpenses(expenses, { ...base, text: 'COF' }).map((e) => e.id)).toEqual(['2']);
});

test('filters by an inclusive date range', () => {
    const result = getVisibleExpenses(expenses, { ...base, startDate: '2026-01-03', endDate: '2026-01-10' });
    expect(result.map((e) => e.id)).toEqual(['2', '1']);
});

test('totals amounts in cents', () => {
    expect(getExpensesTotal(expenses)).toBe(158650);
    expect(getExpensesTotal([])).toBe(0);
});
