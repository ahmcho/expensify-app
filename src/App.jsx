import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Header from './components/Header';
import LoginPage from './components/LoginPage';
import ExpenseDashboardPage from './components/ExpenseDashboardPage';
import AddExpensePage from './components/AddExpensePage';
import EditExpensePage from './components/EditExpensePage';
import NotFoundPage from './components/NotFoundPage';

const PrivateRoute = ({ children }) => {
    const token = useSelector((state) => state.auth.token);
    return token ? children : <Navigate to="/" replace />;
};

const PublicRoute = ({ children }) => {
    const token = useSelector((state) => state.auth.token);
    return token ? <Navigate to="/dashboard" replace /> : children;
};

const App = () => (
    <BrowserRouter>
        <Header />
        <Routes>
            <Route path="/" element={<PublicRoute><LoginPage /></PublicRoute>} />
            <Route path="/dashboard" element={<PrivateRoute><ExpenseDashboardPage /></PrivateRoute>} />
            <Route path="/create" element={<PrivateRoute><AddExpensePage /></PrivateRoute>} />
            <Route path="/edit/:id" element={<PrivateRoute><EditExpensePage /></PrivateRoute>} />
            <Route path="*" element={<NotFoundPage />} />
        </Routes>
    </BrowserRouter>
);

export default App;
