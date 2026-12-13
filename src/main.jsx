import React from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import Modal from 'react-modal';
import 'normalize.css';
import './styles/styles.scss';
import App from './App';
import store from './store';

Modal.setAppElement('#root');

createRoot(document.getElementById('root')).render(
    <Provider store={store}>
        <App />
    </Provider>
);
