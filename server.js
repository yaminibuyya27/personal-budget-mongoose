const express = require('express');
const cors= require('cors');
const app = express();
const port = 3000;
const Budget = require('./models/budgetModel');
const connectDB = require('./config/db');

app.use(cors());
app.use(express.json());
connectDB();

app.use('/', express.static('public'));

app.get('/hello', (req, res) => {
   res.send("Hello world!"); 
});

// Fetch all the budget data from mongodb collection
app.get('/budget', async (req, res) => {
   try {
        const budgetData = await Budget.find({});
        res.json({ myBudget: budgetData });
    } catch (error) {
        res.status(500).json({ 
            error: 'Error fetching budget data',
            message: error.message 
        });
    }
});

// insert budget data into the mongodb collection
app.post('/budget', async (req, res) => {
   try {
        const newBudget = new Budget({
            title: req.body.title,
            budget: req.body.budget,
            color: req.body.color
        });
        const savedBudget = await newBudget.save();
        res.status(201).json(savedBudget);
    } catch (error) {
        res.status(400).json({ 
            error: 'Error creating budget item',
            message: error.message 
        });
    }
});

// for cors iam commenting and writing the other line of code
// app.listen(port, () => {
//     console.log(`Example app listening at http://localhost:${port}`)
// });
app.listen(port, () => {
    console.log(`API served  at http://localhost:${port}`)
});