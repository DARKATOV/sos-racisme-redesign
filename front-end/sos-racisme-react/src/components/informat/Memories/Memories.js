import React from 'react';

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
const Memories = () => {
    return (
        <div className="publications">
        <h1>Publicacions</h1>
        <section className="publications-card-list">
            {data1.map((i)=>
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
            )}
        </section>
        </div>
    )
}

export default Memories;