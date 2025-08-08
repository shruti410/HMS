const Receptionist = require('../models/receptionist');

exports.addReceptionist = async (req, res) => {
  try {
    const { name, email, shift, password } = req.body;

    const existing = await Receptionist.findOne({ email });
    if (existing) return res.status(400).json({ message: 'Receptionist already exists' });

    const newReceptionist = new Receptionist({ name, email, shift, password });
    await newReceptionist.save();
    res.status(201).json({ message: 'Receptionist added successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};