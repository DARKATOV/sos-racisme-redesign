const { Pool } = require("pg");

const participatesAdd = (request, response)=>{
    Pool.query('select * from noticias order by fecha limit 10', (error, result)=>{
        if(error){
            response.status(500)
        }
        response.json(result.rows);
    });
}

module.exports = {participatesAdd}