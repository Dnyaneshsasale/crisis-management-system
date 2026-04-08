const mongoose = require('mongoose');

const incidentSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a title'],
    trim: true,
  },
  description: {
    type: String,
  },
  type: {
    type: String,
    required: true,
    enum: ['flood', 'earthquake', 'fire', 'medical', 'food', 'water', 'shelter', 'other'],
  },
  urgency: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium',
  },
  status: {
    type: String,
    enum: ['open', 'in_progress', 'resolved'],
    default: 'open',
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      required: true,
    },
    coordinates: {
      type: [Number], // [lng, lat]
      required: true,
    },
  },
  address: {
    type: String,
  },
  reportedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  images: [String],
  upvotes: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: true,
});

// Indexes for performance
incidentSchema.index({ location: '2dsphere' });
incidentSchema.index({ urgency: 1 });
incidentSchema.index({ status: 1 });

module.exports = mongoose.model('Incident', incidentSchema);