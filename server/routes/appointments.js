const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const appointmentController = require('../controllers/appointmentController');

// @route   GET /api/appointments
// @desc    Get all appointments for logged-in veteran
// @access  Private
router.get('/', protect, appointmentController.getMyAppointments);

// @route   GET /api/appointments/:id
// @desc    Get single appointment
// @access  Private
router.get('/:id', protect, appointmentController.getAppointment);

// @route   POST /api/appointments
// @desc    Create new appointment
// @access  Private
router.post('/', protect, appointmentController.createAppointment);

// @route   PUT /api/appointments/:id
// @desc    Update appointment
// @access  Private
router.put('/:id', protect, appointmentController.updateAppointment);

// @route   PUT /api/appointments/:id/cancel
// @desc    Cancel appointment
// @access  Private
router.put('/:id/cancel', protect, appointmentController.cancelAppointment);

// @route   PUT /api/appointments/:id/reschedule
// @desc    Reschedule appointment
// @access  Private
router.put('/:id/reschedule', protect, appointmentController.rescheduleAppointment);

// @route   GET /api/appointments/upcoming
// @desc    Get upcoming appointments
// @access  Private
router.get('/filter/upcoming', protect, appointmentController.getUpcomingAppointments);

module.exports = router;
