import React from 'react';
import './participa.css'
const Participa = () => {
    return (
        <div>
            <div className="participa-bg-container"></div>
            <div className="participa-content">
                <h1 className="participa-h1">Vols ser part de la lluita antiracista a SOS Racisme?</h1>
                <p className="paragraph">
                    <strong>Volem desarticular aquest sistema racista.</strong> Per aconseguir-ho, necessitem el suport
                    de persones compromeses amb els drets i la dignitat humana. Tu també
                    pots col·laborar en la lluita. No ho dubtis, el teu petit donatiu de temps
                    activista o diners solidaris revertirà de ple en la transformació social.
                </p>
                <div className="second-sec">
                    <div className="p-sec-activism">
                    <h2>Què pots fer?</h2>
                    <ul>
                        <li>Col·laborar econòmicament en la lluita contra el racisme a Catalunya.</li>
                        <li>Associar-te a l’entitat per contribuir en la seva independència.</li>
                        <li>Participar com activista en el grup d’acció antiracista.</li>
                        <li>Treballar en el disseny i realització de campanyes i accions de comunicació.</li>
                        <li>Donar assistència a persones que denuncien activament situacions de racisme.</li>
                        <li>Donar suport a les mobilitzacions i activitats de sensibilització.</li>
                    </ul>
                    </div>
                    <div className="p-sec-activism">
                    <h2>Fes-te activista!</h2>
                    <p className="paragraph">
                    Ser activista de SOS Racisme significa actuar en primera persona i en col·lectiu en la 
                    construcció d’un món sense racisme i amb igualtat de drets.
                    La il·lusió i la implicació de totes les persones activistes que col·laboren amb SOS Racisme són
                    el principal recurs de l’entitat. No importa l’edat que tinguis, els teus coneixements o la teva 
                    disponibilitat de temps: hi ha moltes activitats per fer i maneres diferents de participar.

                    Qui pot explicar millor què és ser activista de SOS Racisme i donar motius per ser-ho, que els i les activistes? 
                    Per això els hem preguntat directament, i aquest és el resultat. Vols veure’l?
                    </p>

                    </div>
                    
                </div>
            </div>
            <div className="form-section">
            <div className="form-participates">form</div>
            <div className="form-side-content">
                <h2>Si, vull ser activista!</h2>
                <p className="paragraph">
                 Gràcies pel teu interès! Un cop al mes fem reunions informatives
                 per conèixer millor qui som, què fem i com pots col·laborar. 
                 Deixa’ns les dades bàsiques i ens posarem en contacte amb tu per
                 participar en la pròxima sessió informativa:
                </p>
                <img className="participates-form-img" src="https://www.sosracisme.org/wp-content/uploads/2019/03/IMG_20190322_101647_743-1024x768.jpg" alt=""></img>
            </div>
            </div>

        </div>

    )
}

export default Participa;