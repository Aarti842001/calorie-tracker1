/**
 * main.jsx — React Application Entry Point
 * Mounts the root <App /> component into the HTML #root div.
 */

import React    from 'react';
import ReactDOM from 'react-dom/client';
import App      from './App.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
