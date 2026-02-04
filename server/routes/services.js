const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const serviceController = require('../controllers/serviceController');

// @route   GET /api/services
// @desc    Get all healthcare services
// @access  Public
router.get('/', serviceController.getServices);

// @route   GET /api/services/:id
// @desc    Get single service
// @access  Public
router.get('/:id', serviceController.getService);

// @route   GET /api/services/category/:category
// @desc    Get services by category
// @access  Public
router.get('/category/:category', serviceController.getServicesByCategory);

// @route   POST /api/services
// @desc    Create new service (admin only)
// @access  Private/Admin
router.post('/', protect, authorize('admin'), serviceController.createService);

// @route   PUT /api/services/:id
// @desc    Update service
// @access  Private/Admin
router.put('/:id', protect, authorize('admin'), serviceController.updateService);

// @route   DELETE /api/services/:id
// @desc    Delete service
// @access  Private/Admin
router.delete('/:id', protect, authorize('admin'), serviceController.deleteService);

module.exports = router;
