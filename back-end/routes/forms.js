const express = require('express');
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
        res.status(200).send("ok");
    }else{
        res.status(400).send("fail");
    }
});

router.post("/contacte", (req,res) => {
    let data = req.body;
    if(contactForm.contactAdd(data)){
        res.status(200).send("ok");
    }else{
        res.status(400).send("fail");
    }
});

router.use(express.json());

router.post("/denuncias", (req,res) => {
    let data = req.body;
    if(denunciasForm.denunciasAdd(data)){
        res.status(200).send("ok");
    }else{
        res.status(400).send("fail");
    }
});

router.post("/participates", (req,res) => {
    let data = req.body;
    if(participatesForm.participatesAdd(data)){
        res.status(200).send("ok");
    }else{
        res.status(400).send("fail");
    }
});

module.exports = router;