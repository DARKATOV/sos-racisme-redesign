import React from "react";
import './campanyesHome.css';
import { Link } from "react-router-dom";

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

  }
  // {
  //   imgUrl: "http://www.sosracisme.org/wp-content/uploads/2020/05/4-1-1024x576.png",
  //   tittle: "Some cool tittle will go here",
  //   text: "simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s"
  // },
  // {
  //   imgUrl: "http://www.sosracisme.org/wp-content/uploads/2020/05/3-1-1024x576.png",
  //   tittle: "Some cool tittle will go here",
  //   text: "simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s"

  // },
  // {
  //   imgUrl: "http://www.sosracisme.org/wp-content/uploads/2020/10/Destacats-Web-1024x576.png",
  //   tittle: "Some cool tittle will go here",
  //   text: "simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s"

  // }

]


const CampanyesHome = () => {


  return (
    <div>

      <h1 className="tittle-c">CAMPANYES</h1>
      <div className="images-container">
        {FakeData.map((item, index) => {
          return (
            <div key={index} className="images-content">
              <img src={item.imgUrl} alt="imag" className="campanye-pic" ></img>
              <div className="text-overlay">
                <h5 className="image-tittle">{item.tittle}</h5>
                </div>
            </div>
          )
        })}
      </div>
      <div className="more-info-btn">
        <Link to="/historic-de-campanyes">
        <button className="more-information">Veure més campanyes</button>
        </Link>  
      </div>
      <div className="divider-line"></div>
    </div>

  )
}

export default CampanyesHome;