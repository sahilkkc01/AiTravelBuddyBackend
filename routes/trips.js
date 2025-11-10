// routes/trips.js
const express = require("express");
const router = express.Router();
const { generateTrip, getTrip } = require("../controllers/tripController");

router.post("/generate", generateTrip);
router.get("/:tripId", getTrip);

module.exports = router;
