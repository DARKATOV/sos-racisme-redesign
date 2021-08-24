import React from "react";
import ReactDom from "react-dom";
import "./MenuPopup.css"

import {
    // BrowserRouter as Router,
    // Switch,
    // Route,
    Link
  } from "react-router-dom";

const MenuPopup = ({open, children, onClose}) => {

    if (!open) {
        return null;
    };
    return ReactDom.createPortal(
        <div className="overlay-styles">
            <div className="menu-modal-container">
                <div className="menu-buttons">
                    <p>Vols contactar amb nosaltres o ajudar-nos a lluitar contra el racisme?</p>
                    <Link to ="/forms/contacte">
                    <button>Contacte</button>
                    </Link>
                    <Link to ="/participa">
                    <button>Participa</button>
                    </Link>
                    <Link to ="/fes-un-donatiu">
                    <button>Col•labora</button>
                    </Link>
                    <Link to="/butlleti-electronic">
                    <button>Butlletí</button>
                    </Link>
                </div>
            <button id="close-button-menu" onClick={onClose}>X</button>
            {children}
            </div>
        </div> ,
        document.getElementById("portal")

    );
};

export default MenuPopup;