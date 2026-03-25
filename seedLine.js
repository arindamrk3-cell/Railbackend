const mongoose = require("mongoose");
require("dotenv").config();

const Line = require("./models/Line");

mongoose.connect(process.env.MONGO_URI);

async function seed() {

  try {

    await Line.deleteMany({});

    const line = await Line.insertMany([
      {name: "Howrah - Kharagpur Main Line", code: "HWH-KGP"},
      { name: "Sealdah - Bongaon Line", code: "SDAH-BNG" },
      { name: "Sealdah - Hasnabad Line", code: "SDAH-HNB" },
      { name: "Sealdah - Canning Line", code: "SDAH-CNG" }
  ]);

    console.log("Line created:", line);

    process.exit();

  } catch (error) {
    console.error(error);
  }

}

seed();