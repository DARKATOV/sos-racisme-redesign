import React from "react";

const AssociatBtn = ({open}) => { 
    console.log(open);
    return (
        <div className="AssociatBtn">
            <button onClick={open}>Associa´t</button>
        </div>
    )
};

export default AssociatBtn;