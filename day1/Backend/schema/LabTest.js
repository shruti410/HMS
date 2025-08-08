// const mongoose = require('mongoose');

// const labTestSchema = new mongoose.Schema({
//   testName: String,
//   patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient' },
//   requestedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor' },
//   date: Date,
//   result: String,
//   uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
//   status: {
//     type: String,
//     enum: ['Pending', 'Completed'],
//     default: 'Pending'
//   }
// }, { timestamps: true });

// module.exports = mongoose.model('LabTest', labTestSchema);
