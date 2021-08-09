import React from 'react';

import Home from './pages/Home'
import Racisme from './pages/Racisme';
import Quisom from './pages/Quisom'
import Quefem from './pages/Quefem';
import Noticies from './pages/Noticies';
import Participa from './pages/Participa';
import Contacte from './pages/Contacte';
import Vision from './pages/Vision';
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
import Historia from './pages/Historia';
import Transparencia from './pages/Transparencia';
import PerfilRacial from './pages/PerfilRacial';
import Odi from './pages/Odi';
import Aixoesracisme from './pages/Aixoesracisme';
import Formacio from './pages/Formacio';
import Agenda from './pages/Agenda';
import InfanciaMigrant from './pages/InfanciaMigrant';
import Posicionaments from './pages/Posicionaments';
import Reflexions from './pages/Reflexions';
import Publicacions from './pages/Publicacions';
import Informes from './pages/Informes';
import Memories from './pages/Memories';
import Relats from './pages/Relats';
import AltresPublicacions from './pages/AltresPublicacions';
import Multimedia from './pages/Multimedia';
import Butlleti from './pages/Butlleti';
import Associat from './pages/Associat';
import Collabora from './pages/Collabora';
import SAID from './pages/SAID';
import AssociatBtn from './Associa´t Modal/AssociatBtn';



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