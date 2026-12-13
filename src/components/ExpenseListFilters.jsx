import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setEndDate, setStartDate, setTextFilter, sortByAmount, sortByDate } from '../slices/filters';

const ExpenseListFilters = () => {
    const dispatch = useDispatch();
    const filters = useSelector((state) => state.filters);

    return (
        <div className="input-group">
            <div className="input-group__item">
                <input
                    className="text-input"
                    type="text"
                    placeholder="Search expenses"
                    value={filters.text}
                    onChange={(e) => dispatch(setTextFilter(e.target.value))}
                />
            </div>
            <div className="input-group__item">
                <select
                    className="select"
                    value={filters.sortBy}
                    onChange={(e) => (e.target.value === 'amount' ? dispatch(sortByAmount()) : dispatch(sortByDate()))}
                >
                    <option value="date">Date</option>
                    <option value="amount">Amount</option>
                </select>
            </div>
            <div className="input-group__item">
                <label>
                    From{' '}
                    <input
                        className="text-input"
                        type="date"
                        value={filters.startDate ?? ''}
                        onChange={(e) => dispatch(setStartDate(e.target.value || null))}
                    />
                </label>
            </div>
            <div className="input-group__item">
                <label>
                    To{' '}
                    <input
                        className="text-input"
                        type="date"
                        value={filters.endDate ?? ''}
                        onChange={(e) => dispatch(setEndDate(e.target.value || null))}
                    />
                </label>
            </div>
        </div>
    );
};

export default ExpenseListFilters;
