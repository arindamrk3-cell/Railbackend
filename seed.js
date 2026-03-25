require('dotenv').config();
const mongoose = require('mongoose');
const FareSlab = require('./models/FareSlab');
const TrainType = require('./models/TrainType');

mongoose.connect(process.env.MONGO_URI)
.then(async () => {
    console.log("Connected for seeding...");

    await FareSlab.deleteMany({});
    await TrainType.deleteMany({});

    await FareSlab.insertMany([
        { minDistance: 0, maxDistance: 5, fare: 5 },
        { minDistance: 6, maxDistance: 10, fare: 10 },
        { minDistance: 11, maxDistance: 20, fare: 15 },
        { minDistance: 21, maxDistance: 50, fare: 30 },
        { minDistance: 51, maxDistance: 100, fare: 50 },
        { minDistance: 101, maxDistance: 200, fare: 90 },
        { minDistance: 201, maxDistance: 300, fare: 130 },
        { minDistance: 301, maxDistance: 500, fare: 180 }
    ]);

    await TrainType.insertMany([
        { name: "local", superfastCharge: 0 },
        { name: "express", superfastCharge: 15 }
    ]);

    console.log("Seeding completed 🚀");
    process.exit();
})
.catch(err => console.log(err));