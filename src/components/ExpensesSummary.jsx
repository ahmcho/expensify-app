import React from 'react';
import { formatCents } from '../utils/money';

const ExpensesSummary = ({ count, total }) => (
    <h1 className="page-header__title">
        Viewing <span>{count}</span> {count === 1 ? 'expense' : 'expenses'} totalling <span>{formatCents(total)}</span>
    </h1>
);

export default ExpensesSummary;
