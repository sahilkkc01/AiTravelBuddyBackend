module.exports = (sequelize) => {
  const { DataTypes } = require("sequelize");
  const Trip = sequelize.define(
    "Trip",
    {
      id: {
        type: DataTypes.STRING,
        primaryKey: true,
        defaultValue: () => `trip_${Date.now()}`,
      },
      user_id: {
        type: DataTypes.STRING,
        allowNull: true, // ✅ allow trips without a user for now
      },
      destination: DataTypes.STRING,
      start_date: DataTypes.DATEONLY,
      end_date: DataTypes.DATEONLY,
      mood: DataTypes.STRING,
      budget_level: DataTypes.STRING,
      generated_at: DataTypes.DATE,
      offline_pdf_url: DataTypes.STRING,
    },
    {
      tableName: "trips",
      timestamps: true,
      underscored: true,
    }
  );

  return Trip;
};
