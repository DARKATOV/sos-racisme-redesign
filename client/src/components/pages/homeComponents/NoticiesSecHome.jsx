import React, { useState, useEffect } from 'react';
import './NoticiesHome.css'
import dinamicRequest from '../../request/dinamicRequest';

const NoticiesSecHome = () => {
  const url = "/information/news/4"
  const [data, setData] = useState(null);

  useEffect(() => {
    dinamicRequest(url)
    .then(info => setData(info))
  }, []);
console.log(data)
    return (
        <div className="news-section">
            <h1 className="news-section-tittle">Últimes notícies:</h1>
              { data == null ? <p>cargando...</p> : <div className="new-cards-div">{data.map((item, index) => {
                    return (
                      
                      <div key={index} className="card-component">
                        <div className="image-container">
                        <img className="card-image" src={item.image} alt="news-img"></img>
                        </div>
                        <h4 className="card-tittle">{item.headline}</h4>
                        <p>{item.fecha}</p>
                        <p>{item.paragraph}</p>
                        {/* <button className="news-botton">{item.button}</button> */}
                        </div>
                      
                    )
                })}</div>}
                    <div>
                      <h5 className="see-more-link-n">Veure més</h5>
                    </div>
        </div>
    )
}
 

export default NoticiesSecHome;