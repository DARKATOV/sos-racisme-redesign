import React from 'react';

import Home from './pages/Home'
import Racisme from './Racisme/Racisme';
import Quisom from './Quisom/Quisom'
import Quefem from './Quefem/Quefem';
import Noticies from './informat/Noticies/Noticies';
import Participa from './Participa/Participa';
import Contacte from './Contacte/Contacte';
import Vision from './Vision/Vision';
import PopUp from "../components/PopUp";
import ContactUsBtn from "../components/Contact Modal/ContactUsBtn";
import ParticipatesBtn from "../components/Participate Modal/ParticipatesBtn";
import CollaborateBtn from "../components/Collaborate Modal/CollaborateBtn";
//import Home from '../components/pages/Home';


import {
    BrowserRouter as Router,
    Switch,
    Route,
    // Link
  } from "react-router-dom";

import NavbarComp from './NavbarComp';
import Footer from './Footer'
import Header from './Header';
import Historia from './campanyes/Historia/Historia';
import Transparencia from './Transparencia/Transparencia';
import PerfilRacial from './campanyes/PerfilRacial/PerfilRacial';
import Odi from './campanyes/Odi/Odi';
import Aixoesracisme from './campanyes/Aixoesracisme/Aixoesracisme';
import Formacio from './campanyes/Formacio/Formacio';
import Agenda from './campanyes/Agenda/Agenda';
import InfanciaMigrant from './campanyes/InfanciaMigrant/InfanciaMigrant';
import Posicionaments from './informat/Posicionaments/Posicionaments';
import Reflexions from './informat/Reflexions/Reflexions';
import Publicacions from './informat/Publicacions/Publicacions';
import Informes from './informat/Informes/Informes';
import Memories from './informat/Memories/Memories';
import Relats from './informat/Relats/Relats';
import AltresPublicacions from './informat/AltresPublicacions/AltresPublicacions';
import Multimedia from './informat/Multimedia/Multimedia';
import Butlleti from './Butlleti/Butlleti';
import Associat from './Associat/Associat';
import Collabora from './Collabora/Collabora';
import SAID from './SAID/SAID';
import AssociatBtn from './Associa´t Modal/AssociatBtn';
import SearchBtn from './Search';



const AppRouter = () => {
    return (
        <Router>
            <Header />
            <NavbarComp />
            
            <Switch>
            <Route exact path="/" component={Home}/>
            <Route exact path="/racisme" component={Racisme}/>
            <Route exact path="/que-es-sos-racism" component={Quisom}/>
            <Route exact path="/historic-de-campanyes" component={Quefem}/>
            <Route exact path="/informat/noticies" component={Noticies}/>
            {/* <Route exact path="/participa" component={Participa}/> */}
            {/* <Route exact path="/contacte" component={Contacte}/> */}

            <Route exact path="/que-es-sos-racism/historia" component={Historia}/>
            <Route exact path="/que-es-sos-racism/objectiu-visio-i-valors" component={Vision}/>
            <Route exact path="/que-es-sos-racism/transparencia" component={Transparencia}/>
            <Route exact path="/campanyes/infanciamigrant" component={InfanciaMigrant}/>
            <Route exact path="/campanyes/identificacions-per-perfil-etnic" component={PerfilRacial}/>
            <Route exact path="/campanyes/odi-i-discriminacio" component={Odi}/>
            <Route exact path="/campanyes/aixoesracisme" component={Aixoesracisme}/>
            <Route exact path="/campanyes/formacio" component={Formacio}/>
            <Route exact path="/agenda" component={Agenda}/>
            <Route exact path="/informat/posicionaments" component={Posicionaments}/>
            <Route exact path="/informat/reflexions" component={Reflexions}/>
            <Route exact path="/informat/publicacions" component={Publicacions}/>
            <Route exact path="/informat/publicacions/informes" component={Informes}/>
            <Route exact path="/informat/publicacions/memories" component={Memories}/>
            <Route exact path="/informat/publicacions/relats-reals" component={Relats}/>
            <Route exact path="/informat/publicacions/altres-publicacions" component={AltresPublicacions}/>
            <Route exact path="/multimedia" component={Multimedia}/>
            <Route exact path="/butlleti-electronic" component={Butlleti}/>
            <Route exact path="/search/:keyWord" component={SearchBtn}/>
            {/* <Route exact path="/associat" component={Associat}/> */}
            {/* <Route exact path="/fes-un-donatiu" component={Collabora}/> */}

            <Route exact path="/forms/said" component={SAID}/>

            </Switch>
            
            <Route exact path="/forms/contacte" component={ContactUsBtn}/>
            <Route exact path="/forms/participates" component={ParticipatesBtn}/>
            <Route exact path="/fes-un-donatiu" component={CollaborateBtn}/>
            <Route exact path="/associat" component={AssociatBtn}/>
            <PopUp />
            <Footer />
        </Router>
    )
}



export default AppRouter;