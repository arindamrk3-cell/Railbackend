const mongoose = require('mongoose');
const fareSlabSchema=new mongoose.Schema({
    minDistance: {
        type: Number,
        required: true
    },
    maxDistance: {
        type: Number,
        required: true
    },
    fare: {
        type: Number,
        required: true
    }
});
module.exports=mongoose.model('FareSlab',fareSlabSchema);