import React, { useEffect, useState } from 'react';
import './css/Demo.css';

// Se muestra cuando se envía cualquier formulario: en la demo no se manda nada a ningún servidor.
const DemoToast = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let timer;
    const show = () => {
      setVisible(true);
      clearTimeout(timer);
      timer = setTimeout(() => setVisible(false), 7000);
    };
    window.addEventListener('demo-form-submit', show);
    return () => {
      window.removeEventListener('demo-form-submit', show);
      clearTimeout(timer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="demo-toast" role="status" aria-live="polite">
      <p>
        <strong>Mode demostració:</strong> aquest formulari no ha enviat cap dada.
        Per contactar amb SOS Racisme, fes-ho des de{' '}
        <a href="https://www.sosracisme.org" target="_blank" rel="noreferrer">sosracisme.org</a>.
      </p>
      <button type="button" onClick={() => setVisible(false)} aria-label="Tancar">×</button>
    </div>
  );
};

export default DemoToast;
