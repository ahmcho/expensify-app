import React from 'react';
import { Link } from 'react-router-dom';
import { formatDay } from '../utils/dates';
import { formatCents } from '../utils/money';

const ExpenseListItem = ({ id, description, amount, createdAt }) => (
    <Link className="list-item" to={`/edit/${id}`}>
        <div>
            <h3 className="list-item__title">{description}</h3>
            <span className="list-item__sub-title">{formatDay(createdAt)}</span>
        </div>
        <h3 className="list-item__data">{formatCents(amount)}</h3>
    </Link>
);

export default ExpenseListItem;
