// models/User.js
module.exports = (sequelize) => {
  const { DataTypes } = require("sequelize");
  const User = sequelize.define("User", {
    id: {
      type: DataTypes.STRING,
      primaryKey: true,
    },
    name: DataTypes.STRING,
    email: DataTypes.STRING,
    phone: DataTypes.STRING,
    subscription_plan: DataTypes.STRING,
  }, {
    tableName: "users",
    timestamps: true,
    underscored: true,
  });

  return User;
};
