const Nurse = require('../models/nurse');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'secret123';

exports.registerNurse = async (req, res) => {
  try {
    const { name, email, password, phone, gender, qualification, experience } = req.body;
    if (await Nurse.findOne({ email })) return res.status(400).json({ message: 'Email already registered' });
    const nurse = new Nurse({ name, email, password, phone, gender, qualification, experience });
    await nurse.save();
    res.status(201).json({ message: 'Nurse registered successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Registration failed', error: err.message });
  }
};

exports.loginNurse = async (req, res) => {
  try {
    const { email, password } = req.body;
    const nurse = await Nurse.findOne({ email });
    if (!nurse) return res.status(400).json({ message: 'Invalid email or password' });
    const isMatch = await bcrypt.compare(password, nurse.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid email or password' });
    const token = jwt.sign({ id: nurse._id, role: 'nurse' }, JWT_SECRET, { expiresIn: '1h' });
    res.json({ message: 'Login successful', token, role: 'nurse', nurse });
  } catch (err) {
    res.status(500).json({ message: 'Login failed', error: err.message });
  }
};