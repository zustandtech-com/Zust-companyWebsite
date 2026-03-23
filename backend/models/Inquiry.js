const mongoose = require('mongoose');

const inquirySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true
  },
  phone: {
    type: String,
    required: false,
    default: 'Not provided'
  },
  businessType: {
    type: String,
    enum: ['ecommerce', 'website', 'mobile-app', 'data-analytics', 'ai-ml', 'cloud', 'consulting', 'other'],
    required: true,
    default: 'other'
  },
  requirements: {
    type: String,
    default: ''
  },
  budget: {
    type: String,
    default: ''
  },
  timeline: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    enum: ['new', 'contacted', 'qualified', 'proposal', 'negotiation', 'done', 'payment-pending', 'payment-received', 'cancelled'],
    default: 'new'
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'partial', 'completed', 'refunded'],
    default: 'pending'
  },
  paymentAmount: {
    type: Number,
    default: 0
  },
  paymentDate: {
    type: Date
  },
  assignedTo: {
    type: String,
    default: 'unassigned'
  },
  notes: [{
    text: String,
    addedBy: String,
    date: { type: Date, default: Date.now }
  }],
  source: {
    type: String,
    enum: ['popup', 'landing-page', 'referral', 'social-media', 'other'],
    default: 'popup'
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

inquirySchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Inquiry', inquirySchema);