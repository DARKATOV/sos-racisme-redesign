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

const get_items = (request, response) => {
    const amount = parseInt(request.params.amount);
    const table = request.url.slice(1, request.url.indexOf(`/${amount}`));
    if (amount && amount > 0) {
      pool.query(
        `select * from ${table} order by fecha desc limit ${amount}`,
        (error, result) => {
          if (error) {
            response.sendStatus(500);
          } else {
              if(result.rows.length > 0){
                  response.json(result.rows);
              }else{
                  response.sendStatus(404);
              }
          }
        }
      );
    } else {
      response.sendStatus(400);
    }
  };

module.exports = {collaborateAdd, contactAdd, denunciasAdd, participatesAdd, get_items}