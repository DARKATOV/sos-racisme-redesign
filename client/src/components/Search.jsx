import React from 'react';
import { useParams } from 'react-router-dom';
// import './Publicacions.css';
import { useState, useEffect } from 'react';
// import logo from '../../../images/newspaper.svg'
import dinamicRequest  from "./request/dinamicRequest";

const Search = () => {
    
    const {keyWord} =useParams();
    const [data, setData] = useState(null);
 
    useEffect(() => {
        setData(null)
        dinamicRequest(`/search/${encodeURIComponent(keyWord)}`)
        .then(info => setData(info))
    }, [keyWord]);

    let page = 1;
    let max = 10;
    console.log(data)
    return (
        <div className="publications">
        <div className="newsTitle">
            {/* <img id="newsLogo" alt="newspaper" src={logo}/> */}
            {/* <h1><strong>NOTICIES</strong></h1> */}
        </div>
        <div className="divider-line"/>
        {data && data.length === 0 ? <h2>No hi ha resultats per a «{keyWord}».</h2> : null}
        {data? <>
        <section className="publications-spreaded-cards">
            {data.map((i)=>
            i.map((j)=>
                <>
            <article  className="publications-spreaded-card">
                <header className="publications-card-header">
                    <p>{j.fecha.substring(0, 10)}</p>
                    <h2>{j.headline.substring(0, 90)}...</h2>
                    <p>{`${j.paragraph.substring(0, 90)}...`}</p>
                </header>
                <div className="publications-card-link">
                    <a href="#" className="publications-link-image" >
                        {j.image? <img alt="a publication" src={`${j.image}`}></img> : <iframe title="video" src={j.video}> </iframe> }
                    
                    </a>
                    
                    <div>
                        <div className="publications-more-info">Do you want to see more?</div>
                        click here
                    </div>
                </div>
            </article>
            </>
            )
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



export default Search;


