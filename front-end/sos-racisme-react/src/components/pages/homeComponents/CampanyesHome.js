import React from "react";
import './campanyesHome.css';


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


const CampanyesHome = () => {


  return (
    <div>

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

export default CampanyesHome;