const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const VeteranSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: [true, 'Please provide first name'],
    trim: true
  },
  lastName: {
    type: String,
    required: [true, 'Please provide last name'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Please provide email'],
    unique: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email']
  },
  password: {
    type: String,
    required: [true, 'Please provide password'],
    minlength: 6,
    select: false
  },
  phone: {
    type: String,
    required: [true, 'Please provide phone number']
  },
  dateOfBirth: {
    type: Date,
    required: true
  },
  serviceInfo: {
    branch: {
      type: String,
      enum: ['Army', 'Navy', 'Air Force', 'Marine Corps', 'Coast Guard', 'Space Force'],
      required: true
    },
    rank: String,
    serviceStartDate: Date,
    serviceEndDate: Date,
    dischargeStatus: {
      type: String,
      enum: ['Honorable', 'General', 'Other Than Honorable', 'Bad Conduct', 'Dishonorable']
    },
    veteranIdNumber: {
      type: String,
      unique: true,
      sparse: true
    }
  },
  address: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: {
      type: String,
      default: 'United States'
    }
  },
  medicalInfo: {
    insuranceProvider: String,
    insuranceNumber: String,
    vaHealthcare: {
      type: Boolean,
      default: false
    },
    disabilities: [String],
    medications: [String],
    allergies: [String]
  },
  emergencyContact: {
    name: String,
    relationship: String,
    phone: String
  },
  role: {
    type: String,
    enum: ['veteran', 'admin'],
    default: 'veteran'
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  },
  profileComplete: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  lastLogin: Date
});

// Hash password before saving
VeteranSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Method to compare password
VeteranSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Method to generate JWT token
VeteranSchema.methods.generateAuthToken = function() {
  return jwt.sign(
    { id: this._id, email: this.email, role: this.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE || '7d' }
  );
};

module.exports = mongoose.model('Veteran', VeteranSchema);
