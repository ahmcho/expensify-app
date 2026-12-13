import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addExpense } from '../slices/expenses';
import ExpenseForm from './ExpenseForm';

const AddExpensePage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [serverError, setServerError] = useState('');

    const handleSubmit = async (expense) => {
        try {
            await dispatch(addExpense(expense)).unwrap();
            navigate('/dashboard');
        } catch (error) {
            setServerError(error.message);
        }
    };

    return (
        <div className="content-container">
            <h1 className="page-header__title">Add Expense</h1>
            <ExpenseForm onSubmit={handleSubmit} serverError={serverError} />
        </div>
    );
};

export default AddExpensePage;
