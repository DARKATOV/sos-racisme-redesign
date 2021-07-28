//asking for express as a dependece
require('dotenv').config();
const express = require('express');
const app = express();
const {Pool} = require('pg');
// app.use(express.urlencoded({extended: true}));
const informartion = require('./routes/information')

export const pool = new Pool({
    user: process.env.PGUSER,
    host: process.env.PGHOST,
    database: process.env.PGDATABASE,
    password: process.env.PGPASSWORD,
    port: process.env.PGPORT
});

app.use(express.json());


app.get('/', (req, res) => {
    res.send('this is home, good luck to us')
});


app.use("/information", informartion);


app.listen(3000, () => console.log("Server is up and running"))

