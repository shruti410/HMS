const express = require('express');
const router = express.Router();
const { addNurse } = require('../controllers/nurseController');

router.post('/add', addNurse); // Add nurse via admin

module.exports = router;