const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const resourceController = require('../controllers/resourceController');

// @route   GET /api/resources
// @desc    Get all resources
// @access  Public
router.get('/', resourceController.getResources);

// @route   GET /api/resources/:id
// @desc    Get single resource
// @access  Public
router.get('/:id', resourceController.getResource);

// @route   GET /api/resources/category/:category
// @desc    Get resources by category
// @access  Public
router.get('/category/:category', resourceController.getResourcesByCategory);

// @route   GET /api/resources/search
// @desc    Search resources
// @access  Public
router.get('/search/query', resourceController.searchResources);

// @route   POST /api/resources
// @desc    Create new resource
// @access  Private/Admin
router.post('/', protect, authorize('admin'), resourceController.createResource);

// @route   PUT /api/resources/:id
// @desc    Update resource
// @access  Private/Admin
router.put('/:id', protect, authorize('admin'), resourceController.updateResource);

// @route   DELETE /api/resources/:id
// @desc    Delete resource
// @access  Private/Admin
router.delete('/:id', protect, authorize('admin'), resourceController.deleteResource);

// @route   POST /api/resources/:id/helpful
// @desc    Mark resource as helpful
// @access  Private
router.post('/:id/helpful', protect, resourceController.markHelpful);

module.exports = router;
