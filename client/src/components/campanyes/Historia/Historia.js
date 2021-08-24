import React from 'react';
import './historia.css'
import HistoriaIframe from './HistoriaIframe';

const Historia = () => {
    return (
        <div>
            <div className="bg-cont-historia">
            <h2 className="main-text-historia">
            Una mica d’història<br></br>
            El 1989 va néixer SOS Racisme Catalunya per incidir en la construcció d’un model de societat just, 
            sense discriminacions racistes. El context polític i social ha canviat molt durant aquests anys,
             però l’objectiu inicial continua vigent i l’organització es manté fidel als seus principis.
            </h2>
            </div>
            <div className="history-second-sec">
            <iframe title="vimeo-player" 
            src="https://player.vimeo.com/video/90210064?h=3d9c3778c5" 
            width="640" height="360" frameborder="0" allowfullscreen>
            </iframe>
                <p className="history-text">
                Des de finals dels anys 90, SOS Racisme ha caminat amb pas ferm cap a la construcció
                 d’una societat justa on les discriminacions racistes no tinguin cabuda. 
                 Moltes persones i molts projectes han format part d’aquest camí. Però els fets i la
                 manera d’actuar s’ha mantingut al llarg del temps: independència, denúncia, incidència
                i sensibilització, han estat (i són) els trets que defineixen l’entitat.
                Especialment els últims anys, amb a incorporació de persones racialitzades hem
                 fet un esforç a revisar críticament el discurs antiracista i les línies de treball 
                 que hem dut a terme tots aquests anys. Aquesta tasca no és fàcil, però l’esforç reflecteix 
                 l’objectiu de poder ser una eina útil per a l’antiracisme.
                En aquesta pàgina trobareu bocins d’aquesta història que estem construïnt des del 1989.
                </p>
            </div>
        <HistoriaIframe />
            
        </div>
        
    )
}

export default Historia;