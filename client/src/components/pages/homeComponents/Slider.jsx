import React, { useEffect, useState } from "react";
// import SliderData from "./SliderData";
import sliderRequest from "../../request/sliderRequest";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import './slider.css'


const Slider = ({ slides }) => {
    const [data, setData] = useState([])
    
    useEffect(() => {
        sliderRequest().then(setData)
    }, [])
  const [current, setCurrent] = useState(0);
  const length = slides.length;

  const nextSlide = () => {
    setCurrent(current === length - 1 ? 0 : current + 1);
  };

  const prevSlide = () => {
    setCurrent(current === 0 ? length - 1 : current - 1);
  };

  if (!Array(slides) || slides.length <= 0) {
    return null;
  }

  return (
    <section className="slider">
      <FontAwesomeIcon
        icon={faArrowLeft}
        className="left-arrow"
        onClick={prevSlide}
      />
      <FontAwesomeIcon
        icon={faArrowRight}
        className="right-arrow"
        onClick={nextSlide}
      />

      {data.length === 0? null : data.map((item, index) => {
        return (
          <div
            className={index === current ? "slide active" : "slide"}
            key={index}
          >
            {index === current && (
              <img src={item.image.startsWith("http") ? item.image : import.meta.env.BASE_URL + item.image} alt="banner" className="imageItem" />
            )}
          </div>
        );
      })}
    </section>
  );
};

export default Slider;
