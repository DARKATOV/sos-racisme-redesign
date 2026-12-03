import React from 'react';
import './Racisme.css';
import ReactPlayer from 'react-player';

const Racisme = () => {
    return (<>
        <h1>RACISME</h1>
        <div className="racisme-container">
            <div className="background-container-racisme">
            <h2 className="main-text">
            L'odi a les races no forma part de la naturalesa humana; més aviat és l'abandonament de la naturalesa humana
            <br></br><br></br> <h1>Orson Welles</h1>
            </h2>
            </div>
            <div className="first-p-container">
            <p className="h2">
            El racisme és una estructura de poder que produeix dominació i desigualtat, des d’una posició que es construeix com a blanca i superior. El racisme és estructural, institucional, i per tant, també quotidià.
            </p>
                <img src="https://elracisme.sosracisme.org/media/filer_public/88/b8/88b883b8-6741-4dd6-953e-4426c4ff96b9/thumbnail_motion.png" alt="slider" className="slider-quisom"></img>
            </div>
            <div className="contenedorVideo">
                <ReactPlayer
                    url='https://www.youtube.com/watch?v=JH6QY06TEKA'
                    width="100%"
                    height="500px"
                    controls
                    playing
                    volumen="0.5"
                    classname="react-player"
                />
            </div>
            <div className="divider-line"></div>
            <h2 className="qui-som-h2">Com ens organitzem</h2>
            <div className="paragraph-container">
            <p className="paragraph-2">
            El màxim òrgan de decisió és l’Assemblea de SOS Racisme, formada per tots els socis i sòcies. 
            Es reuneix al menys una vegada a l’any.El màxim òrgan de govern és el Consell de SOS Racisme que 
            vetlla pel seguiment de les línies estratègiques i discurs aprovat així com per la seva actualització.
             Les persones membre són escollides per l’Assemblea i es reuneixen cada setmana.
              A l’Assemblea General Ordinària (AGO) celebrada el 2020 es va aprovar el Consell format per:
            </p>
            </div>

            <p className="paragraph-2">
            L’entitat compta amb un Consell Assessor, òrgan de caràcter consultiu, format per professionals rellevants de diferents àmbits: periodístic, jurídic, social, universitari, etc.
            L’equip tècnic desenvolupa i executa les activitats i campanyes determinades al Consell, amb un model més horitzontal de coordinació de quatre persones, responsables de les diferents àrees de l’entitat.
            La base social està formada per activistes que col·laboren o impulsen projectes diferents. Un cop al mes es celebra un reunió entre activistes, Consell i Direcció per fer seguiment i determinar les línies polítiques de l’entitat.
            </p>
        </div>
        </>
    )
}

export default Racisme