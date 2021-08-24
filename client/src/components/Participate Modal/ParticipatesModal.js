import React, {useState} from "react";
import ReactDom from "react-dom";
import {useTransition, animated} from 'react-spring';

const initialState = {
    nameAndSurname: "",
    DNIorNIE: "",
    email: "",
    phoneNumber: "",
    commentary: ""
};

const ParticipatesModal = ({open, children, onClose, onSubmit}) => {
    const [participatesData, setParticipatesData] = useState(initialState);
    const transition = useTransition(open,{
        from:{x:-1000, y:1000, opacity:5, transition:20},
        enter:{x:0, y:0, opacity:1},
        leave:{x:0, y:0, opacity:0 },
    });

    const handlerInput = (e) => {
        setParticipatesData({
            ...participatesData,
            [e.target.name] : e.target.value
        });
    };

    const handlerSubmit = (e) => {
        e.preventDefault();
        setParticipatesData(initialState);
        console.log(participatesData);
        onSubmit(participatesData);
        alert("gracias por su colaboración");
    }

    if (!open) {
        return null;
    };
    return ReactDom.createPortal(<>
    {transition((style, item)=>
        item?< animated.div style={style} className="overlay-styles">
            <div className="participates-modal">

                <h1>Si, vull ser activista!</h1>
                <p>Gràcies pel teu interès! Un cop al mes fem reunions informatives per conèixer millor qui som, què fem i com pots col·laborar. Deixa’ns les dades bàsiques i ens posarem en contacte amb tu per participar en la pròxima sessió informativa:</p>

                <form 
                    onSubmit={handlerSubmit}
                    className="participates-form">
                    <label>
                        Nom i cognoms: <br/>
                        <input
                            type="text" 
                            name="nameAndSurname"
                            value={participatesData.nameAndSurname} 
                            placeholder="Ingrese su nombre"
                            onChange={handlerInput}
                            required
                            /> <br/>
                    </label>
                    <label>
                        DNI/NIE: <br/>
                        <input
                            type="text" 
                            name="DNIorNIE"
                            value={participatesData.DNIorNIE} 
                            placeholder="Ingrese su identificación"
                            onChange={handlerInput}
                            required/> <br/>
                    </label>
                    <label>
                        Correu electrònic: <br/>
                        <input
                            type="email"
                            name="email"
                            value={participatesData.email}  
                            placeholder="Ingrese su email"
                            onChange={handlerInput}
                            required/> <br/>
                    </label>
                    <label>
                        Telèfon: <br/>
                        <input
                            type="number" 
                            name="phoneNumber"
                            value={participatesData.phoneNumber}
                            placeholder="Ingrese su número de Teléfono"
                            onChange={handlerInput}
                            required
                            minLength="9"
                            maxLength="9"/> <br/>
                    </label>
                    <label>
                        Comentari: <br/>
                        <input
                            className="participates-mensaje"
                            type="text" 
                            name="commentary"
                            value={participatesData.commentary}
                            placeholder="Ingrese su comentario"
                            onChange={handlerInput}
                            required/> <br/>
                    </label>
                    <p>A l'enviar aquest formulari, acceptes la <a href="http://www.sosracisme.org/politica-de-privacitat-i-tractament-de-dades" target="_blank">Política de Privacitat.</a></p>
                    <button
                        id="submit-btn-participate"
                        type="submit" 
                        value="Submit">Enviar</button>
                </form>
            <button id="close-button" onClick={onClose}>X</button>
            {children}
            </div>
        </animated.div>:'' )}
        </>,
        document.getElementById("portal")
    );
};

export default ParticipatesModal;

