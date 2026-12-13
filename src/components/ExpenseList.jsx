import React from 'react';
import ExpenseListItem from './ExpenseListItem';

const ExpenseList = ({ expenses, status }) => (
    <div className="content-container">
        <div className="list-header">
            <div className="show-for-mobile">Expenses</div>
            <div className="show-for-desktop">Expense</div>
            <div className="show-for-desktop">Amount</div>
        </div>
        <div className="list-body">
            {expenses.length === 0 ? (
                <div className="list-item list-item--message">
                    <span>{status === 'error' ? 'Could not load expenses' : 'No expenses match your filters'}</span>
                </div>
            ) : (
                expenses.map((expense) => <ExpenseListItem key={expense.id} {...expense} />)
            )}
        </div>
    </div>
);

export default ExpenseList;
