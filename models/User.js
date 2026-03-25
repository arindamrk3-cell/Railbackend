const mongoose=require('mongoose');
const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true

    },
    phone:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
        unique:true
    },
    walletBalance:{
        type:Number,
        default:0
    }
},{timestamps:true});
module.exports=new mongoose.model('User',userSchema);