import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { editExpense, fetchExpenses, removeExpense } from '../slices/expenses';
import ExpenseForm from './ExpenseForm';
import DeleteModal from './DeleteModal';
import LoadingPage from './LoadingPage';
import NotFoundPage from './NotFoundPage';

const EditExpensePage = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { items, status } = useSelector((state) => state.expenses);
    const expense = items.find((item) => item.id === id);
    const [serverError, setServerError] = useState('');
    const [modalOpen, setModalOpen] = useState(false);

    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchExpenses());
        }
    }, [status, dispatch]);

    if (!expense) {
        return status === 'idle' || status === 'loading' ? <LoadingPage /> : <NotFoundPage />;
    }

    const handleSubmit = async (updates) => {
        try {
            await dispatch(editExpense({ id, ...updates })).unwrap();
            navigate('/dashboard');
        } catch (error) {
            setServerError(error.message);
        }
    };

    const handleRemove = async () => {
        try {
            await dispatch(removeExpense(id)).unwrap();
            navigate('/dashboard');
        } catch (error) {
            setServerError(error.message);
            setModalOpen(false);
        }
    };

    return (
        <div className="content-container">
            <h1 className="page-header__title">Edit Expense</h1>
            <ExpenseForm expense={expense} onSubmit={handleSubmit} serverError={serverError} />
            <button className="button button--secondary" onClick={() => setModalOpen(true)}>
                Remove Expense
            </button>
            <DeleteModal isOpen={modalOpen} onCancel={() => setModalOpen(false)} onConfirm={handleRemove} />
        </div>
    );
};

export default EditExpensePage;
