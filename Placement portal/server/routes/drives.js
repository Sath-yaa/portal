const express = require('express');
const router = express.Router();
const {
  getAllDrives,
  getDriveById,
  createDrive,
  updateDrive,
  deleteDrive
} = require('../controllers/driveController');
const { auth, adminAuth } = require('../middleware/auth');

// Public routes
router.get('/', getAllDrives);
router.get('/:id', auth, getDriveById);

// Admin only routes
router.post('/', adminAuth, createDrive);
router.put('/:id', adminAuth, updateDrive);
router.delete('/:id', adminAuth, deleteDrive);

module.exports = router;
