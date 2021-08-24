import React, { useEffect, useState } from 'react';
import './transparencia.css';
import dinamicRequest from '../request/dinamicRequest';

const Transparencia = () => {
    const url = "/information/news/4"
    const [data, setData] = useState(null);

    useEffect(() => {
        dinamicRequest(url)
            .then(info => setData(info))
    }, []);
    console.log(data)
    return (
        <>
            <div className="transp-bg-container">
                <div className="transp-main-text">
                    <h1>Transparència</h1>
                    <h4>
                        A SOS Racisme Catalunya ens comprometem amb la transparència en la gestió
                        de l’entitat i dels nostres recursos. Per posar a la vostra disposició tota
                        la informació, publiquem la documentació referent a la gestió econòmica de
                        l’entitat, normatives que ens regulen i organització.
                        D’aquesta manera, volem donar compliment de la llei de transparència, accés
                        a la informació pública i bon govern, aprovada pel Parlament de Catalunya el
                        18 de desembre de 2014..
                    </h4>
                </div>
            </div>
            <div className="t-sec-2-container">
                <h1 className="h1-memories-sec">Memòries</h1>
                {data == null ? <p>waiting...</p> : <div className="memorias-section">{data.map((item, index) => {
                    return (
                        <div key={index} className="memory-comp">
                            <div className="img-container">
                                <img src={item.image} alt="m-img" className="m-image"></img>
                            </div>
                            <di className="m-text-cont-sec">
                                <h5 className="m-card-tittle">{item.headline}</h5>
                                <p className="m-text">{item.paragraph}</p>
                            </di>
                        </div>
                    )
                })}</div>}
                <div className="t-text-sect-1">
                
                    <div className="text-cont-card-1">
                    <h3 className="t-card-h3">Sòcies i activistes</h3>
                    <p>
                    Poden ser sòcies o voluntàries de SOS Racisme Catalunya qualsevol entitat
                     o persona interessada en lluitar de forma activa contra el racisme i la xenofòbia.
                    Podeu consultar al full de compromís entitat-persona voluntària els drets i deures 
                    de la persona voluntària i els drets i deures que té la nostra entitat cap a la persona
                     voluntària.
                    Respecte a l’assegurança per a les persones voluntàries podeu comprovar la pòlissa.
                    </p>
                    </div>
                    <div className="text-cont-card-1">
                    <h3 className="t-card-h3" >Estatuts</h3>
                    <p>
                    SOS Racisme es regeix segons els Estatuts aprovats en assemblea i registrats 
                    acord amb la llei 4/2008, reguladora del Codi Civil i la llei orgànica 1/2002,
                     reguladora del dret d’associació. Podeu consultar la darrera modificació, del 2008.
                     Estatuts de SOS Racisme (2008)
                        SOS Racisme està registrada al Registre d’Entitats de la Generalitat de 
                        Catalunya amb el número de registre 10.894.
                    </p>
                    </div>
                    <div className="text-cont-card-1">
                    <h3  className="t-card-h3">Condicions laborals</h3>
                    <p>
                    El conveni col·lectiu que regula les remuneracions i condicions de treball del
                     personal contractat a SOS Racisme és el Conveni col·lectiu de treball del sector
                      d’oficines i despatxos de Catalunya.

                    El conveni no s’aplica estrictament ja que el personal contractat de SOS Racisme 
                    Catalunya disposa d’una regulació laboral pròpia, explicada detalladament a la 
                    Carta de Drets Laborals.
                    </p>
                    </div>


                </div>
            </div>
        </>

    )
}

export default Transparencia;