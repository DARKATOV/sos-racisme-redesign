import React from 'react';
import './quisomPage.css';
import founders from './founders';
//hardcoded info for now

const Quisom = () => {
    return (
        <div className="quisom-page-container">
            <div className="background-container">
            <h2 className="main-text">
            Som una entitat formada per persones que defensem els Drets Humans des de l’acció antiracista. 
            Treballem per eradicar la discriminació racista en totes les seves manifestacions i tots els àmbits de la societat, 
            atenent a les persones, canviant consciències i incidint políticament.
            </h2>
        </div>
            <div className="first-p-container">
                <img src="http://localhost:3000/static/media/racisme-logo-EDIT.7102206d.png" alt="slider" className="slider-quisom"></img>
            <p className="paragraph-1">
                SOS Racisme Catalunya va néixer el 1989 de la implicació de la ciutadania 
                en la lluita per la igualtat de drets i oportunitats de totes les persones que
                formen la societat. I des d’aleshores considerem aquest un factor indispensable
                per universalitzar el concepte de ciutadania. <br></br>
                Som una entitat <strong>independent</strong> -no lligada a cap partit polític, 
                sindicat o administració-, democràtica -ens regim per les decisions 
                de l’assemblea de socis i sòcies i pels òrgans de direcció que aquesta
                escull- i de base -promovem l’acció i implicació dels i les activistes i sòcies-.
            </p>
            </div>

            <div className="divider-line"></div>
            <h1 className="qui-som-h2">Com ens organitzem</h1>
            
            <div className="paragraph-container">
            <p className="paragraph-2">
            El màxim òrgan de decisió és l’Assemblea de SOS Racisme, formada per tots els socis i sòcies. 
            Es reuneix al menys una vegada a l’any.El màxim òrgan de govern és el Consell de SOS Racisme que 
            vetlla pel seguiment de les línies estratègiques i discurs aprovat així com per la seva actualització.
             Les persones membre són escollides per l’Assemblea i es reuneixen cada setmana.
              A l’Assemblea General Ordinària (AGO) celebrada el 2020 es va aprovar el Consell format per:
            </p>
            </div>
            
            <div className="founders-container">
            {founders.map((founder) => {
                return (
                    <div>
                        <ul className="founders-list">
                            <li className="founder">
                            <h6 className="founder-name">{founder.name}</h6>
                            <p className="f-description">{founder.text}</p>
                            <p className="f-email"><strong>{founder.email}</strong></p>
                            </li>
                        </ul>
                    </div>
                )
            })}
            </div>
            <div className="last-section-q">
                <div className="last-sec-text">
            <p className="paragraph-2">
            L’entitat compta amb un <strong>Consell Assessor, òrgan de caràcter consultiu</strong>, format per professionals rellevants de diferents àmbits: periodístic, jurídic, social, universitari, etc.<br></br>
            <strong>L’equip tècnic</strong> desenvolupa i executa les activitats i campanyes determinades al Consell, amb un model més horitzontal de coordinació de quatre persones, responsables de les diferents àrees de l’entitat.<br></br>
            <strong>La base social</strong> està formada per activistes que col·laboren o impulsen projectes diferents. Un cop al mes es celebra un reunió entre activistes, Consell i Direcció per fer seguiment i determinar les línies polítiques de l’entitat.
            </p>
                </div>
                
            </div>
        </div>
    )
}

export default Quisom;