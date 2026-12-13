import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import ExpenseForm from '../components/ExpenseForm';

test('shows a validation error and does not submit without a description', () => {
    const onSubmit = vi.fn();
    render(<ExpenseForm onSubmit={onSubmit} />);
    fireEvent.change(screen.getByPlaceholderText('Amount'), { target: { value: '12.5' } });
    fireEvent.click(screen.getByText('Save Expense'));
    expect(screen.getByText('Please provide description, amount and date.')).toBeTruthy();
    expect(onSubmit).not.toHaveBeenCalled();
});

test('submits the amount in cents', () => {
    const onSubmit = vi.fn();
    render(<ExpenseForm onSubmit={onSubmit} />);
    fireEvent.change(screen.getByPlaceholderText('Description'), { target: { value: ' Coffee ' } });
    fireEvent.change(screen.getByPlaceholderText('Amount'), { target: { value: '4.5' } });
    fireEvent.click(screen.getByText('Save Expense'));
    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit.mock.calls[0][0]).toMatchObject({ description: 'Coffee', amount: 450, note: '' });
});

test('rejects more than two decimal places', () => {
    render(<ExpenseForm onSubmit={vi.fn()} />);
    const amount = screen.getByPlaceholderText('Amount');
    fireEvent.change(amount, { target: { value: '1.234' } });
    expect(amount.value).toBe('');
});
