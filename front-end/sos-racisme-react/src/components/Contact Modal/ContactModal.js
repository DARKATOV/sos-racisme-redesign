import React, {useState} from "react";
import ReactDom from "react-dom";
import {useTransition, animated} from 'react-spring';


const initialState = {
    name: "",
    email: "",
    message: ""
};

const ContactModal = ({open, children, onClose, onSubmit}) => {
    const [messageData, setMessageData] = useState(initialState);
    const transition = useTransition(open,{
        from:{x:-1000, y:1000, opacity:5, transition:20},
        enter:{x:0, y:0, opacity:1},
        leave:{x:0, y:0, opacity:0 },
    });

    const handlerInput = (e) => {
        setMessageData({
            ...messageData,
            [e.target.name] : e.target.value
        });
    };
    const handlerSubmit = (e) => {
        e.preventDefault();
        setMessageData(initialState);
        onSubmit(messageData);
        alert("mensage enviado :d");
    }

    if (!open) {
        return null;
    };
    
    return ReactDom.createPortal(<>
        {transition((style, item)=>
        item?<animated.div style={style} className="overlay-styles">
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
                        type="email" 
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
                <p>A l'enviar aquest formulari, <br/> acceptes la <a href="http://www.sosracisme.org/politica-de-privacitat-i-tractament-de-dades" rel="noreferrer" target="_blank">Política de Privacitat.</a></p>
                <button
                    id="submit-btn"
                    type="submit" 
                    value="Submit">Enviar</button>
            </form>
        <button id="close-button" onClick={onClose}>X</button>
        {children}
        </div>
    </ animated.div>:'' )}
    </>
         ,
        document.getElementById("portal")
    );
};

export default ContactModal;




// enter:item => async (next)=>{
//     await next({x:200, y:340, opacity: 1, delay:200});
//     await next({x:2000, y:340, opacity: 1});},