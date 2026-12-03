import React from "react";

const CollaborateBtn = ({open}) => { 
    return (
        <div className="collaborate">
            <button onClick={open}>Col·labora</button>
        </div>
    )
};

export default CollaborateBtn;