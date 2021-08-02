const pool = require("../dataBase/dbForms");

async function contactAdd (body) {
    const textQuery = `insert into contact_people (name, email, message) values ('${body.name}','${body.email}','${body.message}')`;
    console.log(body);
    const res = await pool.query(textQuery);
    console.log(res);
};

module.exports = {contactAdd}