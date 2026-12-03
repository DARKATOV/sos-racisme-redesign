import React from 'react';

import Home from './pages/Home'
import Racisme from './Racisme/Racisme';
import Quisom from './Quisom/Quisom'
import Quefem from './Quefem/Quefem';
import Noticies from './informat/Noticies/Noticies';
import Participa from './Participa/Participa';
import Associat from './Associat/Associat';
import Contacte from './Contacte/Contacte';
import Vision from './Vision/Vision';
import PopUp from "../components/PopUp";
import Collabora from './Collabora/Collabora';

//import Home from '../components/pages/Home';


import {
    BrowserRouter as Router,
    Routes,
    Route,
  } from "react-router-dom";
import ScrollToTop from './ScrollToTop';
import DemoBanner from './DemoBanner';
import DemoToast from './DemoToast';

import NavbarComp from './NavbarComp';
import Footer from './Footer'
// import Header from './Header';
import Historia from './campanyes/Historia/Historia';
import Transparencia from './Transparencia/Transparencia';
import PerfilRacial from './Identificacio policials/PerfilRacial';
import OdiRacista from './Odi Racista/OdiRacista';
import Aixoesracisme from './Aixoesracisme/Aixoesracisme';
import Formacio from './Formacio/Formacio';
import Agenda from './Agenda/Agenda';
import InfanciaMigrant from './Infancia migrant/InfanciaMigrant';
import Posicionaments from './informat/Posicionaments/Posicionaments';
import Reflexions from './informat/Reflexions/Reflexions';
import Publicacions from './informat/Publicacions/Publicacions';
import Informes from './informat/Informes/Informes';
import Memories from './informat/Memories/Memories';
import Relats from './informat/Relats/Relats';
import AltresPublicacions from './informat/AltresPublicacions/AltresPublicacions';
import Multimedia from './informat/Multimedia/Multimedia';
import Butlleti from './Butlleti/Butlleti';

import SAID from './SAID/SAID';
import SearchBtn from './Search';



const AppRouter = () => {
    return (
        <Router basename={import.meta.env.BASE_URL.replace(/\/$/, "") || "/"}>
            <ScrollToTop />
            <DemoBanner />
            {/* <Header /> */}
            <NavbarComp />
            
            <Routes>
            <Route path="/" element={<Home />}/>
            <Route path="/racisme" element={<Racisme />}/>
            <Route path="/que-es-sos-racism" element={<Quisom />}/>
            <Route path="/historic-de-campanyes" element={<Quefem />}/>
            <Route path="/informat/noticies" element={<Noticies />}/>
            <Route path="/participa" element={<Participa />}/>
            {/* <Route path="/contacte" element={<Contacte />}/> */}

            <Route path="/que-es-sos-racism/historia" element={<Historia />}/>
            <Route path="/que-es-sos-racism/objectiu-visio-i-valors" element={<Vision />}/>
            <Route path="/que-es-sos-racism/transparencia" element={<Transparencia />}/>
            <Route path="/campanyes/infanciamigrant" element={<InfanciaMigrant />}/>
            <Route path="/campanyes/identificacions-per-perfil-etnic" element={<PerfilRacial />}/>
            <Route path="/campanyes/odi-i-discriminacio" element={<OdiRacista />}/>
            <Route path="/campanyes/aixoesracisme" element={<Aixoesracisme />}/>
            <Route path="/campanyes/formacio" element={<Formacio />}/>
            <Route path="/agenda" element={<Agenda />}/>
            <Route path="/informat/posicionaments" element={<Posicionaments />}/>
            <Route path="/informat/reflexions" element={<Reflexions />}/>
            <Route path="/informat/publicacions" element={<Publicacions />}/>
            <Route path="/informat/publicacions/informes" element={<Informes />}/>
            <Route path="/informat/publicacions/memories" element={<Memories />}/>
            <Route path="/informat/publicacions/relats-reals" element={<Relats />}/>
            <Route path="/informat/publicacions/altres-publicacions" element={<AltresPublicacions />}/>
            <Route path="/multimedia" element={<Multimedia />}/>
            <Route path="/butlleti-electronic" element={<Butlleti />}/>
            <Route path="/contacte" element={<Contacte />}/>
            <Route path="/associat" element={<Associat />}/>
            <Route path="/search/:keyWord" element={<SearchBtn />}/>
            <Route path="/col-labora" element={<Collabora />}/>


            <Route path="/forms/said" element={<SAID />}/>

            <Route path="*" element={<Home />}/>
            </Routes>
            
            <PopUp />
            <Footer />
            <DemoToast />
        </Router>
    )
}



export default AppRouter;