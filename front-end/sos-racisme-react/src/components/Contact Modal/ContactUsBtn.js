import React from "react";

const ContactUsBtn = ({open}) => { 
    console.log(open);
    return (
        <div className="contactUs">
            <button onClick={open}>Contact</button>
        </div>
    )
};

export default ContactUsBtn;

