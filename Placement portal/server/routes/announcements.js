const express = require('express');
const router = express.Router();
const {
  getAllAnnouncements,
  getAnnouncementById,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement
} = require('../controllers/announcementController');
const { auth, adminAuth } = require('../middleware/auth');

// Public routes
router.get('/', getAllAnnouncements);
router.get('/:id', auth, getAnnouncementById);

// Admin only routes
router.post('/', adminAuth, createAnnouncement);
router.put('/:id', adminAuth, updateAnnouncement);
router.delete('/:id', adminAuth, deleteAnnouncement);

module.exports = router;
