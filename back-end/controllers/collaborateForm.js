const pool = require("../dataBase/dbForms");

async function collaborateAdd (body) {
    const textQuery = `insert into collaborated_peoples (handlerInput, nameAndSurname, DNIorNIE, city, email, phoneNumber) values ('${body.handlerInput}','${body.nameAndSurname}','${body.DNIorNIE}','${body.city}','${body.email}','${body.phoneNumber}')`
    console.log(body);
    const res = await pool.query(textQuery);
    console.log(res);
    pool.end();
};


module.exports = {collaborateAdd}