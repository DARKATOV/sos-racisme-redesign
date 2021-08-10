const pool = require("../dataBase/db");

async function collaborateAdd (body) {
    const textQuery = `insert into collaborators (handler_input, name_and_surname, person_id, city, email, phone_number) 
    values ('${body.handlerInput}','${body.nameAndSurname}','${body.DNIorNIE}','${body.city}','${body.email}','${body.phoneNumber}')`;
    const res = await pool.query(textQuery);
};

async function contactAdd (body) {
    const textQuery = `insert into contacts (name, email, message) values ('${body.name}','${body.email}','${body.message}')`;
    const res = await pool.query(textQuery);
};

async function denunciasAdd (body) {
    const textQuery = `insert into denunciations (name, email, subject, message) values ('${body.name}','${body.email}', '${body.subject}','${body.message}')`
    const res = await pool.query(textQuery);
};

async function participatesAdd (body) {
    const textQuery = `insert into take_part (name_and_surname, person_id, city, email, phone_number, commentary)  values ('${body.nameAndSurname}','${body.DNIorNIE}','${body.city}','${body.email}','${body.phoneNumber}','${body.message}')`;
    const res = await pool.query(textQuery);
};

async function boletinAdd(body){
  const textQuery = `insert into newsletter (name_and_surname, email, confirmation) values('${body.name}', '${body.email}', ${body.confirmation})`
  const res = await pool.query(textQuery).catch(e => console.log(e));
}

async function asociateAdd(body){
  const textQuery = `insert into associate (name_and_surname, person_id, email, city, phone_number, radio_input, bank_name, iban) values('${body.nameAndSurname}', '${body.DNIorNIE}', '${body.email}', '${body.city}', '${body.phoneNumber}', ${body.radioInput}, '${body.bankName}', '${body.IBAN}')`;
  const res = await pool.query(textQuery);
}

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

module.exports = {collaborateAdd, contactAdd, denunciasAdd, participatesAdd, boletinAdd, asociateAdd, get_items}