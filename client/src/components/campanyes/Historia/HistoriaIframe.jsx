import React from 'react';
import './historiaIframe.css';


const HistoriaIframe = () => {

    return (
        <>
      <div className="informes-map1">
        <div className="informes-map2">
          <iframe
          title="history map"
            className="informes-map"
            frameBorder="0"
            src="https://view.genial.ly/60f020003473da0ddb8afa66"
            type="text/html"
            allowscriptaccess="always"
            allowFullScreen={true}
            scrolling="yes"
            allownetworking="all"
          ></iframe>
        </div>
      </div>
    </>
    )
} 

export default HistoriaIframe;