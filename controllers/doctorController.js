const { Doctor } = require("../models");

// Create
exports.createDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.create(req.body);
    res.json(doctor);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Read
exports.getDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.findAll();
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update
exports.updateDoctor = async (req, res) => {
  try {
    const { id } = req.params;
    await Doctor.update(req.body, { where: { id } });
    res.json({ message: "Doctor updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete
exports.deleteDoctor = async (req, res) => {
  try {
    const { id } = req.params;
    await Doctor.destroy({ where: { id } });
    res.json({ message: "Doctor deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};