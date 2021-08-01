import React from 'react';
import './relats.css'

const FakeData = [ 
    {
      imgUrl: "https://directa.cat/app/uploads/2020/02/24-2-20-01.jpg",
      tittle: "#RelatsReals: La criminalització sistemàtica de les persones racialitzades"
    },
    {
      imgUrl: "http://www.sosracisme.org/wp-content/uploads/2019/10/relats-22-oct-01-672x448.jpg",
      tittle: "#RelatsReals: Les xarxes socials, una via per al racisme"
    }
  ]





const Relats = () => {
    return (
        <div className="relats-container">
            <h1>RELATS</h1>
            <div className="relats-container">
                {FakeData.map((item) => {
                    return (
                        <div>
                          <img src={item.imgUrl} alt="relatsimg" width="400px"></img>
                          <p>{item.tittle}</p>
                          </div>
                    )
                })}

            </div>
        </div>
    )
}
 

export default Relats;