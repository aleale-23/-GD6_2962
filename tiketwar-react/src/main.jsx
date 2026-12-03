import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router'; // BARU
import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      {/* BARU: App dibungkus BrowserRouter */}
      <App />
    </BrowserRouter>
  </StrictMode>,
);