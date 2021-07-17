const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('this is home, good luck to us')
});

app.listen(3000, () => console.log("Server is up and running"))