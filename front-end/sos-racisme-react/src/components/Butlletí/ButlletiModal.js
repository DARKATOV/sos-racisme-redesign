import React, {useState, useEffect} from "react";
import ReactDom from "react-dom";


const initialState = {
    name: "",
    email: ""
};

const ButlletiModal = ({open, children, onClose, onSubmit}) => {
    const [butlletiData, setButlletiData] = useState(initialState);

    const handlerInput = (e) => {
        setButlletiData({
            ...butlletiData,
            [e.target.name] : e.target.value
        });
    };
    const handlerSubmit = (e) => {
        e.preventDefault();
        setButlletiData(initialState);
        console.log(butlletiData);
        // onSubmit(messageData);
        alert("mensage enviado :d");
    }

    if (!open) {
        return null;
    };
    return ReactDom.createPortal(
        <div className="overlay-styles">
            <div className="butlleti-modal">
                <h1>Subscriu-te al butlletí SOS Activa’t</h1>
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
                            value={butlletiData.name}
                            required/> <br/>
                    </label>
                    <label>
                        Email: <br/>
                        <input
                            id="butlleti-form-email" 
                            type="email" 
                            name="email"
                            placeholder="Ingrese su email"
                            onChange={handlerInput}
                            value={butlletiData.email}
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

export default ButlletiModal;


