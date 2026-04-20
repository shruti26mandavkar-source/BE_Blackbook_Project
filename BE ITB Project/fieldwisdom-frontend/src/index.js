import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.new.css';
import App from './App';
import './i18n/i18n.js'; // Added this to initialize the translation engine

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);