import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage = () => (
    <div className="content-container">
        <p>Page not found. <Link to="/">Go home</Link></p>
    </div>
);

export default NotFoundPage;
