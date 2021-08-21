import React, { useState, useEffect } from 'react';
import "./PerfilRacial.css";
import dinamicRequest  from "../request/dinamicRequest";


// const FakeData = [
//     {
//       imgUrl: "http://www.sosracisme.org/wp-content/uploads/2020/05/4-1-1024x576.png",
//       tittle: "Campanyes: #AixòésRacisme",
//       text: "simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s"
//     },
//     {
//       imgUrl: "http://www.sosracisme.org/wp-content/uploads/2020/05/3-1-1024x576.png",
//       tittle: "Campanyes: Delictes i discurs d’odi racista",
//       text: "simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s"
  
//     },
//     {
//       imgUrl: "http://www.sosracisme.org/wp-content/uploads/2020/05/2-2-1024x576.png",
//       tittle: "Campanyes: Identificacions policials per perfil racial",
//       text: "simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s"
  
//     }, 
//     {
//         imgUrl: "http://www.sosracisme.org/wp-content/uploads/2020/05/4-1-1024x576.png",
//         tittle: "Campanyes: #AixòésRacisme",
//         text: "simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s"
//       }
// ];


const PerfilRacial = () => {
    const url = "/information/news/6";
    const urlMultimedia = "/information/multimedia/6";
    const [data, setData] = useState(null);
    const [dataMultimedia, setDataMultimedia] = useState(null);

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
            <div className="tittle-container-perfil">
                <div className="tittle-text-container-perfil">
                    <h1>Identificacions policials per perfil racial</h1>
                    <p>El <strong>“perfil racial”</strong>ß és un criteri normalitzat en moltes identificacions o controls, en què es demana la documentació a persones seleccionant-les exclusivament pel seu aspecte físic. És a dir, no se les para pel que han fet, sinó per tenir trets físics identificats com a diversos per la població majoritària. Aquestes identificacions es donen de forma generalitzada i amb total impunitat, tant en espais públics com privats, fins a tal punt que s’ha normalitzat i formen part del paisatge diari dels nostres pobles i ciutats. Però no són normals: són il·legals i criminalitzadores.</p>
                    <p>Per fer-hi front, hem engegat la campanya <strong>“Pareu de parar-me. L’aparença no és motiu”</strong>, amb el suport indispensable d’un ampli ventall d’entitats i col·lectius. Els objectius cabdals són:</p>
                    <ol>
                        <li><strong>Visibilitzar</strong> les identificacions policials per perfil racial i fer un primer estudi del context a Catalunya.</li>
                        <li><strong>Desnormalitzar-les</strong>. Animar les persones que viuen i/o veuen parades racistes a denunciar-les o, com a mínim, comunicar-les.</li>
                        <li><strong>Incidir políticament</strong> perquè les identificacions policials per perfil racial siguin explícitament prohibides i activament perseguides.</li>
                    </ol>
                </div>
            </div>
            <div className="noticies-campañas-container">
                <div>
                    <h1 className="tittle-perfil-racial-noticies">Notícies</h1>
                    {data == null ? <h1>Cargando...</h1> :
                    <div className="images-perfil-racial-noticies-container">
                        {data.map((item, index) => {
                            return (
                                <div key={index} className="images-perfil-racial-noticies">
                                    <h5>{item.headline}</h5>
                                    <img src={item.image} alt="imag" className="perfil-racial-noticies-pic" ></img>
                                    <p className="text-perfil-racial-noticies">{`${item.paragraph.substring(0, 95)}...`}</p>
                                </div>
                            )
                        })}
                    </div>}
                </div>
                <div className="campañas-container">
                <div className="divider-line"></div>
                    <div>
                        <h2>Què pots fer-hi tu?</h2>
                        <ul>
                            <li>Comunica’ns una parada per perfil racial</li>
                            <li>Incideix a les xarxes socials</li>
                            <li>Informa’t sobre perfilació racial</li>
                        </ul>
                    </div>
                    <div className="divider-line"></div>
                    <div>
                        <h2>Materials de campanya</h2>
                        <ul>
                            <li>INFORME (en CATALÀ)</li>
                            <li>INFORME (en CASTELLÀ)</li>
                            <li>GUIA (en CATALÀ)</li>
                            <li>GUIA (en CASTELLÀ)</li>
                            <li>GUIA (en ANGLÈS)</li>
                            <li>DESPLEGABLE</li>
                            <li>FORMULARI DE DENÚNCIA</li>
                        </ul>
                    </div>
                    <div className="divider-line"></div>
                    <div>
                        <h2>Documents per aprofundir</h2>
                        <ul>
                            <li>Persecución y acoso policial. La persistencia de los controles de identidad por perfil étnico – Brigadas Vecinales de Observación de los Derechos Humanos, 2014</li>
                            <li>Identificaciones basadas en perfil étnico en Granada: Estudio realizado mediante observación y entrevistas directas – Asociación Pro Derechos Humanos de Andalucía (APDHA) y Instituto Universitario de la Paz y los Conflictos (IPAZ-UGR), 2016</li>
                            <li>Identificación policial por perfil étnico en España: Informe sobre experiencias y actitudes en relación con las actuaciones policiales – Institut de Drets Humans Universitat de València, Centre for Criminology Universidad de Oxford, 2013</li>
                            <li>Controles de identidad, detenciones y uso del perfil étnico en la persecución y castigo de “sin papeles”: Ilegalidad e inconstitucionalidad de determinadas prácticas policiales – Inmigrapenal. Margarita Martínez Escamilla y José Miguel Sánchez Tomás, 2012</li>
                            <li>L’égalité Trahie. L’impact des contrôles au faciès – Open Society Justice Initiative (OSJI), 2012</li>
                            <li>Parad el racismo, no a las personas – Amnistia Internacional, 2011</li>
                            <li>Guía para entender y evitar la elaboración de perfiles étnicos discriminatorios – European Union Agency for Fundamental Rights (FRA), 2010</li>
                            <li>Reducing Ethnic Profiling in the European Union: A Handbook of Good Practices – Open Society Foundations (OSF), 2012</li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="divider-line"></div>
            <div className="perfil-racial-video-container">
                <h1>Experiències i coneixements</h1>
                <div>
                {dataMultimedia == null ? <h1>Cargando...</h1> : <div className="perfil-racial-video-card">{dataMultimedia.map((item, index) => {
                    return (
                    <div key={index} className="perfil-racial-video-content">
                        <iframe title="video c:" src={item.video}className="perfil-racial-video"></iframe>
                        <h5>{item.headline}</h5>
                        <p>{item.paragraph}</p>
                    </div>
                    )
                })}</div>}
                </div>
                <div className="divider-line"></div>
                <div className="campaña-bottom-container">
                    <h1>Campanya</h1>
                    <img alt="imagen didn't come ;C" src="http://www.sosracisme.org/wp-content/uploads/2017/11/claim-prova-A-cat.png"></img>
                    <p>Pareu de parar-me és una campanya col·lectiva, impulsada per SOS Racisme Catalunya, que rep el suport econòmic d’Open Society Foundations (OSF). El seu objectiu és, d’entrada, visibilitzar i desnormalitzar les identificacions per perfil ètnic. Més endavant, el teixit de suport construït entre col·lectius, ha de permetre incidir políticament per tal d’aconseguir una modificació dels protocols d’actuació policial que regulen les identificacions. <br/><br/>

                    Més informació: Pareudepararme.org</p>
                </div>
            </div>
        </div>
    )
}

export default PerfilRacial;