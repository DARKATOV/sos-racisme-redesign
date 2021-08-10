import React from 'react';
import Slider from './homeComponents/Slider'
import { SliderData } from './homeComponents/SliderData'
// import './homeComponents/home.css' //uncomment later when using the slider 
import CampanyesHome from './homeComponents/CampanyesHome';
import QuiSomHome from './homeComponents/QuiSomHome';
// import NewsSec from './homeComponents/NewsSec';
// import RelatsSecHome from './homeComponents/NoticiesSecHome';
import DenunciaItem from './homeComponents/DenunciaItem';
import NoticiesSecHome from './homeComponents/NoticiesSecHome';


const Home = () => {
    return (
        <div>
        <Slider slides={SliderData}/>
        <QuiSomHome />
        <CampanyesHome />
        <DenunciaItem />
        <NoticiesSecHome />
        {/* <NewsSec /> */}
        </div>
    )
}

export default Home;