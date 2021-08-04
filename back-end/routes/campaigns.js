const { request, response } = require('express');
const express = require('express');
const router = express.Router();
const pool = require('../dataBase/db');

router.get('/', (request, response)=>{
    response.send("working");
});



router.get('/', (request, response)=>{

});
module.exports = router;