const Doctor = require('../models/doctor');

exports.addDoctor = async (req, res) => {
  try {
    const { name, email, department, password } = req.body;

    const existing = await Doctor.findOne({ email });
    if (existing) return res.status(400).json({ message: 'Doctor already exists' });

    const newDoctor = new Doctor({ name, email, department, password });
    await newDoctor.save();
    res.status(201).json({ message: 'Doctor added successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};