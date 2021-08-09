import React from 'react';
import './css/Header.css';
// import SAID from './pages/SAID';
// import Subscriute from './pages/Subscriute';
import logo from '../racisme-logo-EDIT.png'

import {
  // BrowserRouter as Router,
  // Switch,
  // Route,
  Link
} from "react-router-dom";


const Header = () => {
    return (
      
        <div className="header1">
        <Link to="/"><img id="logo" alt="sos-logo"  src={logo} ></img></Link> 
            <div className="nav-btn-container">
              <Link to="/forms/said">
              <button className="SAID-btn">SERVEI D’ATENCIÓ I DENÚNCIA (SAID)</button> 
              </Link>
              {/* <Link to="/said">
              <button className="">Subscriu-te</button>
              </Link> */}
              
              
            </div>
        </div>

        
        )
}
export default Header;

