import { useState } from "react";
import "./Contacte.css";
import colaboraRequest from "../request/colaboraRequest";

const initialState = {
  name: "",
  email: "",
  message: "",
};
const Contacte = () => {
  const [messageData, setMessageData] = useState(initialState);
  const handlerInput = (e) => {
    setMessageData({
      ...messageData,
      [e.target.name]: e.target.value,
    });
  };
  const handlerSubmit = (e) => {
    e.preventDefault();
    setMessageData(initialState);
    colaboraRequest(messageData);
    alert("mensage enviado :d");
  };

  return (
    <>
      <div className="contact-page">
        <div className="contact-first-part">
          <h1>CONTACTE</h1>
          <p>
            SOS Racisme Catalunya té una oficina a Barcelona des d’on
            centralitza la seva activitat a tota Catalunya. Estem a Rambla de
            Santa Mònica, 10, 1a planta 08002 Barcelona
          </p>
          <iframe
            title="map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11975.73043872462!2d2.166326948080451!3d41.375548843665406!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12a4a25705187f53%3A0xe04d8b7ee61463b5!2sRambla%20de%20Sta.%20M%C3%B3nica%2C%2010%2C%201%C2%AA%20planta%2C%2008002%20Barcelona!5e0!3m2!1sen!2ses!4v1629372141917!5m2!1sen!2ses"
            className="contacte-map"
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
        <div className="contacte-info">
          <div className="contacte-contact-page">
            <h1>Contacto</h1>
            <form onSubmit={handlerSubmit} className="modal-form">
              <label>
                Nombre: <br />
                <input
                  type="text"
                  name="name"
                  placeholder="Ingrese su nombre"
                  onChange={handlerInput}
                  value={messageData.name}
                  required
                />{" "}
                <br />
              </label>
              <label>
                Email: <br />
                <input
                  id="contact-form-email"
                  type="email"
                  name="email"
                  placeholder="Ingrese su email"
                  onChange={handlerInput}
                  value={messageData.email}
                  required
                />{" "}
                <br />
              </label>
              <label>
                Mensaje: <br />
                <input
                  id="contact-form-menssage"
                  className="input-mensaje"
                  type="text"
                  name="message"
                  placeholder="Ingrese su mensaje"
                  onChange={handlerInput}
                  value={messageData.message}
                  required
                />{" "}
                <br />
              </label>
              <p>
                A l'enviar aquest formulari, <br /> acceptes la{" "}
                <a
                  href="http://www.sosracisme.org/politica-de-privacitat-i-tractament-de-dades"
                  rel="noreferrer"
                  target="_blank"
                >
                  Política de Privacitat.
                </a>
              </p>
              <button id="submit-btn" type="submit" value="Submit">
                Enviar
              </button>
            </form>
          </div>

          <div className="conctacte-comunication">
            <section>
              <h2>Horari d’atenció al públic</h2>
              <p>
                <strong>amb cita prèvia:</strong>
                <br />
                Dilluns a divendres de 10h a 14h
                <br />
                <strong>sense cita prèvia</strong>
                <br />
                dimarts i dijous de 16h a 20h.
              </p>
            </section>

            <h2>Mitjans de comunicació</h2>

            <section className="contacte-info-comunication">
              <h3>per denúncies</h3>
              <p>
                <strong>Correu electrònic:</strong>
                <br />
                comunicacio@sosracisme.org
                <br />
                <strong>Telèfon:</strong>
                <br /> 93 301 05 97
                <br />
                <strong>WhatsApp:</strong>
                <br /> +34 636 248 621
              </p>
              <h3>per consultes</h3>
              <p>
                <strong> Correu electrònic:</strong>
                <br />
                sosracisme@sosracisme.org
                <br />
                <strong>Telèfon:</strong>
                <br />
                93 412 60 12
                <br />
                <strong>WhatsApp:</strong>
                <br />
                +34 652 87 34 06
                <br />
              </p>
            </section>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contacte;
