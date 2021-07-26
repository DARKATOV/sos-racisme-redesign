import React from 'react';
import './css/Header.css';
import SAID from './pages/SAID';
import Subscriute from './pages/Subscriute';

import {
  BrowserRouter as Router,
  Switch,
  Route,
  Link
} from "react-router-dom";


const Header = () => {
    return (
      <Router>
        <div className="header1">
        <img id="logo" alt="sos-logo" src="http://www.sosracisme.org/wp-content/uploads/2021/01/sin-mano_negro-transparente.png" ></img>
            <div className="nav-btn-container">
            <Link to="/said">
              <button className="SAID-btn">SERVEI D’ATENCIÓ I DENÚNCIA (SAID)</button> 
            </Link>
            <Link to="/Subscriute"> 
              <button className="">Subscriu-te</button>
              </Link> 
            </div>
        </div>

  <Switch>
    <Route exact path="/said" component={SAID}/>
    <Route exact path="/Subscriute" component={Subscriute}/>
 </Switch>
        </Router>
        )
}
export default Header;

