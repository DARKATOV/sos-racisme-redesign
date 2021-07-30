const express = require('express');
const pool = require("../db");
const router = express.Router();
const collaborateForm = require("../controllers/collaborateForm");
const contactForm = require("../controllers/contactForm");
const denunciasForm = require("../controllers/denunciasForm");
const participatesForm = require("../controllers/participatesForm");

router.use(express.json());   /*middle ware*/

router.post("/form/collaborate", (req,res) => {
    let data = request.body;
    console.log(data);
    res.status(200).send("ok");
});

// router.post("/form/contact", (req,res) => {
    
//     console.log(`Answer safe.`)

//     if ( ) {
//         res.status(409).send(false);
//     } else {
//         res.status(200).send(true);
//     }
// });

// router.post("/form/denuncias", (req,res) => {
    
//     console.log(`Answer safe.`)

//     if ( ) {
//         res.status(409).send(false);
//     } else {
//         res.status(200).send(true);
//     }
// });

// router.post("/form/participates", (req,res) => {
    
//     console.log(`Answer safe.`)

//     if ( ) {
//         res.status(409).send(false);
//     } else {
//         res.status(200).send(true);
//     }
// });

module.exports = router;