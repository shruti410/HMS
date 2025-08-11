const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');
const doctorRoutes = require('./routes/doctorRoutes');
const nurseRoutes = require('./routes/nurseRoutes');
const receptionistRoutes = require('./routes/receptionistRoutes');
const patientRoutes = require('./routes/patientRoutes');

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI || 'mongodb+srv://riti211204:NxlmPp3xc5qcJRn0@cluster0.zstgoff.mongodb.net/hospitaldb?retryWrites=true&w=majority&appName=Cluster0')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// Auth Routes (for admin login/register, etc)
app.use('/api/auth', authRoutes);

// Admin panel routes
app.use('/api/admin', adminRoutes);

// Doctor routes (admin can register, doctor can login)
app.use('/api/doctors', doctorRoutes);

// Nurse routes (admin can register, nurse can login)
app.use('/api/nurses', nurseRoutes);

// Receptionist routes (admin can register, receptionist can login)
app.use('/api/receptionists', receptionistRoutes);

// Patient routes (for patient login/registration etc)
app.use('/api/patient', patientRoutes);

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));