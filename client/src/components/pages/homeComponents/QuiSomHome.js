import './quiSomHome.css';
import {
  Link
} from "react-router-dom";

const QuiSomHome = () => {

  return (
    <div>
      <div className="qui-som-home-sec">
        <div className="quisom-icon">
        <i className="fas fa-user-friends"></i>
        </div>
        <h1 className="tittle">QUI SOM</h1>
        <p>Som una entitat formada per persones que defensem els Drets Humans des de l’acció antiracista.<br></br>
          Treballem per eradicar la discriminació racista en totes les seves manifestacions i tots els àmbits de la societat, <br></br>atenent a les persones, canviant consciències i incidint políticament.</p>
        <div className="read-more-container">
          <Link to="/que-es-sos-racism" className="react-r-link"><p>Veure més</p></Link>
        </div>

      </div>

      <div className="divider-line"></div>
    </div>
  )
}

export default QuiSomHome;