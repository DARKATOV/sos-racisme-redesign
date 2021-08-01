import React from 'react';
import Slider from './homeComponents/Slider'
import { SliderData } from './homeComponents/SliderData'
import './homeComponents/home.css'
import ContentSec from './homeComponents/ContentSec';
import NewsSec from './homeComponents/NewsSec';
import Relats from './homeComponents/Relats';


const Home = () => {
    return (
        <div>
        <Slider slides={SliderData}/>
        <ContentSec />
        <Relats />
        {/* <NewsSec /> */}
        </div>
    )
}

export default Home;