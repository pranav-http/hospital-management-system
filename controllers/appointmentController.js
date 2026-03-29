const { Appointment, Patient, Doctor } = require("../models");
const moment = require("moment");
const { getIO } = require("../config/socket");

// Create
exports.createAppointment = async (req, res) => {
  try {
    const { PatientId, DoctorId } = req.body;

    //pateint check karega
    const patient = await Patient.findByPk(PatientId);
    if (!patient) {
      return res.status(404).json({
        error: "Patient does not exist",
      });
    }

    //doctor check karega
    const doctor = await Doctor.findByPk(DoctorId);
    if (!doctor) {
      return res.status(404).json({
        error: "Doctor does not exist",
      });
    }

    //appointment create karega
    const appointment = await Appointment.create(req.body);

    //socket event emit karega jab naya appointment book hoga
    const io = getIO();
    io.emit("newAppointment", "New appointment booked!");

    console.log("Socket event emitted");

    res.json(appointment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// READ
exports.getAppointments = async (req, res) => {
  try {
    const data = await Appointment.findAll({
      include: [Patient, Doctor],
    });

    const formattedData = data.map((item) => {
      const obj = item.toJSON();

      return {
        ...obj,
        date: moment(obj.date).format("DD-MM-YYYY"),
        createdAt: moment(obj.createdAt).format("DD-MM-YYYY hh:mm A"),
        updatedAt: moment(obj.updatedAt).format("DD-MM-YYYY hh:mm A"),
      };
    });

    res.json(formattedData);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update
exports.updateAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    await Appointment.update(req.body, { where: { id } });
    res.json({ message: "Appointment updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete
exports.deleteAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    await Appointment.destroy({ where: { id } });
    res.json({ message: "Appointment deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};