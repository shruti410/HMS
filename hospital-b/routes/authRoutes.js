const express = require('express');
const router = express.Router();
const { login } = require('../controllers/authController');

router.post('/login', login); // Common login for doctor/nurse/receptionist

module.exports = router;