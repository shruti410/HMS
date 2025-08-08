const Nurse = require('../models/nurse');

exports.addNurse = async (req, res) => {
  try {
    const { name, email, ward, password } = req.body;

    const existing = await Nurse.findOne({ email });
    if (existing) return res.status(400).json({ message: 'Nurse already exists' });

    const newNurse = new Nurse({ name, email, ward, password });
    await newNurse.save();
    res.status(201).json({ message: 'Nurse added successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};