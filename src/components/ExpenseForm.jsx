import React, { useState } from 'react';
import { dayToTimestamp, timestampToDay, toInputDate } from '../utils/dates';
import { parseAmountToCents } from '../utils/money';

const ExpenseForm = ({ expense, onSubmit, serverError }) => {
    const [description, setDescription] = useState(expense?.description ?? '');
    const [note, setNote] = useState(expense?.note ?? '');
    const [amount, setAmount] = useState(expense ? String(expense.amount / 100) : '');
    const [day, setDay] = useState(expense ? timestampToDay(expense.createdAt) : toInputDate(new Date()));
    const [error, setError] = useState('');

    const handleAmount = (e) => {
        const value = e.target.value;
        if (value === '' || /^\d*\.?\d{0,2}$/.test(value)) {
            setAmount(value);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const cents = parseAmountToCents(amount);
        if (!description.trim() || cents === null || !day) {
            setError('Please provide description, amount and date.');
            return;
        }
        setError('');
        // keep the original time of day when the date has not changed
        const createdAt = expense && day === timestampToDay(expense.createdAt)
            ? expense.createdAt
            : dayToTimestamp(day);
        onSubmit({ description: description.trim(), note, amount: cents, createdAt });
    };

    return (
        <form className="form" onSubmit={handleSubmit}>
            {(error || serverError) && <p className="form__error">{error || serverError}</p>}
            <input
                className="text-input"
                type="text"
                placeholder="Description"
                autoFocus
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />
            <input
                className="text-input"
                type="text"
                inputMode="decimal"
                placeholder="Amount"
                value={amount}
                onChange={handleAmount}
            />
            <input
                className="text-input"
                type="date"
                value={day}
                onChange={(e) => setDay(e.target.value)}
            />
            <textarea
                className="textarea"
                placeholder="Add a note for your expense (optional)"
                value={note}
                onChange={(e) => setNote(e.target.value)}
            />
            <div>
                <button className="button">Save Expense</button>
            </div>
        </form>
    );
};

export default ExpenseForm;
