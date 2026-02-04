const mongoose = require('mongoose');

const ProviderSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide provider name'],
    trim: true
  },
  type: {
    type: String,
    enum: ['Hospital', 'Clinic', 'Mental Health Center', 'Pharmacy', 'Specialist', 'VA Facility', 'Community Provider'],
    required: true
  },
  specialties: [{
    type: String,
    enum: [
      'Primary Care',
      'Mental Health',
      'PTSD Treatment',
      'Physical Therapy',
      'Cardiology',
      'Orthopedics',
      'Neurology',
      'Oncology',
      'Rehabilitation',
      'Emergency Care',
      'Dental',
      'Vision',
      'Audiology',
      'Prosthetics',
      'Women\'s Health',
      'Other'
    ]
  }],
  contact: {
    phone: {
      type: String,
      required: true
    },
    email: String,
    website: String,
    fax: String
  },
  address: {
    street: {
      type: String,
      required: true
    },
    city: {
      type: String,
      required: true
    },
    state: {
      type: String,
      required: true
    },
    zipCode: {
      type: String,
      required: true
    },
    country: {
      type: String,
      default: 'United States'
    }
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number],
      index: '2dsphere'
    }
  },
  services: [{
    name: String,
    description: String,
    cost: String,
    vaAccepted: Boolean
  }],
  acceptsVA: {
    type: Boolean,
    default: true
  },
  acceptsTricare: {
    type: Boolean,
    default: false
  },
  acceptsInsurance: [String],
  hours: {
    monday: { open: String, close: String },
    tuesday: { open: String, close: String },
    wednesday: { open: String, close: String },
    thursday: { open: String, close: String },
    friday: { open: String, close: String },
    saturday: { open: String, close: String },
    sunday: { open: String, close: String }
  },
  rating: {
    average: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    count: {
      type: Number,
      default: 0
    }
  },
  reviews: [{
    veteran: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Veteran'
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5
    },
    comment: String,
    date: {
      type: Date,
      default: Date.now
    }
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt field before saving
ProviderSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Provider', ProviderSchema);
