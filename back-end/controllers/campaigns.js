const express = require('express');
const pool = require('../dataBase/db');

// const get_mixed_items = async (request, response) => {
//     const tables = [
//       "info_reports",
//       "info_other_publications",
//       "info_memories",
//       "info_real_stories",
//     ];
//     const publications = [];
//     for (let i = 0; i < tables.length; i++) {
//       let data = (
//         await pool.query(`select * from ${tables[i]} order by fecha desc limit 3`)
//       ).rows;
//       if (!data) {
//         response.sendStatus(500);
//       }
//       publications.push(data);
//     }
//     response.json(publications);
//   };

  module.exports = {get_mixed_items}