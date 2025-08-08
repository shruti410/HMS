const express = require('express');
const router = express.Router();
const { addReceptionist } = require('../controllers/receptionistController');

router.post('/add', addReceptionist); // Add receptionist via admin

module.exports = router;