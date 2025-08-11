const express = require('express');
const router = express.Router();
const { registerReceptionist, loginReceptionist } = require('../controllers/receptionistController');

router.post('/register', registerReceptionist);
router.post('/login', loginReceptionist);

module.exports = router;