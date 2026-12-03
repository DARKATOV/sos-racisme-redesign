import React from 'react';
import SliderData from './SliderData';
import './masonryComp.css'
import { Link } from 'react-router-dom';

const MasonryComp = () => {
    return (
        <div className="masonry-section">
            <div className="masonry-box">
            {SliderData.map((item, index) => {
                return (
                    <div className="m-card-content" key={index}>
                        <img src={item.image} alt="masonry-img" className="masonry-img"></img>
                        <div className="text-content">
                        <h2>{item.text}</h2>
                        <Link to={item.to}>
                        <button>{item.btn}</button>
                        </Link>
                        </div>
                    </div>
                )
            })}
            </div>
            
        </div>
    )
}



export default MasonryComp;