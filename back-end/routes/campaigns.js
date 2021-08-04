const express = require('express');
const router = express.Router();
const pool = require('../dataBase/db');

router.get('/', (request, response)=>{
    response.send("working");
});
module.exports = router;