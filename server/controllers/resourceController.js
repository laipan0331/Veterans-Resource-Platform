const Resource = require('../models/Resource');

// @desc    Get all resources
// @route   GET /api/resources
exports.getResources = async (req, res) => {
  try {
    const { category, type, location } = req.query;
    const query = { isActive: true };

    if (category) query.category = category;
    if (type) query.type = type;
    if (location) query.location = location;

    const resources = await Resource.find(query).sort('-isPriority -createdAt');

    res.json({
      status: 'success',
      count: resources.length,
      data: { resources }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error fetching resources'
    });
  }
};

// @desc    Get single resource
// @route   GET /api/resources/:id
exports.getResource = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);

    if (!resource) {
      return res.status(404).json({
        status: 'error',
        message: 'Resource not found'
      });
    }

    // Increment view count
    resource.views += 1;
    await resource.save();

    res.json({
      status: 'success',
      data: { resource }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error fetching resource'
    });
  }
};

// @desc    Get resources by category
// @route   GET /api/resources/category/:category
exports.getResourcesByCategory = async (req, res) => {
  try {
    const resources = await Resource.find({
      category: req.params.category,
      isActive: true
    }).sort('-isPriority -createdAt');

    res.json({
      status: 'success',
      count: resources.length,
      data: { resources }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error fetching resources'
    });
  }
};

// @desc    Search resources
// @route   GET /api/resources/search/query
exports.searchResources = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q) {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide search query'
      });
    }

    const resources = await Resource.find({
      $text: { $search: q },
      isActive: true
    }).sort({ score: { $meta: 'textScore' } });

    res.json({
      status: 'success',
      count: resources.length,
      data: { resources }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error searching resources'
    });
  }
};

// @desc    Create resource
// @route   POST /api/resources
exports.createResource = async (req, res) => {
  try {
    const resourceData = {
      ...req.body,
      createdBy: req.user.id
    };

    const resource = await Resource.create(resourceData);

    res.status(201).json({
      status: 'success',
      data: { resource }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error creating resource'
    });
  }
};

// @desc    Update resource
// @route   PUT /api/resources/:id
exports.updateResource = async (req, res) => {
  try {
    const resource = await Resource.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!resource) {
      return res.status(404).json({
        status: 'error',
        message: 'Resource not found'
      });
    }

    res.json({
      status: 'success',
      data: { resource }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error updating resource'
    });
  }
};

// @desc    Delete resource
// @route   DELETE /api/resources/:id
exports.deleteResource = async (req, res) => {
  try {
    const resource = await Resource.findByIdAndDelete(req.params.id);

    if (!resource) {
      return res.status(404).json({
        status: 'error',
        message: 'Resource not found'
      });
    }

    res.json({
      status: 'success',
      message: 'Resource deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error deleting resource'
    });
  }
};

// @desc    Mark resource as helpful
// @route   POST /api/resources/:id/helpful
exports.markHelpful = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);

    if (!resource) {
      return res.status(404).json({
        status: 'error',
        message: 'Resource not found'
      });
    }

    // Check if veteran already marked as helpful
    const alreadyMarked = resource.helpful.users.includes(req.user.id);

    if (alreadyMarked) {
      // Remove from helpful
      resource.helpful.users = resource.helpful.users.filter(
        id => id.toString() !== req.user.id
      );
      resource.helpful.count = Math.max(0, resource.helpful.count - 1);
    } else {
      // Add to helpful
      resource.helpful.users.push(req.user.id);
      resource.helpful.count += 1;
    }

    await resource.save();

    res.json({
      status: 'success',
      data: { 
        helpful: resource.helpful.count,
        marked: !alreadyMarked
      }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error updating helpful count'
    });
  }
};
