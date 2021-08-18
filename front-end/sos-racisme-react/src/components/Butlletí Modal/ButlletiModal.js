import React, {useState, useEffect} from "react";
import ReactDom from "react-dom";
import {useTransition, animated} from 'react-spring';


const initialState = {
    name: "",
    email: "",
    confirmation: ""
};

const ButlletiModal = ({open, children, onClose, onSubmit, }) => {
    const [butlletiData, setButlletiData] = useState(initialState);
    const transition = useTransition(open,{
        from:{x:-1000, y:1000, opacity:5, transition:20},
        enter:{x:0, y:0, opacity:1},
        leave:{x:0, y:0, opacity:0 },
    });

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
        onSubmit(butlletiData);
        alert("mensage enviado :d");
    }

    if (!open) {
        return null;
    };
    return ReactDom.createPortal(<>
        {transition((style, item)=>
            item?<animated.div style={style} className="overlay-styles">
            <div className="butlleti-modal">
                <h4>Subscriu-te al butlletí <br/> SOS Activa’t</h4>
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
                    <p> Autoritzo l'enviament dels butlletins <br/> digitals SOS Activa't i SOS Exprés*</p>
                    <input 
                            type="radio" 
                            id="confirmation" 
                            name="confirmation" 
                            value={true}
                            onChange={handlerInput}/>
                        <button
                        id="submit-btn"
                        type="submit" 
                        value="Submit">Subscriure'm al butlletí</button>
                </form>
            <button id="close-button" onClick={onClose}>X</button>
            {children}
            </div>
        </animated.div>:'')}
         </>,
        document.getElementById("portal")

    );
};

export default ButlletiModal;


