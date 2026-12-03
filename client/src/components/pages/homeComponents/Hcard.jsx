import React from 'react';
import './relats.css'


const Hcard = (props) => {
    return (
        <div className="card">
        <img src={props.imgUrl} className="card-img-top" alt="card"/>
        <div className="card-body">
          <h3>{props.tittle}</h3>
          <p>{props.text}</p>
        </div>
      </div>
    )
}
export default Hcard;