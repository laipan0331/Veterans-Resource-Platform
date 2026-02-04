const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const providerController = require('../controllers/providerController');

// @route   GET /api/providers
// @desc    Get all healthcare providers
// @access  Public
router.get('/', providerController.getProviders);

// @route   GET /api/providers/:id
// @desc    Get single provider by ID
// @access  Public
router.get('/:id', providerController.getProvider);

// @route   GET /api/providers/search/nearby
// @desc    Search providers near location
// @access  Public
router.get('/search/nearby', providerController.searchNearby);

// @route   POST /api/providers
// @desc    Create new provider (admin only)
// @access  Private/Admin
router.post('/', protect, authorize('admin'), providerController.createProvider);

// @route   PUT /api/providers/:id
// @desc    Update provider
// @access  Private/Admin
router.put('/:id', protect, authorize('admin'), providerController.updateProvider);

// @route   DELETE /api/providers/:id
// @desc    Delete provider
// @access  Private/Admin
router.delete('/:id', protect, authorize('admin'), providerController.deleteProvider);

// @route   POST /api/providers/:id/review
// @desc    Add review to provider
// @access  Private
router.post('/:id/review', protect, providerController.addReview);

module.exports = router;
