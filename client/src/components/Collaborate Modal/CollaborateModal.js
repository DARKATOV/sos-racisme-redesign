import React, {useState} from "react";
import ReactDom from "react-dom";
import {useTransition, animated} from 'react-spring';

const initialState = {
    radioInput: "",
    nameAndSurname: "",
    DNIorNIE: "",
    city: "",
    email: "",
    phoneNumber: ""
};

const CollaborateModal = ({open, children, onClose, onSubmit}) => {
    const [collaborateData, setCollaborateData] = useState(initialState);
    const transition = useTransition(open,{
        from:{x:-1000, y:1000, opacity:5, transition:20},
        enter:{x:0, y:0, opacity:1},
        leave:{x:0, y:0, opacity:0 },
    });

    const handlerInput = (e) => {
        setCollaborateData({
            ...collaborateData,
            [e.target.name] : e.target.value
        });
    };

    const handlerSubmit = (e) => {
        e.preventDefault();
        setCollaborateData(initialState);
        onSubmit(collaborateData);
        alert("gracias por colaborar :d");
    }

    if (!open) {
        return null;
    };
    return ReactDom.createPortal(<>
    {transition((style, item)=>
        item?<animated.div style={style} className="overlay-styles">
            <div className="collaborate-modal">

                <h1>Fes el teu donatiu fàcilment per internet</h1>
                <p>Emplena el formulari a continuació i segueix les instruccions. Pots fer el pagament amb qualsevol targeta de dèbit o crèdit.
                </p>

                <form 
                    onSubmit={handlerSubmit}
                    className="collaborate-form">
                    <div className="radio-input">
                        <input 
                            type="radio" 
                            id="20" 
                            name="radioInput" 
                            value="20"
                            onChange={handlerInput}/>
                        <label htmlFor="20">20€</label> 
                        <input 
                            type="radio" 
                            id="60" 
                            name="radioInput" 
                            value="60"
                            onChange={handlerInput}/>
                        <label htmlFor="60">60€</label> 
                        <input 
                            type="radio" 
                            id="150" 
                            name="radioInput" 
                            value="150"
                            onChange={handlerInput}/>
                        <label htmlFor="150">150€</label>
                        <input 
                            type="radio" 
                            id="other" 
                            name="radioInput"/>
                        <label htmlFor="other">
                            Altre import:
                            <input
                                id="input-place" 
                                type="number"
                                name="radioInput"
                                placeholder="1"
                                onChange={handlerInput}
                                value={collaborateData.radioInput}/>
                        </label>
                    </div>  
                    <label>
                        Nom i cognoms: <br/>
                        <input
                            type="text" 
                            name="nameAndSurname" 
                            placeholder="Ingrese su nombre"
                            onChange={handlerInput}
                            value={collaborateData.nameAndSurname}
                            required
                            /> <br/>
                    </label>
                    <label>
                        DNI/NIE: <br/>
                        <input
                            type="text" 
                            name="DNIorNIE" 
                            placeholder="Ingrese su identificación"
                            onChange={handlerInput}
                            value={collaborateData.DNIorNIE}
                            required/> <br/>
                    </label>
                    <label>
                        Població: <br/>
                        <input
                            type="text" 
                            name="city" 
                            placeholder="Ingrese una ciudad"
                            onChange={handlerInput}
                            value={collaborateData.city}
                            required/> <br/>
                    </label>
                    <label>
                        Correu electrònic: <br/>
                        <input
                            type="email" 
                            name="email"
                            placeholder="Ingrese su email"
                            onChange={handlerInput}
                            value={collaborateData.email}
                            required/> <br/>
                    </label>
                    <label>
                        Telèfon: <br/>
                        <input
                            type="number" 
                            name="phoneNumber"
                            placeholder="Ingrese su número de Teléfono"
                            onChange={handlerInput}
                            value={collaborateData.phoneNumber}
                            required
                            minLength="9"
                            maxLength="9"/> <br/>
                    </label>
                        <p>A l'enviar aquest formulari, acceptes la <a href="http://www.sosracisme.org/politica-de-privacitat-i-tractament-de-dades" rel="noreferrer" target="_blank">Política de Privacitat </a>
                         per a enviar-te el nostre butlletí (de la qual cosa pots donar-te de baixa específicament si ho desitges)</p>
                    <button
                        id="submit-btn-participate"
                        type="submit" 
                        value="Submit">Enviar</button>
                </form>
            <button id="close-button" onClick={onClose}>X</button>
            {children}
            </div>
        </animated.div>:'')}</> ,
        document.getElementById("portal")
    );
};

export default CollaborateModal;

