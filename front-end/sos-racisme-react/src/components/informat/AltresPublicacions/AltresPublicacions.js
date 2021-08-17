import React, { useEffect, useState } from 'react';
import dinamicRequest  from "../../request/dinamicRequest";

const AltresPublicacions = () => {
    const url = "/information/news/4"
    const [data, setData] = useState(null);
 
    useEffect(() => {
        dinamicRequest(url)
        .then(info => setData(info))
    }, []);

  console.log(data)
    return (
        <div>
        {data == null ? <h1>Cargando...</h1> : <h1>{data[1].image}</h1>}
        <h1>Altres Publicacions</h1>
        </div>
    )
}

export default AltresPublicacions;