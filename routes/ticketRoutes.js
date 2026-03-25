const express = require('express');
const protect = require('../miiddleware/authMiddleware');
const Ticket = require('../models/Ticket');
const Station = require("../models/Station");
const LineStation = require("../models/LineStation");
const calculateFare = require('../utils/calculateFare');
const formatDateTime = require('../utils/formatDate');
const QRCode = require('qrcode');
const router=express.Router();
router.post('/book-ticket',protect,async(req,res)=>{
    try{
        const {source,destination,classType}=req.body; 

        // find stations
        const sourceStation = await Station.findOne({ code: source });
        const destStation = await Station.findOne({ code: destination });
        if (!sourceStation || !destStation) {
            return res.status(404).json({ message: "Station not found" });
        }

        // find km positions
        const sourceLine = await LineStation.findOne({ station: sourceStation._id });
        const destLine = await LineStation.findOne({ station: destStation._id });

        if (!sourceLine || !destLine) {
            return res.status(404).json({ message: "Stations not on same line" });
        }

        // calculate distance
        const distance = Math.abs(destLine.km - sourceLine.km);



        const fare = await calculateFare(
            distance,
            "local",
            classType
        );


        const User = require('../models/User');
        // Check wallet balance
        const user = await User.findById(req.user.id);
            
        if (user.walletBalance < fare) {
            return res.status(400).json({ message: "Insufficient wallet balance" });
        }
        
        // Deduct fare
        user.walletBalance -= fare;
        await user.save();
        const trainType="local";
        let validUntil;
        if(trainType==="local"){
            validUntil=new Date(Date.now()+4 * 60 * 60 * 1000);
        }
        else{
            const now=new Date();
            validUntil=new Date(
                now.getFullYear(),
                now.getMonth(),
                now.getDate(),
                23, 59, 59
            );
        }

        const bookingTime=new Date();
        const journeyStartDeadline=new Date(
            bookingTime.getTime()+1*60*60*1000
        );
        // 🔹 Generate formatted ticket number FIRST
        const today = new Date();

        const day = String(today.getDate()).padStart(2, '0');
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const year = String(today.getFullYear()).slice(-2);

        const datePart = `${day}${month}${year}`;

        const startOfDay = new Date();
        startOfDay.setHours(0, 0, 0, 0);

        const endOfDay = new Date();
        endOfDay.setHours(23, 59, 59, 999);

        const dailyCount = await Ticket.countDocuments({
            createdAt: { $gte: startOfDay, $lte: endOfDay }
        });

        const serial = String(dailyCount + 1).padStart(4, '0');

        const ticketNumber = `UTS-${source}-${datePart}-${serial}`;
       console.log("Generated ticketNumber:", ticketNumber);
        const ticket=new Ticket({
            user:req.user.id,
            ticketNumber:ticketNumber,
            source,
            destination,
            kmDistance: distance,         //////route.distance, 
            distance: distance,           /////route.distance, 
            trainType: trainType,     /////route.trainType,
            classType,
            adults: 1,
            fare,
            validUntil,
            journeyStartDeadline
        });
        const qrString = JSON.stringify({
            ticketId: ticket.id,
            userId: req.user.id,
            source,
            destination,
            fare
        });
        const qrImage = await QRCode.toDataURL(qrString);
        ticket.qrData = qrImage;
        await ticket.save();
        console.log("Ticket Booked Successfully!!");

        res.status(201).json({
            message: "Ticket booked successfully 🚆",
            ticket:{
                ticketNumber: ticket.ticketNumber,
                source: ticket.source,
                destination: ticket.destination,
                classType: ticket.classType,
                kmDistance: ticket.kmDistance,
                fare: ticket.fare,
                adults: ticket.adults,
                bookingTime: formatDateTime(ticket.createdAt),
                journeyStartDeadline: formatDateTime(ticket.journeyStartDeadline),
                validUntil: formatDateTime(ticket.validUntil),
                status: ticket.status,
                qrData: ticket.qrData
            }
        });
    }
    catch(error){
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});
router.get('/my-ticket',protect,async (req,res)=>{
    try{
        const tickets=await Ticket.find({user:req.user.id})
        .sort({createdAt: -1});
        for(let ticket of tickets){
            if(ticket.validUntil<new Date() && ticket.status==="active"){
                ticket.status="expired";
                
            }
        }
        res.json({
            count:tickets.length,
            tickets
        });
    }
    catch(error){
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});
module.exports = router;