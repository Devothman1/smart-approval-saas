const mongoose = require('mongoose');

const RequestSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['leave', 'expense', 'travel', 'procurement', 'permission'],
    required: true
  },
  title: String,
  description: String,
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  submittedBy: String, // userId
  submittedTo: String, // managerId
  companyId: String,
  formData: mongoose.Schema.Types.Mixed,
  comments: [{
    user: String,
    text: String,
    createdAt: Date
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Request', Request.js);
