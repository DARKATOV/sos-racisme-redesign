import React from 'react';
import './Quefem.css';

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
    return (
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
        </div>
    )
}

export default Quefem;