const Doctor = require('../models/doctor');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'secret123';

exports.registerDoctor = async (req, res) => {
  try {
    const { name, email, password, specialization, phone, gender, qualification, experience } = req.body;
    if (await Doctor.findOne({ email })) return res.status(400).json({ message: 'Email already registered' });
    const doctor = new Doctor({ name, email, password, specialization, phone, gender, qualification, experience });
    await doctor.save();
    res.status(201).json({ message: 'Doctor registered successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Registration failed', error: err.message });
  }
};

exports.loginDoctor = async (req, res) => {
  try {
    const { email, password } = req.body;
    const doctor = await Doctor.findOne({ email });
    if (!doctor) return res.status(400).json({ message: 'Invalid email or password' });
    const isMatch = await bcrypt.compare(password, doctor.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid email or password' });
    const token = jwt.sign({ id: doctor._id, role: 'doctor' }, JWT_SECRET, { expiresIn: '1h' });
    res.json({ message: 'Login successful', token, role: 'doctor', doctor });
  } catch (err) {
    res.status(500).json({ message: 'Login failed', error: err.message });
  }
};