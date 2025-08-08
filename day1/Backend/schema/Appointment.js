// const mongoose = require('mongoose');

// const appointmentSchema = new mongoose.Schema({
//   patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient' },
//   doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor' },
//   date: Date,
//   time: String,
//   status: {
//     type: String,
//     enum: ['Scheduled', 'Completed', 'Cancelled'],
//     default: 'Scheduled'
//   },
//   symptoms: String,
//   createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
// }, { timestamps: true });

// module.exports = mongoose.model('Appointment', appointmentSchema);
