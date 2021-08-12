import React from 'react';
import SliderData from './SliderData';
import './masonryComp.css'
const MasonryComp = () => {
    return (
        <div className="masonry-section">
            <div className="masonry-box">
            {SliderData.map((item) => {
                return (
                    <div className="m-card-content">
                        <img src={item.image} alt="masonry-img" className="masonry-img"></img>
                        {/* <div className="text-content">
                        <h4>{item.text}</h4>
                        <button>{item.btn}</button>
                        </div> */}
                    </div>
                )
            })}
            </div>
            
        </div>
    )
}



export default MasonryComp;