// server.js
const app = require("./app");
const db = require("./models");
require("dotenv").config();

const PORT = process.env.PORT || 5000;

async function start() {
  try {
    await db.sequelize.authenticate();
    console.log("DB connection established.");
    // Sync (development) — in production use migrations
    await db.sequelize.sync({ alter: true }); // or { force: true } to reset
    console.log("DB synced.");

    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
}

start();
