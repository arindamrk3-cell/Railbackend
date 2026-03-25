const FareSlab = require('../models/FareSlab');
const TrainType = require('../models/TrainType');

const calculateFare = async (distance, trainTypeName, classType) => {
    // Find correct fare slab
    const slab = await FareSlab.findOne({
        minDistance: { $lte: distance },
        maxDistance: { $gte: distance }
    });

    if (!slab) {
        throw new Error("No fare slab found");
    }

    let fare = slab.fare;

    // Add train type charge (superfast etc)
    const trainType = await TrainType.findOne({ name: trainTypeName });
    if (!trainType) {
        throw new Error("Invalid train type");
    }

    fare += trainType.superfastCharge;

    // Class multiplier
    if (classType === "first") {
        fare = fare * 2;
    }

    return Math.ceil(fare);
};

module.exports = calculateFare;