import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
// Self-hosted fonts (served from our own domain, no Google Fonts round trips).
import '@fontsource/inter/latin-300.css';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/inter/latin-700.css';
import '@fontsource/inter/latin-800.css';
import '@fontsource/dm-sans/latin-300.css';
import '@fontsource/dm-sans/latin-400.css';
import '@fontsource/dm-sans/latin-500.css';
import './index.css';

// Register FCM service worker early — required for push when app is closed
import { ensureMessagingServiceWorker } from './utils/registerPush';
if ('serviceWorker' in navigator) {
  ensureMessagingServiceWorker()
    .then((reg) => reg && console.log('[FCM SW] Ready:', reg.scope))
    .catch((err) => console.error('[FCM SW] Registration failed:', err));
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
