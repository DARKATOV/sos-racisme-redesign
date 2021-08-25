const pool = require("../dataBase/db");
const express = require("express");

const get_item = (request, response) => {
  const table = request.url.slice(1, request.url.indexOf("?id="));
  const id = parseInt(request.query.id);
  if (id && id > 0) {
    pool.query(
      `select * from ${table} where id = ${id}`,
      (error, result) => {
        if (error) {
          response.sendStatus(500);
        } else {
          if (result.rows.length > 0) {
            response.json(result.rows);
          } else {
            response.sendStatus(404);
          }
        }
      }
    );
  } else {
    response.sendStatus(400);
  }
};

const get_items = (request, response) => {
  const amount = parseInt(request.params.amount);
  const table = request.url.slice(1, request.url.indexOf(`/${amount}`));
  console.log("lo voy a intentar c;");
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

const get_mixed_items = async (request, response) => {
  const tables = [
    "info_reports",
    "info_other_publications",
    "info_memories",
    "info_real_stories",
  ];
  const publications = [];
  for (let i = 0; i < tables.length; i++) {
    let data = (
      await pool.query(`select * from ${tables[i]} order by fecha desc limit 3`)
    ).rows;
    if (!data) {
      response.sendStatus(500);
    }
    publications.push(data);
  }
  response.json(publications);
};

module.exports = { get_item, get_items, get_mixed_items };
