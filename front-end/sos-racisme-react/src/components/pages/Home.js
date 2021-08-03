import React from 'react';
import Slider from './homeComponents/Slider'
import { SliderData } from './homeComponents/SliderData'
import './homeComponents/home.css'
import ContentSec from './homeComponents/ContentSec';
// import NewsSec from './homeComponents/NewsSec';
// import Relats from './homeComponents/Relats';
import DenunciaItem from './homeComponents/DenunciaItem';


const Home = () => {
    return (
        <div>
        <Slider slides={SliderData}/>
        <ContentSec />
        <DenunciaItem />
        {/* <Relats /> */}
        {/* <NewsSec /> */}
        </div>
    )
}

export default Home;