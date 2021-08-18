import React from 'react';
import './Multimedia.css';
import { useState } from 'react';
import {useTransition, animated} from 'react-spring';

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
    }
]

const Multimedia = () => {
    const [items, setItems]=useState(false);

    const transition = useTransition(items, {
        from:{x: -700, y: 800, opacity: 0},
        enter: item =>  (next) => (
           next({x: 0, y: 0, opacity: 1, delay: item.delay})
        ),
        leave:{x: 100, y: 800, opacity: 0},
    })


    return (
        <div className="publications">
        <h1>Publicacions</h1>
        <button onClick={()=>{
            setItems(v => !v)
        }}>
            {items? 'un-mount':'mount'}
        </button>
<section className="publications-card-list">
            {data1.map((i)=>
            transition((style, item)=>
                item ? <animated.div style={style}>
            <article className="publications-card">
                <header className="publications-card-header">
                    <p>{i.date}</p>
                    <h2>{i.headline}</h2>
                    <p>{`${i.paragrph.substring(0, 95)}...`}</p>
                </header>
                <div className="publications-card-author">
                    <a href="#" className="publications-author-avatar" >
                    <img alt="a publication" src={`../${i.image}`}></img>
                    </a>
                    <svg className="publications-half-circle" 
                    viewBox="0 0 106 57">
                        <path d="M102 4c0 27.1-21.9 49-49 49S4 31.1 4 4"></path>
                    </svg>
                    <div className="publications-author-name">
                        <div className="publications-name-prefix">Author</div>
                        click here
                    </div>
                </div>
            </article>
            </animated.div> : '')
            )}
        </section>
                    
                

        
        </div>
    )
}

export default Multimedia;