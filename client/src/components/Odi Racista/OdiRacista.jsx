import React, { useState, useEffect } from "react";
import './OdiRacista.css';
import dinamicRequest  from "../request/dinamicRequest";

const OdiRacista = () => {
    const urlMultimedia = "/campaigns/racial_hatred_stories/4";
    const url = `/campaigns/racial_hatred_news/12`;
    const [dataMultimedia, setDataMultimedia] = useState(null);
    const [data, setData] = useState(null);

    useEffect(() => {
        dinamicRequest(url)
        .then(info => setData(info))
    }, []);
    useEffect(() => {
        dinamicRequest(urlMultimedia)
        .then(info => setDataMultimedia(info))
    }, []);


    return (
        <div>
            <div className="odi-racista-tittle-container">
                <h1>Delictes i discurs d’odi racista</h1>
                <p><strong>El racisme segueix sent la primera causa de delictes d’odi</strong>, tant a Catalunya com a l’estat. Tot i que en els últims anys el nombre de delictes racistes denunciats s’ha incrementat,<strong> encara avui entre el 80% i el 90% romanen invisibles</strong>. Així mateix, en l’àmbit institucional (polític, policial, judicial, etc.) hi ha una manca de capacitat i voluntat per identificar les causes estructurals i les motivacions racistes que estan a la base de moltes d’aquestes pràctiques delictives. De la mateixa manera, <strong>les institucions segueixen sent responsables de l’incompliment dels drets de les «víctimes» de racisme</strong> –que sovint acaben revictimitzant– i de la <strong>manca de mecanismes eficaços de reparació del dany.</strong> <br/><br/>

                D’altra banda <strong>la propagació i «normalització» </strong>creixent del discurs racista –<strong>en la política, mitjans de comunicació, xarxes socials</strong>, etc.- és un indicador de com el racisme és un element clau de subordinació i discriminació, present a tots els àmbits de la societat. L’odi racista no és casual ni ocasional: és institucional, estructural i sistemàtic. I en aquest sentit,<strong> el discurs racista i les pràctiques i polítiques institucionals van de la mà, es retroalimenten, sent el primer al mateix temps causa i conseqüència de les segones.</strong><br/><br/>

                Davant d’aquesta realitat, els objectius de SOS Racisme són: <br/></p>

                <ol>
                    <li>Oferir <strong>acompanyament especialitzat</strong> a qui pateixi odi racista mitjançant el SAiD</li>
                    <li>Identificar noves accions per la <strong>reparació del dany</strong> de les víctimes de racisme, i incidir amb l’administració pel reconeixement efectiu dels seus drets.</li>
                    <li>Generar i difondre <strong>narratives transformadores i alternatives </strong>al discurs d’odi.</li>
                </ol>
            </div>
            <div className="odi-racista-noticies-materials-container">
                <div>
                <h1 className="tittle-odi-racista-noticies">Notícies</h1>
                    {data == null ? <h1>Cargando...</h1> :
                    <div className="images-odi-racista-noticies-container">
                        {data.map((item, index) => {
                            return (
                                <div key={index} className="images-odi-racista-noticies">
                                    <h5>{item.headline}</h5>
                                    <img src={item.image} alt="imag" className="odi-racista-noticies-pic" ></img>
                                    <p className="text-odi-racista-noticies">{`${item.paragraph.substring(0, 95)}...`}</p>
                                </div>
                            )
                        })}
                    </div>}
                </div>
                <div className="materials-container">
                    <div className="divider-line"></div>
                        <h2>Materials</h2>
                        <ul>
                            <li>Guia per a la incorporació dels enfocaments psicosocial i restauratiu en els serveis d’acompanyament P. Rossi, E. Bazzaco.</li>
                            <li>El discurs polític racista a l’Estat espanyol (anglès)</li>
                            <li>Discurs d’incitació a l’odi: Anàlisi des dels drets humans i pautes interpretatives  L. Serra</li>
                            <li>¿ES ODIO? Manual práctico para reconocer y actuar frente a discursos y delitos de odio E. Bazzaco, A. García, L. Tarragona, J. Legardi, A. Palacios.</li>
                            <li>CIBERESPECT. Guía práctica de intervención online para ciberactivistas. E. Bazzaco, A. Díaz, A. García, A. Palacios i L. Tarragona.</li>
                        </ul>
                        <div className="divider-line"></div>
                        <h2>Testimonis</h2>
                        <div>
                            {dataMultimedia == null ? <h1>Cargando...</h1> : <div className="odi-racista-video-card">{dataMultimedia.map((item, index) => {
                                return (
                                    <div key={index} className="odi-racista-video-content">
                                        <iframe title="un video c;" src={item.image}className="odi-racista-video"></iframe>
                                        <h5>{item.headline}</h5>
                                        <p>{item.paragraph}</p>
                                    </div>
                                )
                            })}</div>}
                            </div>
                        </div>
            </div>
            <div className="divider-line"></div>
            <div className="arxiu-container">
                <h1>Arxiu il·lustrat de l'odi</h1>
                <img src="https://www.sosracisme.org/wp-content/uploads/2017/03/ArchivodelOdio.png"></img>
                <p>Archivo Ilustrado del Odio és una plataforma digital que mitjançant textos, fotografíes i videos exposa les agressions que han patit diferents persones per part d’agents de policia, de seguretat privada o veïns, i que van ser denuciades al SAiD de SOS Racisme. Agressions motivades pel seu fenotip, el seu origen o religió. Cops, insults, maltractament, humiliacions i abusos que, en la seva majoria, resten impunes.</p>
            </div>
        </div>
    )
}

export default OdiRacista;