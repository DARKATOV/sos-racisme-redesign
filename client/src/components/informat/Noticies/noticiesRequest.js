

const data = ()=>{
    fetch(`http://localhost:4000/information/news/10`)
    .then(response => response.json())
}

export default data;