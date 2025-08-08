const bcrypt = require('bcrypt');
const Doctor = require('../models/doctor');
const Nurse = require('../models/nurse');
const Receptionist = require('../models/receptionist');

exports.login = async (req, res) => {
  const { email, password } = req.body;

  let user = null;
  let role = '';

  // Try each collection
  user = await Doctor.findOne({ email });
  if (user) role = 'doctor';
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

  // Return user role and email for frontend redirection
  res.status(200).json({ message: 'Login successful', role, email });
};