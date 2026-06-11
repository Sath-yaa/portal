const express = require('express');
const router = express.Router();
const {
  getAllEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent
} = require('../controllers/calendarController');
const { auth, adminAuth } = require('../middleware/auth');

// Public routes
router.get('/', getAllEvents);
router.get('/:id', auth, getEventById);

// Admin only routes
router.post('/', adminAuth, createEvent);
router.put('/:id', adminAuth, updateEvent);
router.delete('/:id', adminAuth, deleteEvent);

module.exports = router;
