const express = require("express");
const Station = require("../models/Station");

const router = express.Router();

router.get("/stations", async (req, res) => {

  try {

    const search = req.query.search;

    const stations = await Station.find({
      $or: [
        { name: { $regex: search, $options: "i" } },
        { code: { $regex: search, $options: "i" } }
      ]
    }).limit(10);

    res.json(stations);

  } catch (error) {

    console.error(error);
    res.status(500).json({ message: "Server error" });

  }

});

module.exports = router;