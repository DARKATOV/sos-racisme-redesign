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

router.post("/contacte", (req,res) => {
    let data = req.body;
    if(formsCtr.contactAdd(data)){
        res.status(200).send("ok");
    }else{
        res.status(400).send("fail");
    }
});

router.post("/said", (req,res) => {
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

router.post("/boletin", (request, response)=>{
    let data = request.body;
    if(formsCtr.boletinAdd(data)){
        response.status(200).send("ok");
    }else{
        response.status(400).send("fail");
    }
});


router.post("/asociate", (request, response)=>{
    let data = request.body;
    if(formsCtr.asociateAdd(data)){
        response.status(200).send("ok");
    }else{
        response.status(400).send("fail");
    }
});

// //boletin
// name: "",
// email: "",
// confirmation: "true or false"

//asociate
// nameAndSurname: "",
//     DNIorNIE: "",
//     email: "",
//     city: "",
//     phoneNumber: "",
//     radioInput: "double",
//     bankName: "",
//     IBAN: ""


router.get('/homepage_slide/:amount', formsCtr.get_items);

module.exports = router;