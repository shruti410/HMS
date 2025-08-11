const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Admin = require('../models/admin');
const Doctor = require('../models/doctor');
const Nurse = require('../models/nurse');
const Receptionist = require('../models/receptionist');

const JWT_SECRET = process.env.JWT_SECRET || 'secret123'; // Use env variable for production

// Common login for admin, doctor, nurse, receptionist
exports.login = async (req, res) => {
  const { email, password } = req.body;
  let user = null;
  let role = '';

  // Try to find user in each collection
  user = await Admin.findOne({ email });
  if (user) role = 'admin';
  if (!user) {
    user = await Doctor.findOne({ email });
    if (user) role = 'doctor';
  }
  if (!user) {
    user = await Nurse.findOne({ email });
    if (user) role = 'nurse';
  }
  if (!user) {
    user = await Receptionist.findOne({ email });
    if (user) role = 'receptionist';
  }

  if (!user) {
    return res.status(400).json({ message: 'Invalid login credentials' });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json({ message: 'Invalid login credentials' });

  // Issue JWT and return role for frontend redirection
  const token = jwt.sign({ id: user._id, role }, JWT_SECRET, { expiresIn: '1h' });

  res.json({ message: 'Login successful', token, role, user });
};