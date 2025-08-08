const express = require('express');
const router = express.Router();
const { addDoctor } = require('../controllers/doctorController');

router.post('/add', addDoctor); // Add doctor via admin

module.exports = router;