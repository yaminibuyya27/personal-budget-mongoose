const express = require('express');
const cors= require('cors');
const app = express();
const port = 3000;


app.use(cors());

app.use('/', express.static('public'));

const budget = require('./data.json');

app.get('/hello', (req, res) => {
   res.send("Hello world!"); 
});

app.get('/budget', (req, res) => {
   res.json(budget); 
});
// for cors iam commenting and writing the other line of code
// app.listen(port, () => {
//     console.log(`Example app listening at http://localhost:${port}`)
// });
app.listen(port, () => {
    console.log(`API served  at http://localhost:${port}`)
});