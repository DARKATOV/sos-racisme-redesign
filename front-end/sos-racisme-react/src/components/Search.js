import React from 'react';
 import { useParams } from 'react-router';
const Search = ()=>{
    const {keyWord} =useParams();
    return(
        <>
        <h1>{`hello ${keyWord}`}</h1>
        </>
    )
}

export default Search;
