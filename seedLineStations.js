const mongoose = require("mongoose");
require("dotenv").config();

const Line = require("./models/Line");
const Station = require("./models/Station");
const LineStation = require("./models/LineStation");

mongoose.connect(process.env.MONGO_URI);

async function addStationsToLine(lineCode, stationData) {
  const line = await Line.findOne({ code: lineCode });

  if (!line) {
    console.log(`❌ Line not found: ${lineCode}`);
    return;
  }

  // Remove old stations for this line only
  await LineStation.deleteMany({ line: line._id });

  for (let i = 0; i < stationData.length; i++) {
    const station = await Station.findOne({ code: stationData[i].code });

    if (!station) {
      console.log(`❌ Station not found in DB: ${stationData[i].code}`);
      continue;
    }

    await LineStation.create({
      line: line._id,
      station: station._id,
      km: stationData[i].km,
      sequence: i + 1
    });
  }

  console.log(`✅ ${lineCode} stations added`);
}

async function seed() {
  try {
    // =========================
    // HWH → KGP MAIN LINE
    // =========================
    await addStationsToLine("HWH-KGP", [
      { code: "HWH", km: 0 },
      { code: "TPKR", km: 2 },
      { code: "SRC", km: 7 },
      { code: "MRGM", km: 10 },
      { code: "ADL", km: 12 },
      { code: "SEL", km: 15 },
      { code: "ABB", km: 17 },
      { code: "NALR", km: 20 },
      { code: "BVA", km: 24 },
      { code: "CGA", km: 27 },
      { code: "FLR", km: 29 },
      { code: "ULB", km: 32 },
      { code: "BSBP", km: 36 },
      { code: "KGY", km: 39 },
      { code: "BZN", km: 45 },
      { code: "GGTA", km: 47 },
      { code: "DTE", km: 50 },
      { code: "KIG", km: 55 },
      { code: "MCA", km: 58 },
      { code: "NDGJ", km: 61 },
      { code: "BOP", km: 63 },
      { code: "NPMR", km: 67 },
      { code: "PKU", km: 70 },
      { code: "BCK", km: 90 },
      { code: "MPD", km: 102 },
      { code: "JPR", km: 107 },
      { code: "KGP", km: 114 }
    ]);

    // =========================
    // SDAH → BONGAON LINE
    // =========================
    await addStationsToLine("SDAH-BNG", [
      { code: "SDAH", km: 0 },
      { code: "BNXR", km: 3 },
      { code: "DDJ", km: 6 },
      { code: "DDC", km: 9 },
      { code: "DGNR", km: 11 },
      { code: "BBT", km: 13 },
      { code: "BRPK", km: 14 },
      { code: "NBE", km: 16 },
      { code: "MMG", km: 17 },
      { code: "HHR", km: 20 },
      { code: "BT", km: 22 },
      { code: "BMG", km: 25 },
      { code: "BIRA", km: 33 },
      { code: "GUMA", km: 37 },
      { code: "ASKR", km: 40 },
      { code: "HB", km: 44 },
      { code: "GBG", km: 57 },
      { code: "TKNR", km: 62 },
      { code: "BNJ", km: 76 },
    ]);

    // =========================
    // SDAH → HASNABAD LINE
    // =========================
    await addStationsToLine("SDAH-HNB", [
      { code: "SDAH", km: 0 },
      { code: "BNXR", km: 3 },
      { code: "DDJ", km: 6 },
      { code: "DDC", km: 9 },
      { code: "DGNR", km: 11 },
      { code: "BBT", km: 13 },
      { code: "BRPK", km: 14 },
      { code: "NBE", km: 16 },
      { code: "MMG", km: 17 },
      { code: "HHR", km: 20 },
      { code: "BT", km: 22 },
      { code: "KZPR", km: 25 },
      { code: "KBGH", km: 28 },
      { code: "BHKA", km: 32 },
      { code: "SXC", km: 34 },
      { code: "BGRD", km: 36 },
      { code: "BSHT", km: 64 },
      { code: "TKF", km: 72 },
      { code: "HNB", km: 74 },
    ]);

    // =========================
    // SDAH → CANNING LINE
    // =========================
    await addStationsToLine("SDAH-CNG", [
      
      { code: "SDAH", km: 0 },   // Sealdah
      { code: "PQS",  km: 2 },   // Park Circus
      { code: "BLN",  km: 5 },   // Ballygunge Junction
      { code: "DHK",  km: 6 },   // Dhakuria
      { code: "JDP",  km: 7 },   // Jadavpur
      { code: "BGJT", km: 9 },  // Baghajatin
      { code: "NGRI", km: 11 },  // New Garia
      { code: "GIA",  km: 12 },  // Garia
      { code: "NRPR", km: 14 },  // Narendrapur
      { code: "SPR",  km: 16 },  // Sonarpur Junction
      { code: "BDYP", km: 19 },  // Bidyadharpur
      { code: "KLKR", km: 21 },  // Kalikapur
      
      { code: "GOF",  km: 31 },  // Ghutiari Sharif
     
      { code: "CG",   km: 45 }   // Canning
    ]);

    console.log("🚆 All line stations inserted successfully");
    process.exit();

  } catch (error) {
    console.error(error);
  }
}

seed();