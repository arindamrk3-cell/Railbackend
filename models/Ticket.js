const mongoose=require('mongoose');
const ticketSchema=new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    ticketNumber: {
        type: String,
        unique: true,
        required: true
    },
    source: {
        type: String,
        required: true
    },
    destination: {
        type: String,
        required: true
    },
    distance: {
        type: Number,
        required: true
    },
    trainType: {
        type: String,
        required: true
    },
    classType: {
        type: String,
        required: true
    },
    fare: {
        type: Number,
        required: true
    },
    qrData: {
        type: String
    },
    status: {
        type: String,
        default: "active"
    },
    validUntil: {
        type: Date,
        required: true
    },
    status: {
        type: String,
        default: "active"
    },
    // ticketType: {
    // type: String, // single / return
    // required: true
    // },
    adults: {
        type: Number,
        default: 1
    },

    // children: {
    //     type: Number,
    //     default: 0
    // },

    kmDistance: {
        type: Number,
        required: true
    },
    journeyStartDeadline: {
        type: Date,
        required: true
    }

    // bookingTime: {
    //     type: Date,
    //     default: Date.now
    // }
    
},{timestamps:true});
module.exports=mongoose.model("Ticket",ticketSchema);