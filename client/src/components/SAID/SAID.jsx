import React, {useState} from 'react';
import "../css/SAID.css";
import "../css/Demo.css";
import SAIDRequest from "../request/SAIDRequest" 

const initialState = {
    name: "",
    email: "",
    subject: "",
    message: ""
};

const SAID = () => {
    const [SAIDdata, setSAIDdata] = useState(initialState);

    const handlerInput = (e) => {
        setSAIDdata({
            ...SAIDdata,
            [e.target.name] : e.target.value
        });
    };
    const handlerSubmit = (e) => {
        e.preventDefault();
        setSAIDdata(initialState);
        SAIDRequest(SAIDdata);
    }
    return (
        <div>
            <div id="SAID-title">
                <h1>Vols denunciar una agressió o discriminació racista?<br/>
                Contacta amb el SAiD!</h1>

                <h3>El Servei d’Atenció i Denúncia (SAiD) ofereix atenció gratuïta i especialitzada a persones que han patit una agressió, discriminació o violència racista de qualsevol tipus.<br/><br/>

                Actua contra el racisme! La denúncia és la millor eina per visibilitzar-lo.</h3>
            </div>
            <div className="SAID-container">
                <div>
                    <p>Des del 1992, el Servei d’Atenció i Denúncia de SOS Racisme (SAiD) ofereix un servei gratuït per a aquelles persones o col·lectius que han patit discriminació racista de qualsevol tipus.<br/><br/>

                    Un grup de professionals experts estudia cada cas de manera personalitzada i decideix amb la persona o persones afectades la millor via per solucionar-ho.<br/><br/>

                    L’objectiu final del SAiD és restituir els drets de la persona, però de vegades un cas individual pot esdevenir un procés de canvi social.</p>
                </div>
                <div>
                    <h3>A qui ens adrecem?</h3>
                    <ul>
                        <li>A persones o col·lectius que han estat víctimes de delictes d’odi i discriminacions racistes pel seu color de pell, el seu origen, la seva nacionalitat, cultura o religió.</li>
                        <li>A persones que han estat testimonis d’agressions o actituds racistes o xenòfobes.</li>
                        <li>A persones o col·lectius que pertanyen a una minoria ètnica o són d’origen immigrat que desitgin informar-se sobre quins són els seus drets com a ciutadans.</li>
                    </ul>
                </div>
                <div>
                    <h1>Contacta</h1>
                    <h2>Vols denunciar una discriminació o agressió racista?<br/><br/>
                        Contacta amb el SAiD.</h2>
                        <p>per <strong>telèfon</strong></p>
                        <h3>93 412 60 12</h3>
                        <p>enviant un missatge de <strong>WhatsApp</strong></p>
                        <h3>652 87 34 06</h3>
                        <p className="said-demo-notice">
                            <strong>Telèfons de 2021:</strong> comprova les dades de contacte vigents a{' '}
                            <a href="https://www.sosracisme.org" target="_blank" rel="noreferrer">sosracisme.org</a>.
                        </p>
                        <div className="said-demo-notice" role="note">
                            <strong>Aquest formulari està desactivat.</strong> Aquesta web és una proposta conceptual
                            i no la gestiona SOS Racisme, així que no pot rebre denúncies. Si has patit o presenciat
                            una agressió o discriminació racista, contacta directament amb el SAiD des de{' '}
                            <a href="https://www.sosracisme.org" target="_blank" rel="noreferrer">sosracisme.org</a>.
                        </div>
                    <form 
                        onSubmit={handlerSubmit}
                        className="modal-form">
                        <fieldset disabled aria-disabled="true">
                        <label>
                                Nom: <br/>
                            <input
                                type="text" 
                                name="name" 
                                placeholder="Ingrese su nombre"
                                onChange={handlerInput}
                                value={SAIDdata.name}
                                required/> <br/>
                        </label>
                        <label>
                            Email: <br/>
                            <input
                                id="contact-form-email" 
                                type="text" 
                                name="email"
                                placeholder="Ingrese su email"
                                onChange={handlerInput}
                                value={SAIDdata.email}
                                required/> <br/>
                        </label>
                        <label>
                            Assumpte: <br/>
                            <input
                                type="text" 
                                name="subject" 
                                placeholder="Ingrese asunto"
                                onChange={handlerInput}
                                value={SAIDdata.subject}
                                required/> <br/>
                        </label>
                        <label>
                            Missatge: <br/>
                            <input
                                type="text" 
                                name="message"
                                placeholder="Ingrese su mensaje"
                                onChange={handlerInput}
                                value={SAIDdata.message}
                                required/> <br/>
                        </label>
                        <button
                            id="submit-btn"
                            type="submit" 
                            value="Submit">Enviar</button>
                        </fieldset>
                    </form>
                </div>
            </div>  
        </div>
    )
}

export default SAID;