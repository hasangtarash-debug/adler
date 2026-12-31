import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import './config/i18n.config';
import './styles/globals.css';
import { AudioProvider } from './lib/audio';
import App from './App';

const rootEl = document.getElementById('root');
if (!rootEl) throw new Error('Root element #root not found');

createRoot(rootEl).render(
  <StrictMode>
    <HelmetProvider>
      <AudioProvider>
        <App />
      </AudioProvider>
    </HelmetProvider>
  </StrictMode>,
);
