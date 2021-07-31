const pool = require("../dataBase/dbForms");

function contactAdd (body) {
    console.log(body);
    pool.query(`insert into collaborated_peoples (handlerInput, nameAndSurname, DNIorNIE, city, email, phoneNumber) values ('${body.handlerInput}','${body.nameAndSurname}','${body.DNIorNIE}','${body.city}','${body.email}','${body.phoneNumber}'`);
    };

module.exports = {contactAdd}