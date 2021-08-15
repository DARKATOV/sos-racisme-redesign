import React, { useState } from 'react';
const data1 = [
    {
        image: "test.png",
        headline: "testing",
        paragrph: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
    }
]

const Noticies = () => {
    const [data, setData]=useState([]);
    fetch(`http://localhost:4000/information/news/10`)
    .then(response => response.json())
    .then(info => setData(info))
    return (
        <>
        <h1>Noticies</h1>
        <article>
            <img src={"./" + data1[0].image} ></img>
            <h3></h3>
            <p>
            </p>
        </article>
        </>
    )
}

export default Noticies;