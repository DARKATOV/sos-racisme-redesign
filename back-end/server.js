const express = require('express');
const app = express();
// app.use(express.urlencoded({extended: true}));
const informationRoutes = require('./routes/information');


app.use(express.json());


app.get('/', (req, res) => {
    res.send('this is home, good luck to us')
});


app.use('/information', informationRoutes);


app.listen(3000, () => console.log("Server is up and running"))

