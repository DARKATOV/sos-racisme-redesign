import React from 'react';
import Slider from './homeComponents/Slider'
import { SliderData } from './homeComponents/SliderData'
// import './homeComponents/home.css' //uncomment later when using the slider 
import CampanyesHome from './homeComponents/CampanyesHome';
import QuiSomHome from './homeComponents/QuiSomHome';


import DenunciaItem from './homeComponents/DenunciaItem';
import NoticiesSecHome from './homeComponents/NoticiesSecHome';
import MasonryComp from './homeComponents/MasonryComp';


const Home = () => {
    return (
        <div>
        {/* <Slider slides={SliderData}/> */} 
        <MasonryComp />
        <QuiSomHome />
        <CampanyesHome />
        <DenunciaItem />
        <NoticiesSecHome />
        {/* <NewsSec /> */}
        </div>
    )
}

export default Home;