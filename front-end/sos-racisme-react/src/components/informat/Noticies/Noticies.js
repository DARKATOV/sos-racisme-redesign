import React from 'react';
// import './Publicacions.css';
import logo from '../../../images/newspaper.svg'
import { useState, useEffect } from 'react';
import dinamicRequest  from "../../request/dinamicRequest";

const Noticies = () => {
    const url = "/information/news/16"
    const [data, setData] = useState(null);
 
    useEffect(() => {
        dinamicRequest(url)
        .then(info => setData(info))
    }, []);

    let page = 1;
    let max = 10;
    console.log(data)
    return (
        <div className="publications">
        <div className="newsTitle">
            <img id="newsLogo" alt="newspaper" src={logo}/>
            <h1><strong>NOTICIES</strong></h1>
        </div>
        <div className="divider-line"/>
        {data? <>
            <section className="publications-card-list">
            {data.slice(0, 5).map((i)=>
            <article className="publications-card">
                <header className="publications-card-header">
                    <p>{i.fecha.substring(0,10)}</p>
                    <h2>{i.headline.substring(0,45)}...</h2>
                    <p>{`${i.paragraph.substring(0, 95)}...`}</p>
                </header>
                <div className="publications-card-link">
                    <div className="publications-link-image" >
                    <img alt="a publication" src={`${i.image}`}></img>
                    </div>
                    
                    <div>
                        <div className="publications-more-info">Do you want to see more?</div>
                        click here
                    </div>
                </div>
            </article>
            )}
        </section>
        <section className="publications-spreaded-cards">
            {data.slice(5, data.length).map((i)=>
            <>
            <article className="publications-spreaded-card">
                <header className="publications-card-header">
                    <p>{i.fecha.substring(0,10)}</p>
                    <h2>{i.headline.substring(0,45)}...</h2>
                    <p>{`${i.paragraph.substring(0, 95)}...`}</p>
                </header>
                <div className="publications-card-link">
                    <div href="#" className="publications-link-image" >
                    <img alt="a publication" src={`${i.image}`}></img>
                    </div>
                    
                    <div>
                        <div className="publications-more-info">Do you want to see more?</div>
                        click here
                    </div>
                </div>
            </article>
            </>
        )}
        </section>
        </>:<h2>cargando...</h2>}
        
        <div className="publications-next-before-page">
        {page === 2? '': <button onClick={(()=>{
            document.querySelector(".publications-spreaded-cards").scrollIntoView();
        })}>before</button>}
        {page === max? '':<button onClick={()=>{
            document.querySelector(".publications-spreaded-cards").scrollIntoView();
        }}>next</button> }
        </div>
        
        </div>
    )
}

export default Noticies;