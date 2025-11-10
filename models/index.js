// models/index.js
const { Sequelize } = require("sequelize");
require("dotenv").config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 5432,
    dialect: "postgres",
    logging: false,
  }
);

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.User = require("./User")(sequelize);
db.Trip = require("./Trip")(sequelize);
db.ItineraryItem = require("./ItineraryItem")(sequelize);

// Associations
db.User.hasMany(db.Trip, { foreignKey: "user_id" });
db.Trip.belongsTo(db.User, { foreignKey: "user_id" });

db.Trip.hasMany(db.ItineraryItem, { foreignKey: "trip_id", as: "items" });
db.ItineraryItem.belongsTo(db.Trip, { foreignKey: "trip_id" });

module.exports = db;
