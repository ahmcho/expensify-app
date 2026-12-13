import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { clearExpenses } from '../slices/expenses';
import { logout } from '../slices/auth';

const Header = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const token = useSelector((state) => state.auth.token);

    const handleLogout = () => {
        dispatch(logout());
        dispatch(clearExpenses());
        navigate('/');
    };

    return (
        <header className="header">
            <div className="content-container header__content">
                <Link className="header__title" to={token ? '/dashboard' : '/'}>
                    <h1>Expensify</h1>
                </Link>
                {token && (
                    <button className="button button--link" onClick={handleLogout}>Logout</button>
                )}
            </div>
        </header>
    );
};

export default Header;
