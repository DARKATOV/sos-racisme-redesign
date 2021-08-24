const express = require('express');
const pool = require('../dataBase/db');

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
  module.exports = {get_item, get_items}