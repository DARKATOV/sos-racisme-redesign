import React from 'react';
import CampanyesHome from './homeComponents/CampanyesHome';
import QuiSomHome from './homeComponents/QuiSomHome';
import DenunciaItem from './homeComponents/DenunciaItem';
import NoticiesSecHome from './homeComponents/NoticiesSecHome';
import MasonryComp from './homeComponents/MasonryComp';


const Home = () => {
    return (
        <div>
        <MasonryComp />
        <QuiSomHome />
        <CampanyesHome />
        <DenunciaItem />
        <NoticiesSecHome />
        
        </div>
    )
}

export default Home;