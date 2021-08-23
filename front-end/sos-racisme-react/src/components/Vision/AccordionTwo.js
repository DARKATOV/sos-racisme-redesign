import React, { useState } from 'react';
import './accordion.css';



const AccordionTwo = () => {
    const [isActive, setIsActive] = useState(false);


    return (
        <div>
            <div className="accordion">
                <div className="accordion-item">
                    <div
                        className="accordion-title"
                        onClick={() => setIsActive(!isActive)}
                    >
                        <div><h2>Amb qui treballem?</h2></div>
                        <div>{isActive ? <i className="fas fa-minus-square"></i> : <i className="fas fa-plus-square"></i>}</div>
                    </div>
                    {isActive && <div className="accordion-content">
                        
                    El treball en xarxa i la interlocució institucional són imprescindibles per avançar en la nostra tasca. Fomentem 
                    relacions entre entitats i moviments socials diversos, amb el denominador comú de voler combatre el racisme i 
                    defensar els drets humans.Formem part i col·laborem en els següents espais:Societat civil
                    <ul>
                            <li>
                            La Fede.Cat. Organitzacions per la Justicia Global
                            </li>
                            <li>
                            Plataforma Unitaria contra les violències de gènere                            
                            </li>
                            <li>
                            Consell d’Associacions de Barcelona (CAB)                            
                            </li>
                            <li>
                            Consell de Joventut de Barcelona (CJB)                            
                            </li>
                            <li>
                            Unitat Contra el Feixisme i el Racisme (UCFR)                           
                             </li>
                            <li>
                            Plataforma per una Sanitat Universal a Catalunya (PASUCAT)                            
                            </li>
                        </ul>
                        Xarxes estatals i internacionals
                        <ul>
                            <li>
                            Federacion de Asociaciones de SOS Racismo en el Estado español                            
                            </li>
                            <li>
                            Federacion Internacional de SOS Racisme                            
                            </li>
                            <li>
                            Red ENAR                            
                            </li>
                            <li>
                            Migreurop                            
                            </li>
                            <li>
                            United for Intercultural Action                             
                            </li>
                        </ul>
                        </div>}
                </div>
            </div>

        </div>
    )
}

export default AccordionTwo;