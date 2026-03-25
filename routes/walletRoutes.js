const express = require('express');
const protect = require('../miiddleware/authMiddleware');
const User = require('../models/User');
const router=express.Router();
router.post('/add-money',protect,async (req,res)=>{
    try{
        const {amount}=req.body;
        if (amount <= 0) {
            return res.status(400).json({ message: "Invalid amount" });
        }
        const user=await User.findById(req.user.id);
        user.walletBalance += amount;
        await user.save();
        res.json({
            message: "Money added successfully 💰",
            walletBalance: user.walletBalance
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});
router.get('/wallet',protect,async (req,res)=>{
    try{
        const user=await User.findById(req.user.id);
        res.json({
            walletBalance:user.walletBalance
        });
    }
    catch(error){
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});
module.exports = router;