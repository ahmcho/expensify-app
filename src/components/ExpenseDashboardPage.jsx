import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchExpenses } from '../slices/expenses';
import { getExpensesTotal, getVisibleExpenses } from '../selectors';
import ExpensesSummary from './ExpensesSummary';
import ExpenseListFilters from './ExpenseListFilters';
import ExpenseList from './ExpenseList';
import LoadingPage from './LoadingPage';

const ExpenseDashboardPage = () => {
    const dispatch = useDispatch();
    const expenses = useSelector((state) => state.expenses);
    const filters = useSelector((state) => state.filters);

    useEffect(() => {
        dispatch(fetchExpenses());
    }, [dispatch]);

    if (expenses.status === 'loading' && expenses.items.length === 0) {
        return <LoadingPage />;
    }

    const visible = getVisibleExpenses(expenses.items, filters);

    return (
        <div>
            <div className="page-header">
                <div className="content-container">
                    <ExpensesSummary count={visible.length} total={getExpensesTotal(visible)} />
                    <div className="page-header__actions">
                        <Link className="button" to="/create">Add Expense</Link>
                    </div>
                </div>
            </div>
            <div className="content-container">
                <ExpenseListFilters />
                <ExpenseList expenses={visible} status={expenses.status} />
            </div>
        </div>
    );
};

export default ExpenseDashboardPage;
