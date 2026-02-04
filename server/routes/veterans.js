const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const veteranController = require('../controllers/veteranController');

// @route   GET /api/veterans
// @desc    Get all veterans (admin only)
// @access  Private/Admin
router.get('/', protect, authorize('admin'), veteranController.getAllVeterans);

// @route   GET /api/veterans/:id
// @desc    Get veteran by ID
// @access  Private
router.get('/:id', protect, veteranController.getVeteran);

// @route   PUT /api/veterans/:id
// @desc    Update veteran profile
// @access  Private
router.put('/:id', protect, veteranController.updateVeteran);

// @route   DELETE /api/veterans/:id
// @desc    Delete veteran account
// @access  Private
router.delete('/:id', protect, veteranController.deleteVeteran);

// @route   GET /api/veterans/:id/appointments
// @desc    Get veteran's appointments
// @access  Private
router.get('/:id/appointments', protect, veteranController.getVeteranAppointments);

module.exports = router;
