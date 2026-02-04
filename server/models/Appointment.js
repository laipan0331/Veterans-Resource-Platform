const mongoose = require('mongoose');

const AppointmentSchema = new mongoose.Schema({
  veteran: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Veteran',
    required: true
  },
  provider: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Provider',
    required: true
  },
  appointmentDate: {
    type: Date,
    required: [true, 'Please provide appointment date']
  },
  appointmentTime: {
    type: String,
    required: [true, 'Please provide appointment time']
  },
  duration: {
    type: Number,
    default: 30 // in minutes
  },
  type: {
    type: String,
    enum: ['In-Person', 'Telehealth', 'Phone'],
    default: 'In-Person'
  },
  purpose: {
    type: String,
    required: [true, 'Please provide purpose of appointment']
  },
  specialty: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['Scheduled', 'Confirmed', 'Completed', 'Cancelled', 'No-Show', 'Rescheduled'],
    default: 'Scheduled'
  },
  notes: {
    veteranNotes: String,
    providerNotes: String
  },
  reminderSent: {
    type: Boolean,
    default: false
  },
  reminderDate: Date,
  cancellationReason: String,
  cancelledBy: {
    type: String,
    enum: ['veteran', 'provider', 'system']
  },
  cancelledAt: Date,
  completedAt: Date,
  followUp: {
    required: {
      type: Boolean,
      default: false
    },
    scheduledDate: Date,
    notes: String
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

// Index for efficient querying
AppointmentSchema.index({ veteran: 1, appointmentDate: 1 });
AppointmentSchema.index({ provider: 1, appointmentDate: 1 });
AppointmentSchema.index({ status: 1 });

// Update the updatedAt field before saving
AppointmentSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Appointment', AppointmentSchema);
