import React from 'react';
import Slider from './homeComponents/Slider'
import { SliderData } from './homeComponents/SliderData'
// import './homeComponents/home.css' //uncomment later when using the slider 
import CampanyesHome from './homeComponents/CampanyesHome';
import QuiSomHome from './homeComponents/QuiSomHome';
// import NewsSec from './homeComponents/NewsSec';
// import Relats from './homeComponents/Relats';
import DenunciaItem from './homeComponents/DenunciaItem';


const Home = () => {
    return (
        <div>
        <Slider slides={SliderData}/>
        <QuiSomHome />
        <CampanyesHome />
        <DenunciaItem />
        {/* <Relats /> */}
        {/* <NewsSec /> */}
        </div>
    )
}

export default Home;