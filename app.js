// app.js
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
require("dotenv").config();

const tripsRouter = require("./routes/trips");
const paymentsRouter = require("./routes/payments");

const app = express();

app.use(cors());
app.use(bodyParser.json({ limit: "1mb" }));

app.get("/", (req, res) => res.send("AI Travel Buddy Backend"));

app.use("/api/v1/trips", tripsRouter);
app.use("/api/v1/payments", paymentsRouter);

module.exports = app;
