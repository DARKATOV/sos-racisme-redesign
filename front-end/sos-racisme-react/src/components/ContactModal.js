import React, {useState, useEffect} from "react";
import ReactDom from "react-dom";

const initialState = {
    name: "",
    email: "",
    message: ""
};

const ContactModal = ({open, children, onClose}) => {
    const [messageData, setMessageData] = useState(initialState);

    const handlerInput = (e) => {
        setMessageData({
            ...messageData,
            [e.target.name] : e.target.value
        });
    };
    const handlerSubmit = (e) => {
        e.preventDefault();
        setMessageData(initialState);
        console.log(`${messageData.name} ${messageData.email} ${messageData.message}`);
    }

    if (!open) {
        return null;
    };
    return ReactDom.createPortal(
        <div className="overlay-styles">
            <div className="contact-modal">
                <h1>Contacto</h1>
                <form 
                    onSubmit={handlerSubmit}
                    className="modal-form">
                    <label>
                        Nombre: <br/>
                        <input
                            type="text" 
                            name="name" 
                            placeholder="Ingrese su nombre"
                            onChange={handlerInput}
                            value={messageData.name}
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
                            value={messageData.email}
                            required/> <br/>
                    </label>
                    <label>
                        Mensaje: <br/>
                        <input
                            id="contact-form-menssage" 
                            className="input-mensaje"
                            type="text" 
                            name="message"
                            placeholder="Ingrese su mensaje"
                            onChange={handlerInput}
                            value={messageData.message}
                            required/> <br/>
                    </label>
                    <button
                        id="submit-btn"
                        type="submit" 
                        value="Submit">Enviar</button>
                </form>
            <button id="close-button" onClick={onClose}>X</button>
            {children}
            </div>
        </div> ,
        document.getElementById("portal")
    );
};

export default ContactModal;


