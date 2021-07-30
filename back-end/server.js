const express = require('express');
const app = express();
const {Pool} = require('pg');
const information = require('./routes/information');
const forms = require('./routes/forms');

app.use(express.json());

app.get('/', (req, res) => {
    res.send('this is home, good luck to us')
});

app.use("/information", information); /*middle ware*/

app.use("/forms", forms); /*middle ware*/


app.listen(3000, () => console.log("Server is up and running :D"))


