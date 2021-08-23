import React, { useState, useEffect } from 'react';
import './Agenda.css';
import dinamicRequest from "../request/dinamicRequest";

const Agenda = () => {
    const url = "/campaigns/schedule_activities/8";

    const [data, setData] = useState(null);

    useEffect(() => {
        dinamicRequest(url)
        .then(info => setData(info))
    }, []);

    return (
        <div>
            <div className="agenda-tittle-container">
                <h1>Agenda d’activitats</h1>
            </div>
            <div className="agenda-card-container">
            {data == null ? <h1>Cargando...</h1> : <div className="agenda-card">{data.map((item, index) => {
                    return (
                    <div key={index} className="agenda-card-content">
                        <img src={item.image} alt="image" className="agenda-card-img"></img>
                        <h5>{item.headline}</h5>
                        <p>{`${item.paragraph.substring(0, 95)}...`}</p>
                    </div>
                    )
                })}</div>}
            </div>
        </div>
    )
}

export default Agenda;