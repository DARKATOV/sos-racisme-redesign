import React from 'react';
// import Slider from './homeComponents/Slider'
// import './homeComponents/home.css'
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
        
        </div>
    )
}

export default Home;