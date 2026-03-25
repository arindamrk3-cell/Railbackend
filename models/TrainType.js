const mongoose = require('mongoose');

const trainTypeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true
    },
    superfastCharge: {
        type: Number,
        default: 0
    }
});

module.exports = mongoose.model("TrainType", trainTypeSchema);