import React, { useState, useEffect } from 'react';
import './NoticiesHome.css'
import dinamicRequest from '../../request/dinamicRequest';


// const FakeData = [ 
//     {
//       imgUrl: "http://www.sosracisme.org/wp-content/uploads/2021/07/InformeIslamofobia-672x956.png",
//       tittle: "Informe: Islamofòbia institucional i securitització",
//       text: "Des de SOS Racisme Catalunya presentem enguany un nou informe “Islamofòbia institucional i securitització – Anàlisi de l’impacte del...",
//       button: "Read more"
//     },
//     {
//       imgUrl: "http://www.sosracisme.org/wp-content/uploads/2021/06/We-offer-quaity-woodworking-tools.-1024x576.png",
//       tittle: "Oferta laboral: Advocat/da/e per al Servei d’Atenció i Denúncia de SOS Racisme Catalunya",
//       text: "La finalitat de la plaça és cobrir l’àrea d’intervenció judicial del Servei d’Atenció i Denúncia de SOS Racisme Catalunya. El Servei d’Atenció i Denúncia per a víctimes de racisme (SAiD) […]",
//       button: "Read more"

//     },
//     {
//       imgUrl: "http://www.sosracisme.org/wp-content/uploads/2021/06/Untitled-design-1024x576.png",
//       tittle: "Contra la violencia institucional. Manifest 15J #CiesNo",
//       text: "Dia internacional contra els Centres d’internament d’estrangers, entitats, col·lectives migrants, associacions antiracistes i persones implicades en la lluita pels drets humans, […]",
//       button: "Read more"

//     },
//     {
//       imgUrl: "http://www.sosracisme.org/wp-content/uploads/2020/04/justicia-1024x575.jpg",
//       tittle: "El fin de la multa por irregularidad migratoria",
//       text: "Article d’opinió per Karlos Castilla, membre del Consell de SOS Racisme, publicat a eldiario.es  el 4 de juny del 2021. En días pasados se dio a conocer una sentencia del […]",
//       button: "Read more"

//     }
    
//   ]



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