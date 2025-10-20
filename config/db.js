const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const mongoURL = 'mongodb://localhost:27017/personalBudgetDb';
        
        await mongoose.connect(mongoURL, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        
        console.log('Connected to the database PersonalBudgetDb');
    } catch (error) {
        console.error('Error connecting to database PersonalBudgetDb:', error);
        process.exit(1);
    }
};

module.exports = connectDB;