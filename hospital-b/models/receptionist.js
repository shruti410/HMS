const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const receptionistSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  shift: { type: String },
  password: { type: String, required: true }
});

receptionistSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

module.exports = mongoose.model('Receptionist', receptionistSchema);