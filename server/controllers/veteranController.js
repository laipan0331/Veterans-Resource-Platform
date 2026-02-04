const Veteran = require('../models/Veteran');
const Appointment = require('../models/Appointment');

// @desc    Get all veterans
// @route   GET /api/veterans
exports.getAllVeterans = async (req, res) => {
  try {
    const veterans = await Veteran.find().select('-password');

    res.json({
      status: 'success',
      count: veterans.length,
      data: { veterans }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error fetching veterans'
    });
  }
};

// @desc    Get veteran by ID
// @route   GET /api/veterans/:id
exports.getVeteran = async (req, res) => {
  try {
    const veteran = await Veteran.findById(req.params.id).select('-password');

    if (!veteran) {
      return res.status(404).json({
        status: 'error',
        message: 'Veteran not found'
      });
    }

    // Ensure veteran can only view their own profile unless admin
    if (req.params.id !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to view this profile'
      });
    }

    res.json({
      status: 'success',
      data: { veteran }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error fetching veteran'
    });
  }
};

// @desc    Update veteran
// @route   PUT /api/veterans/:id
exports.updateVeteran = async (req, res) => {
  try {
    // Prevent password update through this route
    if (req.body.password) {
      delete req.body.password;
    }

    const veteran = await Veteran.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).select('-password');

    if (!veteran) {
      return res.status(404).json({
        status: 'error',
        message: 'Veteran not found'
      });
    }

    res.json({
      status: 'success',
      data: { veteran }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error updating veteran'
    });
  }
};

// @desc    Delete veteran
// @route   DELETE /api/veterans/:id
exports.deleteVeteran = async (req, res) => {
  try {
    const veteran = await Veteran.findById(req.params.id);

    if (!veteran) {
      return res.status(404).json({
        status: 'error',
        message: 'Veteran not found'
      });
    }

    // Soft delete by deactivating account
    veteran.isActive = false;
    await veteran.save();

    res.json({
      status: 'success',
      message: 'Account deactivated successfully'
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error deleting veteran'
    });
  }
};

// @desc    Get veteran's appointments
// @route   GET /api/veterans/:id/appointments
exports.getVeteranAppointments = async (req, res) => {
  try {
    if (req.params.id !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to view these appointments'
      });
    }

    const appointments = await Appointment.find({ veteran: req.params.id })
      .populate('provider', 'name type contact address')
      .sort('-appointmentDate');

    res.json({
      status: 'success',
      count: appointments.length,
      data: { appointments }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error fetching appointments'
    });
  }
};
