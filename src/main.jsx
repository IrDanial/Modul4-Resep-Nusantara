import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App'; // <-- Import komponen App
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App /> {/* <-- Gunakan komponen yang sudah di-import */}
  </StrictMode>
);