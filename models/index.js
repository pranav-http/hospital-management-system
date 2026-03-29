const sequelize = require("../config/db");

const Patient = require("./patient");
const Doctor = require("./doctor");
const Appointment = require("./appointment");

Patient.hasMany(Appointment);
Doctor.hasMany(Appointment);

Appointment.belongsTo(Patient);
Appointment.belongsTo(Doctor);

module.exports = {
  sequelize,
  Patient,
  Doctor,
  Appointment,
};