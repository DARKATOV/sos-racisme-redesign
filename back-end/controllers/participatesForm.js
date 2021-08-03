const pool = require("../dataBase/dbForms");

async function participatesAdd (request, response) {
    const textQuery = `insert into participates_people (nameAndSurname, DNIorNIE, city, email, phoneNumber,commentary) values ( email, phoneNumber) values ('${body.nameAndSurname}','${body.DNIorNIE}','${body.city}','${body.email}','${body.phoneNumber}','${body.message}')`;
    console.log(body);
    const res = await pool.query(textQuery);
    console.log(res);
};

module.exports = {participatesAdd}

