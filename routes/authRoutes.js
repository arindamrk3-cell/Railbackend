const jwt=require('jsonwebtoken');
const User=require('../models/User');
const express=require('express');
const bcrypt=require('bcryptjs');
const router=express.Router();
router.post('/register',async(req,res)=>{
    try{
        const {name,phone,password}=req.body;
        if(!name || !phone || !password){
            return res.status(400).json({message:'Please enter all fields'});
        }
        const existingUser=await User.findOne({phone});
        if(existingUser){
            return res.status(400).json({message:"User already exists"});
        }
        const salt=await bcrypt.genSalt(10);
        const hashedpassword=await bcrypt.hash(password,salt);
        const user=new User({
            name,
            phone,
            password:hashedpassword
        });
        await user.save();
        console.log("User registered successfully");
        res.status(201).json({message:"User registered successfully"});

    }
    catch(error){
        console.error(error);
        return res.status(500).json({message:"server error"});
    }


});
router.post('/login',async(req,res)=>{
    try{
        const {phone,password}=req.body;
        const user=await User.findOne({phone});
        if(!user){
            console.log("user not exists");
            return res.status(400).json({message:"user not exists"});
        }
        const isMatch=await bcrypt.compare(password,user.password);
        if(!isMatch){
            console.log("invalid password");
            return res.status(400).json({ message: "Invalid credentials" });
        }
        const token=jwt.sign(
            {id:user.id},
            process.env.JWT_SECRET,
            {expiresIn:"7d"}
        );
        res.json({
            message:"Login successful",
            token,
            name:user.name,
            phone:user.phone
        });
    }
    catch(error)
    {
        console.error(error);
        return res.status(500).json({message:"server error"});
    }
});
module.exports=router;