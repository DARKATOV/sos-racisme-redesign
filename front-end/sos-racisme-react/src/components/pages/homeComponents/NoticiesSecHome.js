import React from 'react';
// import Hcard from './Hcard';
import './NoticiesHome.css'
// front-end\sos-racisme-react\src\components\pages\homeComponents\NoticiesHome.css

const FakeData = [ 
    {
      imgUrl: "http://www.sosracisme.org/wp-content/uploads/2021/07/InformeIslamofobia-672x956.png",
      tittle: "Informe: Islamofòbia institucional i securitització",
      text: "Des de SOS Racisme Catalunya presentem enguany un nou informe “Islamofòbia institucional i securitització – Anàlisi de l’impacte del...",
      button: "Read more"
    },
    {
      imgUrl: "http://www.sosracisme.org/wp-content/uploads/2021/06/We-offer-quaity-woodworking-tools.-1024x576.png",
      tittle: "Oferta laboral: Advocat/da/e per al Servei d’Atenció i Denúncia de SOS Racisme Catalunya",
      text: "La finalitat de la plaça és cobrir l’àrea d’intervenció judicial del Servei d’Atenció i Denúncia de SOS Racisme Catalunya. El Servei d’Atenció i Denúncia per a víctimes de racisme (SAiD) […]",
      button: "Read more"

    },
    {
      imgUrl: "http://www.sosracisme.org/wp-content/uploads/2021/06/Untitled-design-1024x576.png",
      tittle: "Contra la violencia institucional. Manifest 15J #CiesNo",
      text: "Dia internacional contra els Centres d’internament d’estrangers, entitats, col·lectives migrants, associacions antiracistes i persones implicades en la lluita pels drets humans, […]",
      button: "Read more"

    },
    {
      imgUrl: "http://www.sosracisme.org/wp-content/uploads/2020/04/justicia-1024x575.jpg",
      tittle: "El fin de la multa por irregularidad migratoria",
      text: "Article d’opinió per Karlos Castilla, membre del Consell de SOS Racisme, publicat a eldiario.es  el 4 de juny del 2021. En días pasados se dio a conocer una sentencia del […]",
      button: "Read more"

    }
    
  ]



const NoticiesSecHome = () => {
    return (
        <div className="news-section">
            <h1 className="news-section-tittle">Últimes notícies:</h1>
            <div className="news-container">
                {FakeData.map((item, index) => {
                    return (
                      <div key={index} className="card-component">
                        <div className="image-container">
                        <img className="card-image" src={item.imgUrl} alt="news-img"></img>
                        </div>
                        
                        <h5 className="card-tittle">{item.tittle}</h5>
                        <p>{item.text}</p>
                        {/* <button className="news-botton">{item.button}</button> */}
                        
                        
                      </div>
                        // <Hcard
                        // className=""
                        // key={index}
                        // imgUrl={item.imgUrl}
                        // tittle={item.tittle}
                        // text={item.text}
                        
                        // />
                    )
                })}

            </div>
        </div>
    )
}
 

export default NoticiesSecHome;