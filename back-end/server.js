const express = require('express');
const app = express();
const {Pool} = require('pg');
const informartion = require('./routes/information');
const formularios = require('./routes/formularios');

app.use(express.json());

app.get('/', (req, res) => {
    res.send('this is home, good luck to us')
});

app.use("/information", informartion); /*middle ware*/


app.listen(3000, () => console.log("Server is up and running :D"))


