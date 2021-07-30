import React from 'react';
import Slider from './homeComponents/Slider'
import { SliderData } from './homeComponents/SliderData'
import './homeComponents/home.css'

const Home = () => {
    return (
        <div>
        <Slider slides={SliderData}/>
        </div>
    )
}

export default Home;