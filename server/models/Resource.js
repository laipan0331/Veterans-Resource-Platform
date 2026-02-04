const mongoose = require('mongoose');

const ResourceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide resource title'],
    trim: true
  },
  category: {
    type: String,
    enum: [
      'Healthcare',
      'Mental Health',
      'Housing',
      'Employment',
      'Education',
      'Benefits',
      'Legal Assistance',
      'Financial Support',
      'Family Services',
      'Crisis Support',
      'Disability Services',
      'Other'
    ],
    required: true
  },
  description: {
    type: String,
    required: [true, 'Please provide resource description']
  },
  type: {
    type: String,
    enum: ['Article', 'Guide', 'Video', 'Tool', 'Hotline', 'Program', 'Service'],
    required: true
  },
  content: {
    type: String
  },
  url: {
    type: String
  },
  contact: {
    phone: String,
    email: String,
    hours: String
  },
  eligibility: {
    type: String
  },
  location: {
    type: String,
    enum: ['National', 'State-Specific', 'Local', 'Online'],
    default: 'National'
  },
  targetAudience: [{
    type: String,
    enum: ['All Veterans', 'Combat Veterans', 'Disabled Veterans', 'Female Veterans', 'LGBTQ+ Veterans', 'Homeless Veterans', 'Senior Veterans']
  }],
  tags: [String],
  isPriority: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  },
  views: {
    type: Number,
    default: 0
  },
  helpful: {
    count: {
      type: Number,
      default: 0
    },
    users: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Veteran'
    }]
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Veteran'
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

// Text search index
ResourceSchema.index({ title: 'text', description: 'text', tags: 'text' });

// Update the updatedAt field before saving
ResourceSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Resource', ResourceSchema);
