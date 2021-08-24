import React, { useState } from "react";
import "./Collabora.css";
import colaboraRequest from "../request/colaboraRequest";

const initialState = {
  radioInput: "",
  nameAndSurname: "",
  DNIorNIE: "",
  city: "",
  email: "",
  phoneNumber: "",
};

const Collabora = () => {
  const [collaborateData, setCollaborateData] = useState(initialState);
  const handlerInput = (e) => {
    setCollaborateData({
      ...collaborateData,
      [e.target.name]: e.target.value,
    });
  };

  const handlerSubmit = (e) => {
    e.preventDefault();
    setCollaborateData(initialState);
    colaboraRequest(collaborateData);
    alert("gracias por colaborar :d");
  };

  return (
    <>
      <div className="collabora-bg-container"></div>
      <div className="collabora-whole-page">
        <div className="collabora-first-block">
          <h1>
            Per què cal col·laborar econòmicament en la lluita contra el racisme
            a Catalunya?
          </h1>
          <p>
            El racisme està a l’ADN del sistema. Vivim dins d’un conglomerat
            d’estats colonials que fins a la data exploten matèries primeres del
            Sud global i persones sota una jerarquització racial. Es tracta,
            doncs, d’una lluita ingent, on l’enemic és enorme i combatre’l no és
            tasca fàcil. Necessitem sumar tots els esforços a l’abast per poder
            fer front al racisme institucional amb la major independència i
            fortalesa possibles. Es tracta d’una lluita imprescindible. No
            lliurar-la ens porta a un escenari d’autoritarisme i repressió, amb
            diferents categories de persones i negació de drets bàsics. Estar
            alerta i donar resposta a tota agressió racista hauria de ser una
            obligació conjunta. Perquè només una societat sense racisme pot ser
            justa i democràtica. Els abusos policials, la impunitat del racisme
            als jutjats, l’explotació laboral, la discriminació en l’accés a
            l’habitatge, a la sanitat o a les discoteques, el racisme entre
            particulars, el racisme mediàtic i el discurs d’odi són només
            algunes de les formes que pren el racisme a casa nostra. Actuem
            transversalment per eradicar-lo!
          </p>
        </div>

        <iframe
          className="collabora-block"
          title="the video didn't come :c"
          width="560"
          height="315"
          src="https://www.youtube.com/embed/ZEBI4XfN9Ds"
        ></iframe>
        <p className="collabora-block">
          SOS Racisme som una associació que porta més de 30 anys activa. Estem
          per la igualtat efectiva i real de drets, per una societat i unes
          institucions lliures de racisme, per la dignitat humana, per la
          justícia global, per un antiracisme tranformador, per posar la vida
          dels marges al centre. Oferim un servei especialitzat i gratuït de
          denúncia de tot tipus de racisme únic a Catalunya que, al llarg de la
          seva història, ha donat suport a més de 10.500 persones. Formem en
          drets humans al voltant de 3.000 persones l’any, pressionem
          l’administració perquè promogui polítiques públiques per la
          no-discriminació i derogui lleis injustes com la Llei d’Estrangeria.
          Visibilitzem constantment als mitjans i a les xarxes socials realitats
          polítiques, econòmiques, socials i culturals racistes i incidim davant
          del discurs d’odi per generar narratives transformadores.
        </p>

        <div className="collaborate-modal1">
          <h1>Fes el teu donatiu fàcilment per internet</h1>
          <p>
            Emplena el formulari a continuació i segueix les instruccions. Pots
            fer el pagament amb qualsevol targeta de dèbit o crèdit.
          </p>

          <form onSubmit={handlerSubmit} className="collaborate-form">
            <div className="radio-input">
              <input
                type="radio"
                id="20"
                name="radioInput"
                value="20"
                onChange={handlerInput}
              />
              <label htmlFor="20">20€</label>
              <input
                type="radio"
                id="60"
                name="radioInput"
                value="60"
                onChange={handlerInput}
              />
              <label htmlFor="60">60€</label>
              <input
                type="radio"
                id="150"
                name="radioInput"
                value="150"
                onChange={handlerInput}
              />
              <label htmlFor="150">150€</label>
              <input type="radio" id="other" name="radioInput" />
              <label htmlFor="other">
                Altre import:
                <input
                  id="input-place"
                  type="number"
                  name="radioInput"
                  placeholder="1"
                  onChange={handlerInput}
                  value={collaborateData.radioInput}
                />
              </label>
            </div>
            <label>
              Nom i cognoms: <br />
              <input
                type="text"
                name="nameAndSurname"
                placeholder="Ingrese su nombre"
                onChange={handlerInput}
                value={collaborateData.nameAndSurname}
                required
              />{" "}
              <br />
            </label>
            <label>
              DNI/NIE: <br />
              <input
                type="text"
                name="DNIorNIE"
                placeholder="Ingrese su identificación"
                onChange={handlerInput}
                value={collaborateData.DNIorNIE}
                required
              />{" "}
              <br />
            </label>
            <label>
              Població: <br />
              <input
                type="text"
                name="city"
                placeholder="Ingrese una ciudad"
                onChange={handlerInput}
                value={collaborateData.city}
                required
              />{" "}
              <br />
            </label>
            <label>
              Correu electrònic: <br />
              <input
                type="email"
                name="email"
                placeholder="Ingrese su email"
                onChange={handlerInput}
                value={collaborateData.email}
                required
              />{" "}
              <br />
            </label>
            <label>
              Telèfon: <br />
              <input
                type="number"
                name="phoneNumber"
                placeholder="Ingrese su número de Teléfono"
                onChange={handlerInput}
                value={collaborateData.phoneNumber}
                required
                minLength="9"
                maxLength="9"
              />{" "}
              <br />
            </label>
            <p>
              A l'enviar aquest formulari, acceptes la{" "}
              <a
                href="http://www.sosracisme.org/politica-de-privacitat-i-tractament-de-dades"
                rel="noreferrer"
                target="_blank"
              >
                Política de Privacitat{" "}
              </a>
              per a enviar-te el nostre butlletí (de la qual cosa pots donar-te
              de baixa específicament si ho desitges)
            </p>
            <button id="submit-btn-participate" type="submit" value="Submit">
              Enviar
            </button>
          </form>
        </div>

        <div className="collabora-block">
          <h1>Recupera fins a un 80% de la teva aportació!</h1>
          <p>
            Arran de la Covid-19, el nou percentatge de deducció fiscal és del
            80% per donacions de fins a 150 €. Si se sobrepassa aquesta
            quantitat, el donant es dedueix el 35% de la quantitat excedent. Per
            exemple: Si dones 100€, recuperes 80€ a la declaració de la renda de
            2020. L’entitat rep 100, tú n’aportes 20. Recorda que a través
            d’aquest mecanisme de deducció fiscal, estàs obligant a l’estat
            espanyol a finançar la lluita contra el racisme!
          </p>
          <img
          className="collabora-first-block"
          alt="la imagen no cargó ;("
          src="http://www.sosracisme.org/wp-content/uploads/2020/06/Instagram-Post-deducci%C3%B3-fiscal.png"
        ></img>
        </div>

        
        <div className="collabora-first-block">
          <h1>Fes el teu donatiu a través d’una transferència bancària</h1>
          <p>
            Pots col·laborar fent una donació directa mitjançant transferència
            al següent número de compte de la Caixa d’Enginyers: IBAN: ES91 3025
            0001 1114 3328 2840<br/>
            * Assegura’t de posar la referència “donació”, el teu nom i DNI en
            el concepte de la transferència a fi de donar compliment a la Llei
            de Prevenció de Blanqueig de Capitals. Gràcies!
          </p>
        </div>
      </div>
    </>
  );
};

export default Collabora;
