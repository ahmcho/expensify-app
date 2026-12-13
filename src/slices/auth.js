import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { clearStoredToken, getStoredToken, request, storeToken } from '../api';

export const authenticate = createAsyncThunk(
    'auth/authenticate',
    async ({ mode, email, password }, { rejectWithValue }) => {
        try {
            return await request('POST', `/auth/${mode}`, { email, password }, null);
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

const authSlice = createSlice({
    name: 'auth',
    initialState: { token: getStoredToken(), email: null, error: null, status: 'idle' },
    reducers: {
        logout(state) {
            clearStoredToken();
            state.token = null;
            state.email = null;
        },
        clearAuthError(state) {
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(authenticate.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(authenticate.fulfilled, (state, { payload }) => {
                storeToken(payload.token);
                state.status = 'idle';
                state.token = payload.token;
                state.email = payload.email;
            })
            .addCase(authenticate.rejected, (state, { payload, error }) => {
                state.status = 'idle';
                state.error = payload || error.message;
            });
    }
});

export const { logout, clearAuthError } = authSlice.actions;
export default authSlice.reducer;
