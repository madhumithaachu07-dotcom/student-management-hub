import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Silence benign Vite HMR and WebSocket errors/rejections common in sandboxed environments
window.addEventListener('unhandledrejection', (event) => {
  const msg = event.reason?.message || String(event.reason || '');
  if (
    msg.includes('WebSocket') ||
    msg.includes('websocket') ||
    msg.includes('Vite') ||
    msg.includes('vite') ||
    msg.includes('HMR')
  ) {
    event.preventDefault();
    console.warn('Silenced benign HMR unhandled rejection:', msg);
  }
});

window.addEventListener('error', (event) => {
  const msg = event.message || '';
  if (
    msg.includes('WebSocket') ||
    msg.includes('websocket') ||
    msg.includes('Vite') ||
    msg.includes('vite') ||
    msg.includes('HMR')
  ) {
    event.preventDefault();
    console.warn('Silenced benign HMR error:', msg);
  }
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
