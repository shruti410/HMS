const Receptionist = require('../models/receptionist');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'secret123';

exports.registerReceptionist = async (req, res) => {
  try {
    const { name, email, password, phone, gender, qualification, experience } = req.body;
    if (await Receptionist.findOne({ email })) return res.status(400).json({ message: 'Email already registered' });
    const receptionist = new Receptionist({ name, email, password, phone, gender, qualification, experience });
    await receptionist.save();
    res.status(201).json({ message: 'Receptionist registered successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Registration failed', error: err.message });
  }
};

exports.loginReceptionist = async (req, res) => {
  try {
    const { email, password } = req.body;
    const receptionist = await Receptionist.findOne({ email });
    if (!receptionist) return res.status(400).json({ message: 'Invalid email or password' });
    const isMatch = await bcrypt.compare(password, receptionist.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid email or password' });
    const token = jwt.sign({ id: receptionist._id, role: 'receptionist' }, JWT_SECRET, { expiresIn: '1h' });
    res.json({ message: 'Login successful', token, role: 'receptionist', receptionist });
  } catch (err) {
    res.status(500).json({ message: 'Login failed', error: err.message });
  }
};