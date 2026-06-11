const express = require('express');
const router = express.Router();
const {
  getAllStudents,
  getStudentById,
  getCurrentStudent,
  createStudent,
  updateStudent,
  deleteStudent,
  getPlacementStats
} = require('../controllers/studentController');
const { auth, adminAuth } = require('../middleware/auth');

// Public routes
router.get('/stats', getPlacementStats);

// Protected routes
router.get('/current', auth, getCurrentStudent);
router.get('/:id', auth, getStudentById);

// Admin only routes
router.get('/', adminAuth, getAllStudents);
router.post('/', adminAuth, createStudent);
router.put('/:id', adminAuth, updateStudent);
router.delete('/:id', adminAuth, deleteStudent);

module.exports = router;
