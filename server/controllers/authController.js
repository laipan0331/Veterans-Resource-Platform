const { validationResult } = require('express-validator');
const Veteran = require('../models/Veteran');

// @desc    Register new veteran
// @route   POST /api/auth/register
exports.register = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ status: 'error', errors: errors.array() });
  }

  try {
    const { email, password, firstName, lastName, phone, dateOfBirth, serviceInfo } = req.body;

    // Check if veteran already exists
    let veteran = await Veteran.findOne({ email });
    if (veteran) {
      return res.status(400).json({
        status: 'error',
        message: 'Veteran with this email already exists'
      });
    }

    // Create new veteran
    veteran = new Veteran({
      email,
      password,
      firstName,
      lastName,
      phone,
      dateOfBirth,
      serviceInfo
    });

    await veteran.save();

    // Generate token
    const token = veteran.generateAuthToken();

    res.status(201).json({
      status: 'success',
      data: {
        token,
        veteran: {
          id: veteran._id,
          email: veteran.email,
          firstName: veteran.firstName,
          lastName: veteran.lastName,
          role: veteran.role
        }
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Server error during registration'
    });
  }
};

// @desc    Login veteran
// @route   POST /api/auth/login
exports.login = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ status: 'error', errors: errors.array() });
  }

  try {
    const { email, password } = req.body;

    // Find veteran and include password
    const veteran = await Veteran.findOne({ email }).select('+password');
    if (!veteran) {
      return res.status(401).json({
        status: 'error',
        message: 'Invalid credentials'
      });
    }

    // Check if account is active
    if (!veteran.isActive) {
      return res.status(401).json({
        status: 'error',
        message: 'Account is deactivated. Please contact support.'
      });
    }

    // Verify password
    const isMatch = await veteran.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        status: 'error',
        message: 'Invalid credentials'
      });
    }

    // Update last login
    veteran.lastLogin = Date.now();
    await veteran.save();

    // Generate token
    const token = veteran.generateAuthToken();

    res.json({
      status: 'success',
      data: {
        token,
        veteran: {
          id: veteran._id,
          email: veteran.email,
          firstName: veteran.firstName,
          lastName: veteran.lastName,
          role: veteran.role,
          profileComplete: veteran.profileComplete
        }
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Server error during login'
    });
  }
};

// @desc    Get current veteran
// @route   GET /api/auth/me
exports.getMe = async (req, res) => {
  try {
    const veteran = await Veteran.findById(req.user.id);
    res.json({
      status: 'success',
      data: { veteran }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error fetching profile'
    });
  }
};

// @desc    Update profile
// @route   PUT /api/auth/update-profile
exports.updateProfile = async (req, res) => {
  try {
    const veteran = await Veteran.findByIdAndUpdate(
      req.user.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    res.json({
      status: 'success',
      data: { veteran }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error updating profile'
    });
  }
};

// @desc    Change password
// @route   PUT /api/auth/change-password
exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const veteran = await Veteran.findById(req.user.id).select('+password');

    const isMatch = await veteran.comparePassword(currentPassword);
    if (!isMatch) {
      return res.status(401).json({
        status: 'error',
        message: 'Current password is incorrect'
      });
    }

    veteran.password = newPassword;
    await veteran.save();

    res.json({
      status: 'success',
      message: 'Password updated successfully'
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error changing password'
    });
  }
};

// @desc    Forgot password
// @route   POST /api/auth/forgot-password
exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const veteran = await Veteran.findOne({ email });

    if (!veteran) {
      return res.status(404).json({
        status: 'error',
        message: 'No account found with that email'
      });
    }

    // TODO: Implement email sending logic
    res.json({
      status: 'success',
      message: 'Password reset instructions sent to email'
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error processing password reset'
    });
  }
};
