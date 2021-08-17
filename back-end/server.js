const express = require('express');
const app = express();
const {Pool} = require('pg');
const information = require('./routes/information');
const forms = require('./routes/forms');
const search = require('./routes/Search');
const campaigns = require('./routes/campaigns');
const cors = require('cors');
const corsOptions = {
    origin: "http://localhost:3000"
  };
  app.use(cors(corsOptions));

app.use(express.json());

app.get('/', (req, res) => {
    res.send('this is home, good luck to us')
});

app.use("/information", information); /*middle ware*/

app.use("/forms", forms); /*middle ware*/

app.use('/campaings', campaigns);

app.use('/search', search);


app.listen(4000, () => console.log("Server is up and running :D"))


