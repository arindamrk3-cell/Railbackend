const mongoose = require("mongoose");
const Station = require("./models/Station");
require("dotenv").config();

mongoose.connect(process.env.MONGO_URI);
// ];
const stations = [
  // --- MAJOR TERMINALS & JUNCTIONS ---
  { name: "Howrah Junction", code: "HWH" },
  { name: "Tikiapara", code: "TPKR" },
  { name: " Maurigram", code: "MRGM" },
  { name: " Nalpur", code: "NALR" },
  { name: " Phuleswar", code: "FLR" },
  { name: " Bauria Jn", code: "BVA" },
  { name: " Chengel", code: "CGA" },
  { name: " Sankrall", code: "SEL" },

  { name: " Abada", code: "ABB" },

  { name: " Bir Shibpur", code: "BSBP" },
  { name: " Kulgachia", code: "KGY" },
  { name: " Ghoraghata", code: "GGTA" },
  { name: " Deulti", code: "DTE" },
  { name: " Kolaghat Goods", code: "KIG" },
  { name: " Nandahganja", code: "NDGJ" },
  { name: " Bhogpur", code: "BOP" },
  { name: " Narayan Pakuria", code: "NPMR" },
  { name: " Balichak", code: "BCK" },
  { name: " Madpur", code: "MPD" },
  { name: " Jakpur", code: "JPR" },

  { name: "Sealdah", code: "SDAH" },
  { name: "Kolkata (Chitpur)", code: "KOAA" },
  { name: "Shalimar", code: "SHM" },
  { name: "Santragachi Junction", code: "SRC" },
  { name: "Barddhaman Junction", code: "BWN" },
  { name: "Asansol Junction", code: "ASN" },
  { name: "New Jalpaiguri Junction", code: "NJP" },
  { name: "Kharagpur Junction", code: "KGP" },
  { name: "Bandel Junction", code: "BDC" },
  { name: "Naihati Junction", code: "NH" },
  { name: "Ranaghat Junction", code: "RHA" },
  { name: "Malda Town", code: "MLDT" },
  { name: "Durgapur", code: "DGR" },
  { name: "Bolpur Shantiniketan", code: "BHP" },
  { name: "Rampurhat Junction", code: "RPH" },
  { name: "Adra Junction", code: "ADRA" },
  { name: "Purulia Junction", code: "PRR" },
  { name: "Alipurduar Junction", code: "APDJ" },
  { name: "Siliguri Junction", code: "SGUJ" },

  // --- LOCAL & SUBURBAN (Kolkata/Barel/Sealdah Lines) ---
  { name: "Dum Dum Junction", code: "DDJ" },
  { name: "Bidhan Nagar Road", code: "BNXR" },
  { name: "Bhyabla Halt", code: "BHKA" },
  { name: "Basirhat", code: "BGRD" },
  { name: "Taki Road", code: "TKF" },

  { name: "Baghajatin", code: "BGJT" },

  { name: "Ballygunge Junction", code: "BLN" },
  { name: "Majerhat", code: "MJT" },
  { name: "Jadavpur", code: "JDP" },
  { name: "New Garia", code: "NGRI" },
  { name: "Garia", code: "GIA" },
  { name: "Narendrapur Halt", code: "NRPR" },
  { name: "Bidhyadharpur", code: "BDYP" },
  { name: "Kalikapur", code: "KLKR" },

  { name: "Gocharan", code: "GOF" },

  { name: "Sonarpur Junction", code: "SPR" },
  { name: "Baruipur Junction", code: "BRP" },
  { name: "Canning", code: "CG" },
  { name: "Diamond Harbour", code: "DH" },
  { name: "Barrackpore", code: "BP" },
  { name: "Sodpur", code: "SEP" },
  { name: "Agarpara", code: "AGP" },
  { name: "Barasat Junction", code: "BT" },
  { name: "Madhyamgram", code: "MMG" },
  { name: "Habra", code: "HB" },
  { name: "Bangaon Junction", code: "BNJ" },
  { name: "Basirhat", code: "BSHT" },
  { name: "Hasnabad", code: "HNB" },
  { name: "Dankuni Junction", code: "DKAE" },
  { name: "Uttarpara", code: "UPA" },
  { name: "Serampore", code: "SRP" },
  { name: "Sheoraphuli Junction", code: "SHE" },
  { name: "Chinsurah", code: "CNS" },
  { name: "Chandannagar", code: "CGR" },
  { name: "Tarakeswar", code: "TAK" },
  { name: "Bally", code: "BLY" },
  { name: "Belur", code: "BEQ" },
  { name: "Liluah", code: "LLH" },
  { name: "Andul", code: "ADL" },
  { name: "Uluberia", code: "ULB" },
  { name: "Bagnan", code: "BZN" },
  { name: "Mecheda", code: "MCA" },
  { name: "Panskura Junction", code: "PKU" },
  { name: "Tamluk", code: "TMZ" },
  { name: "Digha", code: "DGHA" },
  { name: "Haldia", code: "HLZ" },
  
  { name: "Dum Dum Cantt.", code: "DDC" },
  { name: "Durganagar", code: "DGNR" },
  { name: "Birati", code: "BBT" },
  { name: "Bisharpara Kodaliya", code: "BRPK" },
  { name: "New Barrackpore", code: "NBE" },
  { name: "Hridaypur", code: "HHR" },
  { name: "Bamangachhi", code: "BMG" },
  { name: "Duttapukur", code: "DTK" },
  { name: "Bira", code: "BIRA" },
  { name: "Guma", code: "GUMA" },
  { name: "Ashoknagar Road", code: "ASKR" },
  { name: "Machhalandapur", code: "MSL" },
  { name: "Gobardanga", code: "GBG" },
  { name: "Thakurnagar", code: "TKNR" },
  { name: "Bibhuti Bhushan Halt", code: "BNKA" },
  { name: "Kazipara", code: "KZPR" },
  { name: "Sondalia", code: "SXC" },
  { name: "Belyachandi", code: "BCOA" },
  { name: "Lefetiya", code: "LRO" },
  { name: "Karea Kadambagachhi", code: "KBGH" },
  { name: "Harua Road", code: "HRO" },
  { name: "Kankra Mirzanagar", code: "KMZA" },
  { name: "Malatipur", code: "MPE" },
  { name: "Ghoraras Ghona", code: "GGV" },
  { name: "Champapukur", code: "CQR" },
  { name: "Bhasila", code: "BSLA" },
  { name: "Taki Road", code: "TKRP" },
  { name: "Park Circus", code: "PQS" },
  { name: "Dhakuria", code: "DHK" },
  { name: "Jadabpur", code: "JDP" },
  { name: "Baghajatin", code: "BGJT" },
  { name: "New Garia", code: "NGRI" },
  { name: "Narendrapur", code: "NRPR" },
  { name: "Subhasgram", code: "SBGR" },
  { name: "Mallikpur", code: "MAK" },



  { name: "Kalikapur", code: "KLKR" },
  { name: "Champahati", code: "CHT" },
  { name: "Piali", code: "PLF" },
  { name: "Gourdaha Halt", code: "GQD" },
  
  { name: "Betberia Ghola", code: "BTPG" },
  { name: "Taldi", code: "TLX" },
  // --- NORTH & CENTRAL BENGAL ---
  { name: "Krishnanagar City Junction", code: "KNJ" },
  { name: "Lalgola", code: "LGL" },
  { name: "Berhampore Court", code: "BPC" },
  { name: "Azimganj Junction", code: "AZ" },
  { name: "Katwa Junction", code: "KWAE" },
  { name: "Sainthia Junction", code: "SNT" },
  { name: "Cooch Behar", code: "COB" },
  { name: "New Alipurduar", code: "NOQ" }
];

async function seed() {

  await Station.deleteMany({});
  await Station.insertMany(stations);

  console.log("Stations inserted");

  process.exit();

}

seed();