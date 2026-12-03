import React from 'react';
import './css/Footer.css';

import {
    Link
  } from "react-router-dom";

const Footer = () => {
    return (
    
        <footer className="footer">
            
            <div className="footer-social">
                <p>Segueix-nos!</p>
                <ul className="footer-icons-list">
                    <li><i class="fab fa-twitter"></i></li>
                    <li><i class="fab fa-instagram"></i></li>
                    <li><i class="fab fa-facebook-f"></i></li>
                </ul>
            </div>
            
            <div className="info">
            <h4>SOS Racisme Catalunya</h4>
            <p>Rambla de Santa Mònica 10, 1r 08002 Barcelona <br></br>
                Tel: 93 301 05 97 – 93 412 60 12
                Fax: 93 268 16 37<br></br>
                sosracisme@sosracisme.org</p>
                <div className="footer-contact-btn">
                <Link to="/contacte">
                    <button className="footer-btn">Contacte</button>
                </Link>
                </div>
            
            </div>

            <div className="footer-line"></div>
            <div className="footer-menu">
                <ul>
                    <li>EL RACISME</li>
                    <li>CONTACTE</li>
                    <li>SAID</li>
                    <li>SUBSCRIU-TE</li>
                </ul>

                <ul>
                    <li>QUI SOM</li>
                    <li>Visió i objectius</li>
                    <li>Transparència</li>
                </ul>
                <ul>
                    <li>QUÈ FEM</li>
                    <li>Identificacions policials per perfil racial</li>
                    <li>odi racista</li>
                    <li>#AixòésRacisme</li>
                    <li>Formació</li>
                    <li>Agenda</li>
                </ul>
                <ul>
                    <li>INFORMA'T</li>
                    <li>Notícies</li>
                    <li>Posicionaments</li>
                    <li>Reflexions</li>
                    <li>Informes</li>
                    <li>Memòries</li>
                    <li>Relats Reals</li>
                    <li>MemòriesAltres publicacions</li>
                    <li>Multimedia</li>
                    <li>Butlletí</li>
                </ul>
                <ul>
                    <li>ACTUA</li>
                    <li>Participa</li>
                    <li>Associa't</li>
                    <li>col·labora</li>
                </ul>
                
            </div>
            <div className="footer-credits">
                <p>
                    Proposta conceptual de redisseny web per a SOS Racisme Catalunya, feta com a projecte final de bootcamp (2021).
                    No és la web oficial: visita <a href="https://www.sosracisme.org" target="_blank" rel="noreferrer">sosracisme.org</a>.
                </p>
                <p>
                    Equip:{' '}
                    <a href="https://github.com/JaiderMateo" target="_blank" rel="noreferrer">Jaider Mateo Soto</a> ·{' '}
                    <a href="https://github.com/Elir25" target="_blank" rel="noreferrer">Elir25</a> ·{' '}
                    <a href="https://github.com/adriansiv" target="_blank" rel="noreferrer">Adrián Sivira</a> ·{' '}
                    <a href="https://github.com/DARKATOV" target="_blank" rel="noreferrer">Antonio Pérez (DARKATOV)</a>.
                    Actualitzada el 2026 a React 19 + Vite.
                </p>
                <p>
                    Algunes fotografies són d'<a href="https://unsplash.com" target="_blank" rel="noreferrer">Unsplash</a>, amb llicència lliure (
                    <a href="https://github.com/DARKATOV/sos-racisme-redesign#photo-credits" target="_blank" rel="noreferrer">crèdits</a>).
                </p>
            </div>
        </footer>
        
    )
}

export default Footer;
