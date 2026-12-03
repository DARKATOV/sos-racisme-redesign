import React from 'react';
import './css/Demo.css';

// Aviso fijo dentro de la cabecera: propuesta conceptual de bootcamp, no la web oficial de SOS Racisme.
const DemoBanner = () => (
  <div className="demo-banner" role="note">
    <strong>Proposta conceptual · No és la web oficial de SOS Racisme</strong>
    <span className="demo-banner-long"> · Projecte de bootcamp (2021) · Els formularis no envien dades</span>
    {' · '}
    <a href="https://www.sosracisme.org" target="_blank" rel="noreferrer">sosracisme.org</a>
  </div>
);

export default DemoBanner;
