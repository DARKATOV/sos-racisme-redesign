import React from 'react';
import Hcard from './Hcard';
import './relats.css'

const FakeData = [ 
    {
      imgUrl: "https://directa.cat/app/uploads/2020/02/24-2-20-01.jpg",
      tittle: "#RelatsReals: La criminalització sistemàtica de les persones racialitzades",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc maximus, nulla ut commodo sagittis, sapien dui mattis dui, non pulvinar lorem felis nec erat  adipiscing elit"
    },
    {
      imgUrl: "http://www.sosracisme.org/wp-content/uploads/2019/10/relats-22-oct-01-672x448.jpg",
      tittle: "#RelatsReals: Les xarxes socials, una via per al racisme",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc maximus, nulla ut commodo sagittis, sapien dui mattis dui, non pulvinar lorem felis nec erat  adipiscing elit."

    },
    {
      imgUrl: "http://www.sosracisme.org/wp-content/uploads/2019/10/relats-22-oct-01-672x448.jpg",
      tittle: "#RelatsReals: Les xarxes socials, una via per al racisme",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc maximus, nulla ut commodo sagittis, sapien dui mattis dui, non pulvinar lorem felis nec erat  adipiscing elit."

    }
    
  ]



const RelatsSecHome = () => {
    return (
        <div className="relats-section">
            <h1>RELATS</h1>
            <div className="relats-container">
                {FakeData.map((item, index) => {
                    return (
                        <Hcard
                        key={index}
                        imgUrl={item.imgUrl}
                        tittle={item.tittle}
                        text={item.text}
                        
                        />
                    )
                })}

            </div>
        </div>
    )
}
 

export default RelatsSecHome;