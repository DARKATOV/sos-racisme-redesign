import React from 'react';
import './css/Demo.css';

// Aviso fijo: esta web es una propuesta conceptual de bootcamp, no la web oficial de SOS Racisme.
const DemoBanner = () => (
  <div className="demo-banner" role="note">
    <strong>Proposta conceptual · No és la web oficial de SOS Racisme.</strong>{' '}
    Projecte final de bootcamp (2021). Els formularis no envien dades.{' '}
    Per a consultes o denúncies reals, visita{' '}
    <a href="https://www.sosracisme.org" target="_blank" rel="noreferrer">sosracisme.org</a>.
  </div>
);

export default DemoBanner;
