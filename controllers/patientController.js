const { Patient } = require("../models");

// Create
exports.createPatient = async (req, res) => {
  try {
    const patient = await Patient.create(req.body);
    res.json(patient);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Read
exports.getPatients = async (req, res) => {
  try {
    const patients = await Patient.findAll();
    res.json(patients);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update
exports.updatePatient = async (req, res) => {
  try {
    const { id } = req.params;
    await Patient.update(req.body, { where: { id } });
    res.json({ message: "Patient updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete
exports.deletePatient = async (req, res) => {
  try {
    const { id } = req.params;
    await Patient.destroy({ where: { id } });
    res.json({ message: "Patient deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};