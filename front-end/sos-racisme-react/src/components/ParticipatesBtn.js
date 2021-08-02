import React from "react";

const ParticipatesBtn = ({open}) => { 
    return (
        <div className="participates">
            <button onClick={open}>Participa</button>
        </div>
    )
};

export default ParticipatesBtn;