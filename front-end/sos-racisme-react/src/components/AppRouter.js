import React from 'react';

import Home from './pages/Home'
import Racisme from './pages/Racisme';
import Quisom from './pages/Quisom'
import Quefem from './pages/Quefem';
import Informat from './pages/Informat';
import Actua from './pages/Actua';
import Contacte from './pages/Contacte';

import {
    BrowserRouter as Router,
    Switch,
    Route,
    // Link
  } from "react-router-dom";
import NavbarComp from './NavbarComp';
import Footer from './Footer'

const AppRouter = () => {
    return (
        <Router>
            <NavbarComp />
            
            <Switch>
            <Route exact path="/" component={Home}/>
            <Route exact path="/racisme" component={Racisme}/>
            <Route exact path="/Quisom" component={Quisom}/>
            <Route exact path="/que-fem" component={Quefem}/>
            <Route exact path="/informat" component={Informat}/>
            <Route exact path="/actua" component={Actua}/>
            <Route exact path="/contacte" component={Contacte}/>
            </Switch>
            <Footer />
        </Router>
    )
}



export default AppRouter;