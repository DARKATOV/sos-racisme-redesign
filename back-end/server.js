//asking for express as a dependece
require('dotenv').config();
const express = require('express');
const app = express();
const {Pool} = require('pg');
const contactResponses = require("./formResponses/contactResponses");
const denunciasResponses = require("./formResponses/denunciasResponses");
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


app.use("/information", informartion); /*middle ware*/


app.listen(3000, () => console.log("Server is up and running"))


app.use(express.json());   /*middle ware*/

app.post("/contact", (request,response) => {
    const newUser = req.body;
    console.log(req.body); 
    let newId = contactResponses.length;
    newUser.id = newId;
    console.log(`ID asigned : ${newId}`);
    contactResponses.push(newUser);
    response.send(users);
});

app.post("/denuncia", (req,res) => {
    const newUser = req.body;
    console.log(req.body); 
    let newId = denunciasResponses.length;
    newUser.id = newId;
    console.log(`ID asigned : ${newId}`);    
    denunciasResponses.push(newUser);
    response.send(users);
});


