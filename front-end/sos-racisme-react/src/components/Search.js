import React from 'react';
 import { useParams } from 'react-router';
 import { useState } from 'react';

const Search = async ()=>{
    // const {keyWord} =useParams();
    // const response = await fetch(`http://localhost:4000/search/${keyWord}`);
    //     const dataP = await response.json();
    // // const dataP = async ()=>{
    // //     return dataPromise;
    // //   }
    // const [data1, setData] = useState([])
    
    // dataP.then((valor)=>{
    //     setData(valor)
    //     console.log(data1)
    // })
    // return(
    //     <>
    //     <section className="publications-spreaded-cards">
    //         {data1.length > 0? <>{data1.slice(6, data1.length).map((i)=>
    //         <>
    //         <article className="publications-spreaded-card">
    //             <header className="publications-card-header">
    //                 <p>{i.date}</p>
    //                 <h2>{i.headline}</h2>
    //                 <p>{`${i.paragrph.substring(0, 95)}...`}</p>
    //             </header>
    //             <div className="publications-card-link">
    //                 <a href="#" className="publications-link-image" >
    //                 <img alt="a publication" src={`../${i.image}`}></img>
    //                 </a>
                    
    //                 <div>
    //                     <div className="publications-more-info">Do you want to see more?</div>
    //                     click here
    //                 </div>
    //             </div>
    //         </article>
    //         </>
    //     )} </> : <h2>no information found</h2>}
            
    //     </section>
    //     </>
    // )
    return(
        <h1>Search</h1>
    )
}

export default Search;
