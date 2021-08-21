import React, { useEffect, useState } from 'react';
import './transparencia.css';
import dinamicRequest from '../request/dinamicRequest';

const Transparencia = () => {
    const url = "/información/info_memories/6"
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
            <h1>Memòries</h1>
            { data == null ? <p>waiting...</p> : <div className="memorias-section">{data.map((item, index) => {
                return (
                    <div key={index} className="memory-comp">
                        <div className="img-container">
                            <img src="" alt="m-img"></img>
                        </div>
                        <h4 className="m-card-tittle">{item.headline}</h4>
                        <p className="m-text">{item.paragraph}</p>
                    </div>
                )
            })}</div>}

            </div>
        </>
        
    )
}

export default Transparencia;