const express = require('express');
const pool = require("../db");
const router = express.Router();
const collaborateBackUp = require("./formsBackups/collaborateRoute");
const contactBackUp = require("./formsBackups/contactRoute");
const denunciasBackUp = require("./formsBackups/denunciasRoute");
const participatesBackUp = require("./formsBackups/participatesRoute");

router.use(express.json());   /*middle ware*/

router.post("/form/collaborate", (req,res) => {

    console.log(`Answer safe. Request number ${newId}`)

    if () {
        res.status(409).send(false);
    } else {
        res.status(200).send(true);
    }
});

router.post("/form/contact", (req,res) => {
    
    console.log(`Answer safe. Request number ${newId}`)

    if ( ) {
        res.status(409).send(false);
    } else {
        res.status(200).send(true);
    }
});

router.post("/form/denuncias", (req,res) => {
    
    console.log(`Answer safe. Request number ${newId}`)

    if ( ) {
        res.status(409).send(false);
    } else {
        res.status(200).send(true);
    }
});

router.post("/form/participates", (req,res) => {
    
    console.log(`Answer safe. Request number ${newId}`)

    if ( ) {
        res.status(409).send(false);
    } else {
        res.status(200).send(true);
    }
});
