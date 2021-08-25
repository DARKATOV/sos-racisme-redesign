import React from 'react';
import logo from '../../../images/newspaper.svg'
import { useState, useEffect } from 'react';
import dinamicRequest  from "../../request/dinamicRequest";

const Noticies = () => {
    let [page, setPage] = useState(10)
    let url = `/information/news/${page + 6}`
    const [data, setData] = useState(null);
 
    useEffect(() => {
        console.log(url)
        dinamicRequest(url)
        .then(info => setData(info))
        .cath(error => console.error(error))
    }, [url]);
    return (
        <>
        <div className="publications">
        <div className="newsTitle">
            <img id="newsLogo" alt="newspaper" src={logo}/>
            <h1><strong>NOTICIES</strong></h1>
        </div>
        <div className="divider-line"/>
        {data? <>
            <h3 id="publications-braking-news">notícies d'última hora</h3>
            <section className="publications-card-list">
            {data.slice(0, 5).map((i)=>
            <article className="publications-card">
                <header className="publications-card-header">
                    <p>{i.fecha.substring(0,10)}</p>
                    <h2>{i.headline.substring(0,45)}...</h2>
                    <p>{`${i.paragraph.substring(0, 95)}...`}</p>
                </header>
                <div className="publications-card-link">
                    {/* <div className="publications-link-image" > */}
                    <img className="publication-image-card" alt="a publication" src={`${i.image}`}></img>
                </div>
            </article>
            )}
        </section>
        <div className="publications-black-bg">
        <h3><stron>notícies diverses</stron></h3>
        <section className="publications-spreaded-cards">
            {data.slice(page - 5 , data.length).map((i)=>
            <>
            <article className="publications-spreaded-card">
                <header className="publications-card-header">
                    <p>{i.fecha.substring(0,10)}</p>
                    <h2>{i.headline.substring(0,45)}...</h2>
                    <p>{`${i.paragraph.substring(0, 95)}...`}</p>
                </header>
                <div className="publications-card-link">
                    <img className="publication-image-card" alt="a publication" src={`${i.image}`}></img>
                </div>
            </article>
            </>
        )}
        </section>
        </div>
       
        
        <div className="publications-next-before-page">
        {page === 10? '': <i className="fas fa-backward" onClick={(()=>{
            document.querySelector(".publications-spreaded-cards").scrollIntoView();
            setPage(page - 10)
        })}></i>}
        {data.length <= page + 5   ? '':<i class="fas fa-forward" onClick={()=>{
            document.querySelector(".publications-spreaded-cards").scrollIntoView();
            setPage(page + 10)
            
        }}></i> }
        <script  src="https://kit.fontawesome.com/yourcode.js" crossorigin="anonymous"></script>
        </div>
        </>:<h2>cargando...</h2>}
        
        </div>
        </>
    )
}

export default Noticies;
