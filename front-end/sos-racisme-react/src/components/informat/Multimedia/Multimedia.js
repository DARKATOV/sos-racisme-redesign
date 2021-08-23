import React, { useEffect, useState } from 'react';
import dinamicRequest  from "../../request/dinamicRequest";
import logo from '../../../images/digital-marketing.svg'


const Multimedia = () => {
    let [page, setPage] = useState(10)
    let url = `/information/multimedia/${page + 6}`
    const [data, setData] = useState(null);

    useEffect(() => {
        console.log(url)
        dinamicRequest(url)
        .then(info => setData(info))
    }, [url]);
    return (
        <div className="publications">
        <div className="newsTitle">
            <img id="newsLogo" alt="newspaper" src={logo}/>
            <h1><strong>MULTIMEDIA</strong></h1>
        </div>
        <div className="divider-line"/>
        {data? <>
            <h3 id="publications-braking-news">media recent</h3>
            <section className="publications-card-list">
            {data.slice(0, 5).map((i)=>
            <article className="publications-card">
                <header className="publications-card-header">
                    <p>{i.fecha.substring(0,10)}</p>
                    <h2>{i.headline.substring(0,45)}...</h2>
                    <p>{`${i.paragraph.substring(0, 95)}...`}</p>
                </header>
                    <iframe className="publication-image-card" title="video" src={`${i.video}`}></iframe>
            </article>
            )}
        </section>
        <div className="publications-black-bg">
        <h3><stron>media diverse</stron></h3>
        <section className="publications-spreaded-cards">
            {data.slice(page - 5, data.length).map((i)=>
            <>
            <article className="publications-spreaded-card">
                <header className="publications-card-header">
                    <p>{i.fecha.substring(0,10)}</p>
                    <h2>{i.headline.substring(0,45)}...</h2>
                    <p>{`${i.paragraph.substring(0, 95)}...`}</p>
                </header>
                    <iframe className="publication-image-card" title="video" src={`${i.video}`}></iframe>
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
    )
}

export default Multimedia;