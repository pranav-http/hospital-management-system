const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Appointment = sequelize.define("Appointment", {
  date: DataTypes.DATE,
  time: DataTypes.STRING,
});

module.exports = Appointment;