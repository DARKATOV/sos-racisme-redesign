import React, { useEffect, useState } from 'react';
import './Formacio.css';
import dinamicRequest from "../request/dinamicRequest";

const Formacio = () => {

    const url = "/campaigns/training_courses/5";

    const [data, setData] = useState(null);

    useEffect(() => {
        dinamicRequest(url)
        .then(info => setData(info))
    }, []);

    return (
        <div>
            <div className="formacio-tittle-container">
                <h1>Formació</h1>
                <p>Una de les prioritats de SOS Racisme és <strong>fomentar una consciència crítica en relació a la discriminació racial que produeix a la nostra societat</strong>. Per això, hem apostat des d’un inici per un treball extens de formació que inclou sessions, tallers i activitats formatives. <br/><br/>

                Aquesta tasca pedagògica no és senzilla, ja que l’antiracisme ho qüestiona tot. El nostre compromís amb ell ens ha ensenyat a (re)aprendre constantment, i fer l’esforç permanent de revisar-nos, tant des de l’equip humà formador com dels continguts de les formacions.</p>
                
                <ol>
                    <li><strong>ENTENDRE</strong> com funciona el racisme en les seves diverses articulacions</li>
                    <li><strong>RECONÈIXER</strong> els discursos i les condicions materials que produeix.</li>
                    <li><strong>FOMENTAR</strong> pensaments i accions transformadores.</li>
                </ol>

                <p>Hem desenvolupat les nostres activitats segons les diferents àrees formatives i les hem adaptat a diferents públics. Per això, trobareu un <strong>catàleg adreçat a centres escolars i un altre catàleg per a professionals i públic adult</strong>. Tots els tallers i cursos s’ofereixen tant en <strong>modalitat presencial com online</strong> al mateix preu (el desplaçament de la persona formadora es paga a part). Per a col·lectius travessats pel racisme, el Servei d’Atenció i Denuncia (SAiD) ofereix tallers especialitzats i gratuïts, tot i que hi ha un límit d’hores de formació l’any. Per últim, els centres educatius de Barcelona poden accedir de forma gratuïta a algunes de les nostres activitats educatives a través del Catàleg d’Activitats Antirumors de l’Ajuntament de Barcelona.</p>
                <div className="contractar-formacio-container">
                    <i className="fas fa-users formacio-logo"></i>
                    <h3>Com puc contractar una formació?</h3>
                    <ul>
                        <li>En primer lloc, llegeix les ofertes formatives del catàleg que s’adeqüi a les característiques del grup a qui va dirigida la formació</li>
                        <li>Tot seguit, envia un correu a formacio@sosracisme.org demanant el taller escollit o més informació. Ens adaptem a les teves necessitats!</li>
                    </ul>
                </div>
            </div>
            <div className="formacio-card-container">
                <h1>Cursos i catàlegs</h1>

                {data == null ? <h1>Cargando...</h1> : <div className="formacio-card">{data.map((item, index) => {
                    return (
                    <div key={index} className="formation-content">
                        <h5>{item.headline}</h5>
                        <p>{item.information}</p>
                        <a href={item.pdf}><button>Catàleg</button></a>
                    </div>
                    )
                })}</div>}
            </div>
        </div>
    )
}

export default Formacio;