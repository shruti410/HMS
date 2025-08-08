const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Patient = require('../models/patient');

const JWT_SECRET = 'secret123'; // Replace with env variable in production

// Signup
exports.registerPatient = async (req, res) => {
  try {
    const { name, email, age, gender, password } = req.body;

    const existingPatient = await Patient.findOne({ email });
    if (existingPatient) return res.status(400).json({ message: 'Email already registered' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newPatient = new Patient({ name, email, age, gender, password: hashedPassword });
    await newPatient.save();

    res.status(201).json({ message: 'Patient registered successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Registration failed', error: err.message });
  }
};

// Login
exports.loginPatient = async (req, res) => {
  try {
    const { email, password } = req.body;

    const patient = await Patient.findOne({ email });
    if (!patient) return res.status(400).json({ message: 'Invalid email or password' });

    const isMatch = await bcrypt.compare(password, patient.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid email or password' });

    const token = jwt.sign({ id: patient._id, role: 'patient' }, JWT_SECRET, { expiresIn: '1h' });

    res.json({ message: 'Login successful', token, patient });
  } catch (err) {
    res.status(500).json({ message: 'Login failed', error: err.message });
  }
};