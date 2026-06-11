const express = require('express');
const router = express.Router();
const { registerStudent, loginStudent, loginAdmin } = require('../controllers/authController');

// Public routes
router.post('/register', registerStudent);
router.post('/login/student', loginStudent);
router.post('/login/admin', loginAdmin);

module.exports = router;
