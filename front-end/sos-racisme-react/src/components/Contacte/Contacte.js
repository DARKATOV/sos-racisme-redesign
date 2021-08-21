import React from 'react';
import './Contacte.css'

const Contacte = () => {
    return (
        <>
        <div className="contact-page">
        <div className="contact-first-part" >
        <h1>CONTACTE</h1>
        <p>SOS Racisme Catalunya té una oficina a Barcelona des d’on centralitza la 
        seva activitat a tota Catalunya. Estem a Rambla de Santa Mònica, 10, 1a 
        planta 08002 Barcelona</p>
        <iframe title="map" 
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11975.73043872462!2d2.166326948080451!3d41.375548843665406!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12a4a25705187f53%3A0xe04d8b7ee61463b5!2sRambla%20de%20Sta.%20M%C3%B3nica%2C%2010%2C%201%C2%AA%20planta%2C%2008002%20Barcelona!5e0!3m2!1sen!2ses!4v1629372141917!5m2!1sen!2ses"
        className="contacte-map"   allowFullScreen="" loading="lazy"></iframe>
        </div>
        <h2>Mitjans de comunicació:</h2>
        <p>
            <strong>Telèfons de contacte: </strong>
            93 301 05 97 – 93 412 60 12<br/>
            <strong> Correu electrònic per denúncies: </strong>
            sosracisme@sosracisme.org<br/>
            <strong> Correu electrònic per consultes : </strong>
            comunicacio@sosracisme.org<br/>
            <strong> WhatsApp: </strong>
            652 87 34 06
        </p>
        <h2>Horari d’atenció al públic:</h2>
        <p>
            <strong>amb cita prèvia</strong>
            Dilluns a divendres de 10h a 14h<br/>
            <strong>sense cita prèvia</strong>
            dimarts i dijous de 16h a 20h.

        </p>
        </div>
        </>
    )
}

export default Contacte;