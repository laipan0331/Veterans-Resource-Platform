const Provider = require('../models/Provider');

// @desc    Get all providers
// @route   GET /api/providers
exports.getProviders = async (req, res) => {
  try {
    const { specialty, type, acceptsVA, city, state } = req.query;
    const query = { isActive: true };

    if (specialty) query.specialties = specialty;
    if (type) query.type = type;
    if (acceptsVA) query.acceptsVA = acceptsVA === 'true';
    if (city) query['address.city'] = new RegExp(city, 'i');
    if (state) query['address.state'] = state;

    const providers = await Provider.find(query).sort('-rating.average');

    res.json({
      status: 'success',
      count: providers.length,
      data: { providers }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error fetching providers'
    });
  }
};

// @desc    Get single provider
// @route   GET /api/providers/:id
exports.getProvider = async (req, res) => {
  try {
    const provider = await Provider.findById(req.params.id);

    if (!provider) {
      return res.status(404).json({
        status: 'error',
        message: 'Provider not found'
      });
    }

    res.json({
      status: 'success',
      data: { provider }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error fetching provider'
    });
  }
};

// @desc    Search providers nearby
// @route   GET /api/providers/search/nearby
exports.searchNearby = async (req, res) => {
  try {
    const { longitude, latitude, distance = 25 } = req.query;

    if (!longitude || !latitude) {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide longitude and latitude'
      });
    }

    const providers = await Provider.find({
      location: {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(longitude), parseFloat(latitude)]
          },
          $maxDistance: distance * 1609.34 // Convert miles to meters
        }
      },
      isActive: true
    });

    res.json({
      status: 'success',
      count: providers.length,
      data: { providers }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error searching nearby providers'
    });
  }
};

// @desc    Create provider
// @route   POST /api/providers
exports.createProvider = async (req, res) => {
  try {
    const provider = await Provider.create(req.body);

    res.status(201).json({
      status: 'success',
      data: { provider }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error creating provider'
    });
  }
};

// @desc    Update provider
// @route   PUT /api/providers/:id
exports.updateProvider = async (req, res) => {
  try {
    const provider = await Provider.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!provider) {
      return res.status(404).json({
        status: 'error',
        message: 'Provider not found'
      });
    }

    res.json({
      status: 'success',
      data: { provider }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error updating provider'
    });
  }
};

// @desc    Delete provider
// @route   DELETE /api/providers/:id
exports.deleteProvider = async (req, res) => {
  try {
    const provider = await Provider.findByIdAndDelete(req.params.id);

    if (!provider) {
      return res.status(404).json({
        status: 'error',
        message: 'Provider not found'
      });
    }

    res.json({
      status: 'success',
      message: 'Provider deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error deleting provider'
    });
  }
};

// @desc    Add review to provider
// @route   POST /api/providers/:id/review
exports.addReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const provider = await Provider.findById(req.params.id);

    if (!provider) {
      return res.status(404).json({
        status: 'error',
        message: 'Provider not found'
      });
    }

    // Check if veteran already reviewed
    const existingReview = provider.reviews.find(
      r => r.veteran.toString() === req.user.id
    );

    if (existingReview) {
      return res.status(400).json({
        status: 'error',
        message: 'You have already reviewed this provider'
      });
    }

    provider.reviews.push({
      veteran: req.user.id,
      rating,
      comment
    });

    // Update average rating
    const totalRating = provider.reviews.reduce((acc, r) => acc + r.rating, 0);
    provider.rating.average = totalRating / provider.reviews.length;
    provider.rating.count = provider.reviews.length;

    await provider.save();

    res.status(201).json({
      status: 'success',
      data: { provider }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error adding review'
    });
  }
};
