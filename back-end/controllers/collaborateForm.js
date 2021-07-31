function collaborateAdd (request, response) {
    pool.query('select * from noticias order by fecha limit 10', (error, result)=>{
        if(error){
            response.status(500)
        }
        response.json(result.rows);
    });
}

module.exports = {collaborateAdd}