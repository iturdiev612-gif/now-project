import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';
import './forge.css';
import './studio.css';
import './theme.css';
import './emerald.css';
import './cosmos.css';

createRoot(document.getElementById('app')).render(<StrictMode><App /></StrictMode>);

