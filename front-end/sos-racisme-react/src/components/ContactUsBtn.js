import React from "react";

const ContactUsBtn = ({open}) => { 
    return (
        <div className="contactUs">
            <button onClick={open}>Contact</button>
        </div>
    )
};

export default ContactUsBtn;

