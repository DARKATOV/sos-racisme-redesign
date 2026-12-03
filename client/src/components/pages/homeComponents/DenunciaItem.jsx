import React from 'react';
import { Link } from 'react-router-dom';
import './denuncia.css'

const DenunciaItem = () => {
    return (
        <div className="denuncia-div">
            <div className="denuncia-content">
            <h2>Vols denunciar una agressió o discriminació racista?</h2>
            <Link to="/forms/said">
            <button>
                <h1><i className="fas fa-bullhorn"></i> Contacta amb el SAiD!</h1>
            </button>
            </Link>
            
                
            </div>
            
        </div>
    )
}

export default DenunciaItem;