import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { authenticate, clearAuthError } from '../slices/auth';

const LoginPage = () => {
    const dispatch = useDispatch();
    const { error, status } = useSelector((state) => state.auth);
    const [mode, setMode] = useState('login');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const toggleMode = () => {
        setMode(mode === 'login' ? 'register' : 'login');
        dispatch(clearAuthError());
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(authenticate({ mode, email, password }));
    };

    return (
        <div className="box-layout">
            <div className="box-layout__box">
                <h1 className="box-layout__title">Expensify</h1>
                <p>Track your spending.</p>
                <form className="form" onSubmit={handleSubmit}>
                    {error && <p className="form__error">{error}</p>}
                    <input
                        className="text-input"
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        className="text-input"
                        type="password"
                        placeholder="Password (at least 6 characters)"
                        minLength={6}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <button className="button" disabled={status === 'loading'}>
                        {mode === 'login' ? 'Log in' : 'Create account'}
                    </button>
                    <button type="button" className="button button--link" onClick={toggleMode}>
                        {mode === 'login' ? 'Need an account? Create one' : 'Already have an account? Log in'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;
