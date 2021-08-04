const pool = require("../dataBase/db");

async function collaborateAdd (body) {
    const textQuery = `insert into collaborators (handler_input, name_and_surname, person_id, city, email, phone_number) 
    values ('${body.handlerInput}','${body.nameAndSurname}','${body.DNIorNIE}','${body.city}','${body.email}','${body.phoneNumber}')`;
    console.log(body);
    const res = await pool.query(textQuery);
    console.log(res);
};

async function contactAdd (body) {
    const textQuery = `insert into contacts (name, email, message) values ('${body.name}','${body.email}','${body.message}')`;
    console.log(body);
    const res = await pool.query(textQuery);
    console.log(res);
};

async function denunciasAdd (body) {
    const textQuery = `insert into denuncias_people (name, email, subject, message) values ('${body.name}','${body.email}', '${body.subject}','${body.message}')`
    console.log(body);
    const res = await pool.query(textQuery);
    console.log(res);
};

async function participatesAdd (request, response) {
    const textQuery = `insert into take_part (name_and_surname, person_id, city, email, phone_number, commentary) values ( email, phoneNumber) values ('${body.nameAndSurname}','${body.DNIorNIE}','${body.city}','${body.email}','${body.phoneNumber}','${body.message}')`;
    console.log(body);
    const res = await pool.query(textQuery);
    console.log(res);
};

module.exports = {collaborateAdd, contactAdd, denunciasAdd, participatesAdd}