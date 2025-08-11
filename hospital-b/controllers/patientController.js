const Patient = require('../models/patient');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'secret123';

// Patient registration
exports.registerPatient = async (req, res) => {
  try {
    const { name, email, age, gender, password } = req.body;
    const existingPatient = await Patient.findOne({ email });
    if (existingPatient) return res.status(400).json({ message: 'Email already registered' });

    // DO NOT hash password here! The model will do it.
    const newPatient = new Patient({
      name, email, age, gender, password });
    await newPatient.save();

    res.status(201).json({ message: 'Patient registered successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Registration failed', error: err.message });
  }
};

// Patient login
exports.loginPatient = async (req, res) => {
  try {
    const { email, password } = req.body;
    const patient = await Patient.findOne({ email });
    if (!patient) return res.status(400).json({ message: 'Invalid email or password' });

    // Compare plain password with hashed password in DB
    const isMatch = await bcrypt.compare(password, patient.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid email or password' });

    // Generate JWT for patient
    const token = jwt.sign({ id: patient._id, role: 'patient' }, JWT_SECRET, { expiresIn: '1h' });

    res.json({ message: 'Login successful', token, role: 'patient', patient });
  } catch (err) {
    res.status(500).json({ message: 'Login failed', error: err.message });
  }
};