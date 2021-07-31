const express = require('express');
const { memoryStorage } = require('multer');
const poolForms = require("../dataBase/dbForms");
const router = express.Router();
const collaborateForm = require("../controllers/collaborateForm");
const contactForm = require("../controllers/contactForm");
const denunciasForm = require("../controllers/denunciasForm");
const participatesForm = require("../controllers/participatesForm");

router.get('/', (req, res)=>{
    res.send("ok");
});

router.use(express.json());   /*middle ware*/

router.post("/collaborate", (req,res) => {
    let data = req.body;
    if(collaborateForm.collaborateAdd(data)){
        res.status(200).send("okok");
    }else{
        res.status(200).send("okok");
    }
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