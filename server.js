require('dotenv').config();
const express = require('express');
const app = express();
const cors = require('cors');
app.use(cors());
app.use(express.json());
const mongoose = require('mongoose');
const connectDB=require('./config/db');
const authRoutes=require('./routes/authRoutes');
const protect=require('./miiddleware/authMiddleware');
const User = require('./models/User');
const ticketRoutes = require('./routes/ticketRoutes');
const walletRoutes=require('./routes/walletRoutes');
const stationRoutes=require("./routes/stationRoutes");
app.use('/api',authRoutes)
app.use('/api', ticketRoutes);
app.use('/api',walletRoutes);
app.use('/api',stationRoutes);
connectDB();
app.get('/api/profile',protect,(req,res)=>{
    res.json({
        message:"Protected route accessed",
        userId:req.user.id
    });

});
app.get("/", (req, res) => {
    res.send("UTS Backend Running 🚀");
});
const PORT=process.env.PORT || 5000
app.listen(PORT,"0.0.0.0", () => console.log(`Server running on port ${PORT}`));