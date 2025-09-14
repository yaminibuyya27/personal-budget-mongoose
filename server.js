const express = require('express');
const app = express();
const port = 3000;

app.use('/', express.static('public'));

const budget = {
    myBudget:[
{
    title: 'Accessories',
    budget: 890
},
{
    title: 'College Fee',
    budget: 2500
},
{
    title: 'Grocerries',
    budget: 190
},

]};

app.get('/hello', (req, res) => {
   res.send("Hello world!"); 
});

app.get('/budget', (req, res) => {
   res.json(budget); 
});

app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`)
});