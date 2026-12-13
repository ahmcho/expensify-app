import { configureStore } from '@reduxjs/toolkit';
import auth from './slices/auth';
import expenses from './slices/expenses';
import filters from './slices/filters';

const store = configureStore({
    reducer: { auth, expenses, filters }
});

export default store;
