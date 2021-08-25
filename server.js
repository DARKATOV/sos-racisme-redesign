const express = require('express');
const path = require('path');
const app = express();
const {Pool} = require('pg');
const information = require('./routes/information');
const forms = require('./routes/forms');
const search = require('./routes/Search');
const campaigns = require('./routes/campaigns');
const cors = require('cors');

const whitelist = ['http://localhost:3000', 'http://localhost:8080', 'https://sos-racisme-app.herokuapp.com/', 'http://localhost:4000', 'http://localhost:5000', 'http://localhost:3000']

const corsOptions = {
  origin: function (origin, callback) {
    console.log("** Origin of request " + origin)
    if (whitelist.indexOf(origin) !== -1 || !origin) {
      console.log("Origin acceptable")
      callback(null, true)
    } else {
      console.log("Origin rejected")
      callback(new Error('Not allowed by CORS'))
    }
  }
}

app.use(express.json());

if (process.env.NODE_ENV === 'production') {
  // Serve any static files
  app.use(express.static(path.join(__dirname, 'client/build')));
// Handle React routing, return all requests to React app
  app.get('*', function(req, res) {
    res.sendFile(path.join(__dirname, 'client/build', 'index.html'));
  });
}

app.use(cors(corsOptions))
app.use('/', express.static('./public'));
//app.get('/', (req, res) => {
  //  res.send('this is home, good luck to us')
//});

app.use("/information", information); /*middle ware*/

app.use("/forms", forms); /*middle ware*/

app.use('/campaigns', campaigns);

app.use('/search', search);


const PORT = process.env.PORT || 4000;
app.listen(4000, () => console.log("Server is up and running :D"))






// PGUSER=postgres
// PGHOST=localhost
// PGDATABASE=SOS-racisme
// PGPASSWORD=1234
// PGPORT=5432
