import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { request } from '../api';

export const fetchExpenses = createAsyncThunk('expenses/fetch', () => request('GET', '/expenses'));

export const addExpense = createAsyncThunk('expenses/add', (expense) =>
    request('POST', '/expenses', expense)
);

export const editExpense = createAsyncThunk('expenses/edit', ({ id, ...updates }) =>
    request('PUT', `/expenses/${id}`, updates)
);

export const removeExpense = createAsyncThunk('expenses/remove', async (id) => {
    await request('DELETE', `/expenses/${id}`);
    return id;
});

const expensesSlice = createSlice({
    name: 'expenses',
    initialState: { items: [], status: 'idle', error: null },
    reducers: {
        clearExpenses(state) {
            state.items = [];
            state.status = 'idle';
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchExpenses.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchExpenses.fulfilled, (state, { payload }) => {
                state.status = 'ready';
                state.items = payload;
            })
            .addCase(fetchExpenses.rejected, (state, { error }) => {
                state.status = 'error';
                state.error = error.message;
            })
            .addCase(addExpense.fulfilled, (state, { payload }) => {
                state.items.unshift(payload);
            })
            .addCase(editExpense.fulfilled, (state, { payload }) => {
                state.items = state.items.map((item) => (item.id === payload.id ? payload : item));
            })
            .addCase(removeExpense.fulfilled, (state, { payload }) => {
                state.items = state.items.filter((item) => item.id !== payload);
            });
    }
});

export const { clearExpenses } = expensesSlice.actions;
export default expensesSlice.reducer;
