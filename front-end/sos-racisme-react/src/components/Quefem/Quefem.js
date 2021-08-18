import React, { useState, useEffect } from 'react';
import './Quefem.css';
import { Link } from 'react-router-dom';
import dinamicRequest  from "../request/dinamicRequest";

const FakeData = [
    {
      imgUrl: "http://www.sosracisme.org/wp-content/uploads/2020/05/4-1-1024x576.png",
      tittle: "Campanyes: #AixòésRacisme",
      text: "simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s"
    },
    {
      imgUrl: "http://www.sosracisme.org/wp-content/uploads/2020/05/3-1-1024x576.png",
      tittle: "Campanyes: Delictes i discurs d’odi racista",
      text: "simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s"
  
    },
    {
      imgUrl: "http://www.sosracisme.org/wp-content/uploads/2020/05/2-2-1024x576.png",
      tittle: "Campanyes: Identificacions policials per perfil racial",
      text: "simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s"
  
    }, 
    {
        imgUrl: "http://www.sosracisme.org/wp-content/uploads/2020/05/4-1-1024x576.png",
        tittle: "Campanyes: #AixòésRacisme",
        text: "simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s"
      },
      {
        imgUrl: "http://www.sosracisme.org/wp-content/uploads/2020/05/3-1-1024x576.png",
        tittle: "Campanyes: Delictes i discurs d’odi racista",
        text: "simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s"
    
      },
      {
        imgUrl: "http://www.sosracisme.org/wp-content/uploads/2020/05/4-1-1024x576.png",
        tittle: "Campanyes: #AixòésRacisme",
        text: "simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s"
      },
      {
        imgUrl: "http://www.sosracisme.org/wp-content/uploads/2020/05/3-1-1024x576.png",
        tittle: "Campanyes: Delictes i discurs d’odi racista",
        text: "simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s"
    
      },
      {
        imgUrl: "http://www.sosracisme.org/wp-content/uploads/2020/05/4-1-1024x576.png",
        tittle: "Campanyes: #AixòésRacisme",
        text: "simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s"
      },
      {
        imgUrl: "http://www.sosracisme.org/wp-content/uploads/2020/05/4-1-1024x576.png",
        tittle: "Campanyes: #AixòésRacisme",
        text: "simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s"
      }
];

const Quefem = () => {
  const url = "/information/news/6";
  useEffect(() => {
    dinamicRequest(url)
    .then(info => setData(info))
}, []);
  const [data, setData] = useState(null);

    return (
      <div>
        <div className="historic-de-campanyes-tittle">
          <h1>Això és el que hem fet</h1>
        </div>
        <div>
            <h1 className="tittle-quefem">Històric de campanyes</h1>
                <div className="images-quefem-container">
                    {FakeData.map((item, index) => {
                    return (
                    <div key={index} className="images-quefem-content">
                        <img src={item.imgUrl} alt="imag" className="quefem-pic" ></img>
                        <div className="text-overlay-quefem">
                        <h5 className="image-quefem-tittle">{item.tittle}</h5>
                        </div>
                    </div>
                    )
                })}
                </div>
                <div className="divider-line"></div>
                <div className="banner-SAID-container">
                  <div className="banner-SAID-text">
                    <h2>Vols denunciar una agressió o discriminació racista?</h2>
                    <Link to="forms/said">  
                    <h1>Contacta amb el SAiD!</h1>
                    </Link>
                  </div>
                </div>
        </div>
        <div className="quefem-informacio-container">
            <h1 className="tittle-quefem-informacio">Informació relacionada amb campanyes anteriors</h1>
                <div className="images-quefem-informacio-container">
                    {FakeData.map((item, index) => {
                    return (
                    <div key={index} className="images-quefem-informacio-content">
                        <h5>{item.tittle}</h5>
                        <img src={item.imgUrl} alt="imag" className="quefem-informacio-pic" ></img>
                        <p className="text-quefem-informacio">{`${item.text.substring(0, 95)}...`}</p>
                    </div>
                    )
                })}
                </div>
        </div>
      </div>
    )
}

export default Quefem;