//asking for express as a dependece
require('dotenv').config();
const express = require('express');
const app = express();
const {Pool} = require('pg');
const collaborateBackUp = require("./formsBackups/collaborateRoute");
const contactBackUp = require("./formsBackups/contactRoute");
const denunciasBackUp = require("./formsBackups/denunciasRoute");
const participatesBackUp = require("./formsBackups/participatesRoute");
const informartion = require('./routes/information');

const pool = new Pool({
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

app.use(express.json());   /*middle ware*/

app.post("/form/collaborate", (req,res) => {
    const newanswer = req.body;
    console.log(req.body); 
    let newId = collaborateBackUp.length;
    newanswer.id = newId;
    console.log(`Answer safe. Request number ${newId}`);
    collaborateBackUp.push(newUser);
    if ( collaborateBackUp.length <= newId) {
        res.status(409).send(false);
    } else {
        res.status(200).send(true);
    }
});

app.post("/form/contact", (req,res) => {
    const newanswer = req.body;
    console.log(req.body); 
    let newId = contactBackUp.length;
    newanswer.id = newId;
    console.log(`Answer safe. Request number ${newId}`);
    contactBackUp.push(newUser);
    if ( contactBackUp.length <= newId) {
        res.status(409).send(false);
    } else {
        res.status(200).send(true);
    }
});

app.post("/form/denuncias", (req,res) => {
    const newanswer = req.body;
    console.log(req.body); 
    let newId = denunciasBackUp.length;
    newanswer.id = newId;
    console.log(`Answer safe. Request number ${newId}`);
    denunciasBackUp.push(newUser);
    if ( denunciasBackUp.length <= newId) {
        res.status(409).send(false);
    } else {
        res.status(200).send(true);
    }
});

app.post("/form/participates", (req,res) => {
    const newanswer = req.body;
    console.log(req.body); 
    let newId = participatesBackUp.length;
    newanswer.id = newId;
    console.log(`Answer safe. Request number ${newId}`);
    participatesBackUp.push(newUser);
    if ( participatesBackUp.length <= newId) {
        res.status(409).send(false);
    } else {
        res.status(200).send(true);
    }
});

app.listen(3000, () => console.log("Server is up and running"))


