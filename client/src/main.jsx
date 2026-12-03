import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

// Muchas imágenes enlazadas desde sosracisme.org (2016-2021) ya no existen.
// Si una imagen falla, se sustituye por un marcador local en lugar de mostrarse rota.
const PLACEHOLDER = `${import.meta.env.BASE_URL}placeholder.svg`;
document.addEventListener(
  'error',
  (event) => {
    const img = event.target;
    if (img instanceof HTMLImageElement && !img.dataset.fallback) {
      img.dataset.fallback = 'true';
      img.src = PLACEHOLDER;
    }
  },
  true
);

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
