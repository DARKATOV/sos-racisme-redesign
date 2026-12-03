import React, { useState } from 'react';
import './accordion.css';



const Accordion = () => {
    const [isActive, setIsActive] = useState(false);


    return (
        <div className="accordion-container">
            <div className="accordion">
                <div className="accordion-item">
                    <div
                        className="accordion-title"
                        onClick={() => setIsActive(!isActive)}
                    >
                        <div><h2>Com treballem?</h2></div>
                        <div>{isActive ? <i className="fas fa-minus-square"></i> : <i className="fas fa-plus-square"></i>}</div>
                    </div>
                    {isActive && <div className="accordion-content">
                        <ul>
                            <li>
                        Denunciem el racisme en totes les seves manifestacions i espais, amb l’objectiu d’eradicar-lo i fer-lo visible.
                            </li>
                            <li>
                        Atenem a les persones que han patit racisme i els donem suport social i legal per restituir els seus drets.
                            </li>
                            <li>
                        Sensibilitzem la ciutadania i donem eines per lluitar contra el racisme a partir de campanyes, mobilitzacions, espais de debat i de formació.
                            </li>
                            <li>
                                
                        Generem incidència política, per corregir situacions discriminatòries des de les administracions i òrgans de govern a tots els nivells.
                            </li>
                            <li>
                        Promovem mobilitzacions i accions de denúncia pública ciutadana.
                            </li>
                            <li>
                        Estudiem i analitzem la realitat del racisme a la nostra societat, elaborant informes i dotant d’eines a la ciutadania i les administracions.  
                            </li>
                            <li>
                        Impulsem xarxes de col·laboració entre la societat organitzada, per assolir objectius comuns.
                            </li>
                        </ul>
                        Per veure les nostres activitats en detall, consulteu les memòries anuals.<br></br>
                        Tenim la nostra seu a Barcelona però actuem a tota Catalunya.
                        </div>}
                </div>
            </div>

        </div>
    )
}

export default Accordion;