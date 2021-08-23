import React, { useEffect, useState } from 'react';
import "./Aixoesracisme.css";
import dinamicRequest from "../request/dinamicRequest";

const Aixoesracisme = () => {
    const url = "/campaigns/this_is_racism_actions/4";
    const urlReflexions = "/campaigns/this_is_racism_reflexions/4"
    const urlMultimedia = "/campaigns/this_is_racism_videos/3";

    const [data, setData] = useState(null);
    const [dataReflexions, setDataReflexions] = useState(null);
    const [dataMultimedia, setDataMultimedia] = useState(null);

    useEffect(() => {
        dinamicRequest(url)
        .then(info => setData(info))
    }, []);
    useEffect(() => {
        dinamicRequest(urlReflexions)
        .then(info => setDataReflexions(info))
    }, []);
    useEffect(() => {
        dinamicRequest(urlMultimedia)
        .then(info => setDataMultimedia(info))
    }, []);
    
    return (
        <div>
            <div className="tittle-aixoesracisme-container">
                <h1>#AixòésRacisme</h1>
                <p>És una campanya per visibilitzar i denunciar les discriminacions racistes que trobem al nostre voltant. En un moment en què els conflictes fronterers estan a l’ordre del dia, no podem oblidar les discriminacions que també es produeixen portes endins, als carrers i institucions. Algunes vegades són situacions visibles per tothom. D’altres, ens passen desapercebudes. Ja sigui perquè no les veiem, perquè les persones afectades no les denuncien o perquè són situacions racistes que hem assumit i normalitzat. <br/> <br/>

                <strong>La invisibilització del racisme</strong> no ens permet avançar cap a una societat justa i igualitària. Revisar tant les estructures racistes a gran escala com els mecanismes opressors que s’activen a nivell individual quan s’ocupa una posició de privilegi és indispensable per començar a transformar alguna cosa. <strong>#AixòésRacisme</strong> pretén:</p>

                <ol>
                    <li><strong>VISIBILITZAR</strong> les discriminacions que ens passen més desapercebudes i les lluites de les persones que denuncien el racisme que pateixen.</li>
                    <li><strong>ARGUMENTAR I DEBATRE</strong> perquè considerem algunes situacions discriminatòries.</li>
                    <li><strong>DONAR EINES</strong> innovadores i creatives per lluitar contra les discriminacions racistes.</li>
                </ol>
            </div>
            <div className="aixoesracisme-actions-container">
                <h1>Accions</h1>
                {data == null ? <h1>Cargando...</h1> : <div className="aixoesracisme-actions-card">{data.map((item, index) => {
                    return (
                    <div key={index} className="aixoesracisme-actions-content">
                        <img src={item.image} alt="image" className="aixoesracisme-actions-img"></img>
                        <h5>{item.headline}</h5>
                        <p>{`${item.paragraph}`}</p>
                    </div>
                    )
                })}</div>}
            </div>
            <div className="divider-line"></div>
            <div className="aixoesracisme-actions-container">
                <h1>Reflexions i anàlisi</h1>
                {dataReflexions == null ? <h1>Cargando...</h1> : <div className="aixoesracisme-actions-card">{data.map((item, index) => {
                    return (
                    <div key={index} className="aixoesracisme-actions-content">
                        <img src={item.image} alt="image" className="aixoesracisme-actions-img"></img>
                        <h5>{item.headline}</h5>
                        <p>{`${item.paragraph.substring(0, 95)}...`}</p>
                    </div>
                    )
                })}</div>}
            </div>
            <div className="divider-line"></div>
            <div className="aixoesracisme-video-container">
                <h1>Videoteca</h1>
                {dataMultimedia == null ? <h1>Cargando...</h1> : <div className="aixoesracisme-video-card">{dataMultimedia.map((item, index) => {
                    return (
                    <div key={index} className="aixoesracisme-video-content">
                        <iframe src={item.video}></iframe>
                        <h5>{item.headline}</h5>
                        <p>{item.paragraph}</p>
                    </div>
                    )
                })}</div>}
            </div>
        </div>
    )
}

export default Aixoesracisme;