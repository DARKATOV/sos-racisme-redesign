const pool = require("../dataBase/dbForms");

async function denunciasAdd (body) {
    const textQuery = `insert into denuncias_people (name, email, message) values ('${body.name}','${body.email}','${body.message}')`
    console.log(body);
    const res = await pool.query(textQuery);
    console.log(res);
};

module.exports = {denunciasAdd}