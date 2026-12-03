import React from "react";

const MenuPopupBtn = ({open}) => { 
    return (
        <div className="menu-popup-btn">
            <button id="pop-up-responsive" onClick={open}>Menu</button>
        </div>
    )
};

export default MenuPopupBtn;