import React from 'react';
import './Publicacions.css';
import { useState } from 'react';
import {useTransition, animated} from 'react-spring';
import logo from '../../../images/newspaper.svg'
const data1 = [
    {
        date: "may 25th 2020",
        image: "test.png",
        headline: "testing",
        paragrph: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
    },
    {
        date: "may 25th 2020",
        image: "test.png",
        headline: "testing",
        paragrph: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
    },
    {
        date: "may 25th 2020",
        image: "test.png",
        headline: "testing",
        paragrph: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
    },
    {
        date: "may 25th 2020",
        image: "test.png",
        headline: "testing",
        paragrph: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
    },
    {
        date: "may 25th 2020",
        image: "test.png",
        headline: "testing",
        paragrph: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
    },
    {
        date: "may 25th 2020",
        image: "test.png",
        headline: "testing",
        paragrph: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
    },
    {
        date: "may 25th 2020",
        image: "test.png",
        headline: "testing",
        paragrph: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
    },
    {
        date: "may 25th 2020",
        image: "test.png",
        headline: "testing",
        paragrph: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
    },
    {
        date: "may 25th 2020",
        image: "test.png",
        headline: "testing",
        paragrph: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
    },
    {
        date: "may 25th 2020",
        image: "test.png",
        headline: "testing",
        paragrph: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
    },
    {
        date: "may 25th 2020",
        image: "test.png",
        headline: "testing",
        paragrph: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
    },
    {
        date: "may 25th 2020",
        image: "test.png",
        headline: "testing",
        paragrph: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
    },
    {
        date: "may 25th 2020",
        image: "test.png",
        headline: "testing",
        paragrph: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
    },
    {
        date: "may 25th 2020",
        image: "test.png",
        headline: "testing",
        paragrph: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
    },
    {
        date: "may 25th 2020",
        image: "test.png",
        headline: "testing",
        paragrph: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
    }
]


const Publicacions = () => {
    let page = 1;
    let max = 10;
    const [items, SetItems] = useState([]);
    // const transition = useTransition(items, {

    // })
    
    return (
        <div className="publications">
        <div className="newsTitle">
            <img id="newsLogo" alt="newspaper" src={logo}/>
            <h1><strong>NOTICIES</strong></h1>
        </div>
        <div className="divider-line"/>
        <section className="publications-card-list">
            {data1.slice(0, 6).map((i)=>
            <article className="publications-card">
                <header className="publications-card-header">
                    <p>{i.date}</p>
                    <h2>{i.headline}</h2>
                    <p>{`${i.paragrph.substring(0, 95)}...`}</p>
                </header>
                <div className="publications-card-link">
                    <a href="#" className="publications-link-image" >
                    <img alt="a publication" src={`../${i.image}`}></img>
                    </a>
                    
                    <div>
                        <div className="publications-more-info">Do you want to see more?</div>
                        click here
                    </div>
                </div>
            </article>
            )}
        </section>
        <section className="publications-spreaded-cards">
            {data1.slice(6, data1.length).map((i)=>
            <>
            <article className="publications-spreaded-card">
                <header className="publications-card-header">
                    <p>{i.date}</p>
                    <h2>{i.headline}</h2>
                    <p>{`${i.paragrph.substring(0, 95)}...`}</p>
                </header>
                <div className="publications-card-link">
                    <a href="#" className="publications-link-image" >
                    <img alt="a publication" src={`../${i.image}`}></img>
                    </a>
                    
                    <div>
                        <div className="publications-more-info">Do you want to see more?</div>
                        click here
                    </div>
                </div>
            </article>
            </>
        )}
        </section>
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

export default Publicacions;