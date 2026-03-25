const mongoose=require("mongoose");
const lineStationSchema=new mongoose.Schema({
    line:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Line"
    },
    station:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Station"
    },
    km:{
        type:Number,
        required:true
    },
    sequence:{
        type:Number,
        required:true
    }
});
module.exports=mongoose.model("LineStation",lineStationSchema);