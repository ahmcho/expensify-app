import { createSlice } from '@reduxjs/toolkit';
import { endOfMonth, startOfMonth } from '../utils/dates';

const filtersSlice = createSlice({
    name: 'filters',
    initialState: {
        text: '',
        sortBy: 'date',
        startDate: startOfMonth(),
        endDate: endOfMonth()
    },
    reducers: {
        setTextFilter(state, { payload }) {
            state.text = payload;
        },
        sortByDate(state) {
            state.sortBy = 'date';
        },
        sortByAmount(state) {
            state.sortBy = 'amount';
        },
        setStartDate(state, { payload }) {
            state.startDate = payload;
        },
        setEndDate(state, { payload }) {
            state.endDate = payload;
        }
    }
});

export const { setTextFilter, sortByDate, sortByAmount, setStartDate, setEndDate } = filtersSlice.actions;
export default filtersSlice.reducer;
