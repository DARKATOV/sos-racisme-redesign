import React, { useState } from 'react';
// import sliderRequest from '../../request/sliderRequest';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight, faArrowLeft } from '@fortawesome/free-solid-svg-icons'


/***/
const Slider = ({ slides }) => {

const [current, setCurrent] = useState(0);
const [sliderData, setSliderData] = useState(null);

function sliderRequest () {
    fetch(`http://localhost:4000/forms/homepage_slide/4`)
      .then(res => res.json())
      .then(data => {
          setSliderData(data);
        })
      .catch((e) => console.error(e));
}

sliderRequest();
const length = slides.length

const nextSlide = () => {
    setCurrent(current === length - 1 ? 0 : current + 1);
}

const prevSlide = () => {
    setCurrent(current === 0 ? length - 1 : current - 1);
};

if (!Array(slides) || slides.length <= 0) {
    return null
}

    return (
        <section className="slider">
        <FontAwesomeIcon icon={faArrowLeft} className="left-arrow" onClick={prevSlide}/>
        <FontAwesomeIcon icon={faArrowRight} className="right-arrow" onClick={nextSlide}/>
        
        {sliderData === null?console.log("cargando"):sliderData.map((item, index) => {
            return (
                <div className={index === current ? 'slide active' : 'slide'} key={index}>
                {index === current && (
                    <img src={item.image} alt="banner" className="imageItem"/>
                )}
                    
                </div>
            ) 
        })}
        </section>
    )
}

export default Slider;