const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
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
    trim: true,
    default: 'Not provided'
  },
  company: {
    type: String,
    trim: true,
    default: ''
  },
  service: {
    type: String,
    enum: ['web-development', 'mobile-apps', 'cloud-solutions', 'ai-ml', 'ecommerce', 'data-analytics', 'other'],
    default: 'other'
  },
  message: {
    type: String,
    required: true
  },
  budget: {
    type: String,
    enum: ['<10k', '10k-25k', '25k-50k', '50k-100k', '100k+', 'not-specified'],
    default: 'not-specified'
  },
  timeline: {
    type: String,
    enum: ['immediate', '1-3-months', '3-6-months', '6+months', 'not-specified'],
    default: 'not-specified'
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
    enum: ['contact-page', 'popup', 'chatbot', 'referral', 'direct'],
    default: 'contact-page'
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

contactSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Contact', contactSchema);