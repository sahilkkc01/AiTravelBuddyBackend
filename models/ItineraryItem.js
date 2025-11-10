// models/ItineraryItem.js
module.exports = (sequelize) => {
  const { DataTypes } = require("sequelize");
  const ItineraryItem = sequelize.define("ItineraryItem", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    trip_id: DataTypes.STRING,
    day: DataTypes.INTEGER,
    time: DataTypes.STRING,
    title: DataTypes.STRING,
    description: DataTypes.TEXT,
    location: DataTypes.STRING,
    external_ref: DataTypes.STRING,
    price_estimate: DataTypes.STRING,
  }, {
    tableName: "itinerary_items",
    timestamps: true,
    underscored: true,
  });

  return ItineraryItem;
};
