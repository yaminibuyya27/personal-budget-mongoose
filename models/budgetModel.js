const mongoose = require('mongoose');

const budgetSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Title is required'],
        trim: true
    },
    budget: {
        type: Number,
        required: [true, 'Budget value is required'],
        min: [0, 'Budget must be a positive number']
    },
    color: {
        type: String,
        required: [true, 'Color is required'],
        validate: {
            validator: function(v) {
                return /^#[0-9A-Fa-f]{6}([0-9A-Fa-f]{2})?$/.test(v);
            },
            message: props => `${props.value} is not a valid hexadecimal color! Use format #RRGGBB (e.g., #ED4523)`
        },
        uppercase: true
    }
}, {
    collection: 'budget'
});

module.exports = mongoose.model('Budget', budgetSchema);