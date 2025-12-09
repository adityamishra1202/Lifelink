const mongoose = require('mongoose');

const receiverSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    lowercase: true,
  },
  phone: {
    type: String,
    required: true,
  },
  bloodGroup: {
    type: String,
    required: true,
    enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
  },
  city: {
    type: String,
    required: true,
  },
  state: {
    type: String,
    required: true,
  },
  address: {
    type: String,
  },
  urgency: {
    type: String,
    enum: ['Low', 'Medium', 'High', 'Critical'],
    default: 'Medium',
  },
  unitsRequired: {
    type: Number,
    default: 1,
    min: 1,
  },
  hospitalName: {
    type: String,
  },
  patientName: {
    type: String,
  },
  relation: {
    type: String,
  },
  status: {
    type: String,
    enum: ['Pending', 'Matched', 'Fulfilled', 'Cancelled'],
    default: 'Pending',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Receiver', receiverSchema);

