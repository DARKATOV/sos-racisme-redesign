import React, {useEffect, useState} from 'react';
import "./InfanciaMigrant.css";
import { Link } from 'react-router-dom';
import dinamicRequest  from "../request/dinamicRequest";

// const FakeData = [
//     {
//         imgUrl: "http://www.sosracisme.org/wp-content/uploads/2020/05/4-1-1024x576.png",
//         tittle: "Campanyes: #AixòésRacisme",
//         text: "simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s",
//         link: "http://www.sosracisme.org/campanyes/aixoesracisme"
//       },
//       {
//         imgUrl: "http://www.sosracisme.org/wp-content/uploads/2020/05/3-1-1024x576.png",
//         tittle: "Campanyes: Delictes i discurs d’odi racista",
//         text: "simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s",
//         link: "http://www.sosracisme.org/campanyes/odi-i-discriminacio"
//       },
//       {
//         imgUrl: "http://www.sosracisme.org/wp-content/uploads/2020/05/2-2-1024x576.png",
//         tittle: "Campanyes: Identificacions policials per perfil racial",
//         text: "simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s",
//         link: "http://www.sosracisme.org/campanyes/identificacions-per-perfil-etnic"
//       }, 
//       {
//           imgUrl: "http://www.sosracisme.org/wp-content/uploads/2020/05/4-1-1024x576.png",
//           tittle: "Campanyes: #AixòésRacisme",
//           text: "simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s",
//           link: "http://www.sosracisme.org/campanyes/aixoesracisme"
//         }
// ]


const InfanciaMigrant = () => {
    const url = "/information/news/4"
    const [data, setData] = useState(null);

    useEffect(() => {
        dinamicRequest(url)
        .then(info => setData(info))
    }, []);
    return (
        <div>
            <div className="tittle-container">
                <div className="tittle-text-container">
                    <h1>Infància Migrant</h1>
                    <p>Fa més de 20 anys que té lloc la migració de nens, nenes i joves, principalment des de països del Magreb i de l’Àfrica occidental, a Catalunya. Tanmateix, la manca de priorització i inversió en polítiques públiques amb perspectiva antiracista han fet que el sistema de protecció a la infància migrant sigui una assignatura pendent.
                    </p>
                    <p>S’està sobrexposant els joves migrants sols als mitjans de comunicació, a través d’un relat deshumanitzador i criminalitzador entorn a l’estereotip de l’anomenat “col·lectiu MENA”, a qui es construeix com a problema social. En conseqüència, les institucions no adopten una lògica de protecció, sinó una lògica penal. En comptes d’acollir i cuidar es persegueixen menors infractors. L’estat es bolca per fer efectiva aquesta persecució, amb tota la maquinària racista de la llei d’estrangeria, la llei mordassa i el codi penal al seu servei. Tot sovint, organismes públics com la Fiscalia de Menors i la DGAIA fan prevaldre la sospita, la criminalització, el càstig i la discriminació en l’accés als drets per damunt de la cura.</p>
                    <p>L’objectiu de SOS Racisme davant aquesta realitat racista és triple:</p>
                    <ol>
                        <li>Desarticular el discurs d’odi mediàtic i generar una narrativa alternativa als mitjans que visibilitzi i assenyali les diferents peces del sistema que oprimeixen la infància migrant.</li>
                        <li>Incidir políticament per tal d’eradicar les pràctiques racistes que tenen lloc dins de la Fiscalia de Menors, la DGAIA o el mateix sistema educatiu, entre d’altres.</li>
                        <li>Denunciar judicialment per la via que correspongui tota vulneració de drets a la infància migrant que se’ns notifiqui a través del Servei d’Atenció i Denúncia (SAiD).</li>
                    </ol>
                </div>
            </div>
            <div className="infancia-perillosa-container">
                <div className="infancia-perillosa-text-container"> 
                    <h1>D'infància en perill a infància perillosa</h1>
                    <p>“D’infància en perill a infància perillosa” és un projecte periodístic que ha estat possible gràcies a una de les beques <a href="http://beca-devreporter.lafede.cat/" target="_blank">DevReporter</a> que atorga <a href="https://www.lafede.cat/ca/" target="_blank">LaFede.cat</a>. El projecte cerca desconstruir l’imaginari visual i narratiu racista que acompanya el relat dels “menors no acompanyats” als mitjans de comunicació, per a construir una altra narrativa mediàtica, política i social. A través d’un treball amb profunditat, basat en entrevistes als agents i responsables del sistema migratori i de protecció de la infància i l’adolescència (la policia, el cos judicial, l’advocacia, la classe política, el funcionariat i treballadors i treballadores del sistema de protecció), s’aprofundeix en les causes polítiques i socials que dibuixen el (des)ordre actual de l’entramat polític, administratiu-institucional i social que envolta la vida de la infància i l’adolescència migrant. La seva voluntat és la de revelar el racisme institucional que travessa els itineraris dels nois que migren sols.</p>
                    <p>SINOPSI: El 2019, almenys mitja dotzena d’adolescents estrangers han mort a Espanya. Molts d’ells han estat agredits als centres on estan institucionalitzats. Desembarquen en un sistema polític, administratiu i social que es defineix com d’acollida, però que respon a una lògica migratòria que desemboca en la desprotecció i el maltractament de la infància i l’adolescència. Aquest és el retrat d’un entramat institucional que abandona els drets de la infància als interessos de la seva política de govern.</p>
                </div>
            </div>
            <div className="btn-container">
                <a href="http://sosracisme.org/infanciamigrant/" target="_blank">
                <button className="webdoc-btn">
                    Vès al webdoc
                </button>
                </a>
            </div>
            <div className="divider-line"></div>
            <div className="banner-SAID-container">
                  <div className="banner-SAID-text">
                    <h2>Vols denunciar una agressió o discriminació racista?</h2>
                    <Link to="forms/said">  
                    <h1><i className="fas fa-bullhorn"></i> Contacta amb el SAiD!</h1>
                    </Link>
                  </div>
                </div>
            <div className="infancia-migrant-container">
                <h1>Articles publicats i materials</h1>
                
                {data == null ? <h1>Cargando...</h1> : <div className="infancia-migrant-card">{data.map((item, index) => {
                    return (
                    <div key={index} className="infancia-migrant-content">
                        {/* <a className="infancia-migrant-link" href={item.link}> */}
                        <img src={item.image} alt="image" className="infancia-migrant-img"></img>
                        <h5>{item.headline}</h5>
                        <p>{item.paragraph}</p>
                        {/* </a> */}
                    </div>
                    )
                })}</div>}
            </div>
        </div>
    )
}

export default InfanciaMigrant;