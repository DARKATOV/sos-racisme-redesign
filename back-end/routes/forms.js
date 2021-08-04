const express = require('express');
const router = express.Router();
const formsCtr = require('../controllers/forms');

router.get('/', (req, res)=>{
    res.send("ok");
});

router.use(express.json());   /*middle ware*/

router.post("/collaborate", (req,res) => {
    let data = req.body;
    if(formsCtr.collaborateAdd(data)){
        res.status(200).send("ok");
    }else{
        res.status(400).send("fail");
    }
});

router.post("/contact", (req,res) => {
    let data = req.body;
    if(formsCtr.contactAdd(data)){
        res.status(200).send("ok");
    }else{
        res.status(400).send("fail");
    }
});

router.use(express.json());

router.post("/denuncias", (req,res) => {
    let data = req.body;
    if(formsCtr.denunciasAdd(data)){
        res.status(200).send("ok");
    }else{
        res.status(400).send("fail");
    }
});

router.post("/participates", (req,res) => {
    let data = req.body;
    if(formsCtr.participatesAdd(data)){
        res.status(200).send("ok");
    }else{
        res.status(400).send("fail");
    }
});

router.get('/homepage_slide/:amount', formsCtr.get_items);

module.exports = router;