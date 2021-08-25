require('dotenv').config();
const {Pool}= require('pg');
//console.log("your app is running in", process.env.NODE_ENV)

const pool = new Pool({
     connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

pool.query(
    `select * from news `,
    (error, result) => {
      if (error) {

      } else {
        if (result.rows.length > 0) {
          console.log(result.rows)
        } else {
        }
      }
    }
  );
//pool.query('SELECT 1 + 1 AS solution', (error, results, fields) => {
//  if (error) throw error;
//  console.log('The solution is: ', results[0].solution);
//});

//user: process.env.PGUSER,
//host: process.env.PGHOST,
//    database: process.env.PGDATABASE,
//    password: process.env.PGPASSWORD,
//    port: process.env.PGPORT
module.exports = pool;
