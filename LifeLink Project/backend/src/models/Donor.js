const mongoose = require('mongoose');

const donorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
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
  dob: {
    type: Date,
    required: true,
  },
  lastDonated: {
    type: Date,
  },
  address: {
    type: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

//field to calculate age from dob
donorSchema.virtual('age').get(function () {
  if (!this.dob) return null;
  const ageDiff = Date.now() - this.dob.getTime();
  return Math.floor(ageDiff / (1000 * 60 * 60 * 24 * 365.25));
});

donorSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Donor', donorSchema);
