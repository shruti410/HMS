// const mongoose = require('mongoose');

// const medicalRecordSchema = new mongoose.Schema({
//   patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient' },
//   doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor' },
//   date: Date,
//   diagnosis: String,
//   treatment: String,
//   vitals: {
//     bp: String,
//     pulse: Number
//   },
//   prescriptions: [
//     {
//       medicineId: { type: mongoose.Schema.Types.ObjectId, ref: 'Medicine' },
//       dosage: String,
//       duration: String
//     }
//   ],
//   attachedLabReports: [{ type: mongoose.Schema.Types.ObjectId, ref: 'LabTest' }]
// }, { timestamps: true });

// module.exports = mongoose.model('MedicalRecord', medicalRecordSchema);
