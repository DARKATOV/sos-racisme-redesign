import React from "react";
import './home.css';
import {
  Link
} from "react-router-dom";


const FakeData = [ 
  {
    imgUrl: "http://www.sosracisme.org/wp-content/uploads/2020/05/4-1-1024x576.png",
    tittle: "Some cool tittle will go here",
    text: "simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s"
  },
  {
    imgUrl: "http://www.sosracisme.org/wp-content/uploads/2020/05/3-1-1024x576.png",
    tittle: "Some cool tittle will go here",
    text: "simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s"

  },
  {
    imgUrl: "http://www.sosracisme.org/wp-content/uploads/2020/10/Destacats-Web-1024x576.png",
    tittle: "Some cool tittle will go here",
    text: "simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s"

  },
  {
    imgUrl: "http://www.sosracisme.org/wp-content/uploads/2020/05/4-1-1024x576.png",
    tittle: "Some cool tittle will go here",
    text: "simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s"
  },
  {
    imgUrl: "http://www.sosracisme.org/wp-content/uploads/2020/05/3-1-1024x576.png",
    tittle: "Some cool tittle will go here",
    text: "simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s"

  },
  {
    imgUrl: "http://www.sosracisme.org/wp-content/uploads/2020/10/Destacats-Web-1024x576.png",
    tittle: "Some cool tittle will go here",
    text: "simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s"

  }
  
]


const ContentSec = () => {

    
    return (
        <div>
          <div className="qui-som-home-sec">
          <h1 className="tittle">QUI SOM</h1>
          <p>Som una entitat formada per persones que defensem els Drets Humans des de l’acció antiracista.<br></br>
             Treballem per eradicar la discriminació racista en totes les seves manifestacions i tots els àmbits de la societat, <br></br>atenent a les persones, canviant consciències i incidint políticament.</p>
             <Link to="/que-es-sos-racism" className="react-r-link"><p>Veure més</p></Link>
          </div>
          
             <div className="divider-line"></div>
             
      <h1 className="tittle-c">CAMPANYES</h1>
      <div className="images-container">
        {FakeData.map((item, index) => {
          return (
            <div key={index} className="images-content">
                <img src={item.imgUrl} alt="imag" width="350px" className="camp-image" ></img>
                {/* <div className="overlay">
                <p className="image-text">{item.tittle}</p>
                </div> */}
            </div>
          ) 
        })}
      </div>
      <div className="more-info-btn">
      <button className="more-information">Veure més campanyes</button>
      </div>
      
        </div>
        
    )
}

export default ContentSec;