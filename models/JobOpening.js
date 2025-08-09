const mongoose = require('mongoose');

const JobOpeningSchema = new mongoose.Schema({
  companyName: { type: String, required: true },
  role: { type: String, required: true },
  description: { type: String, required: true },
  location: { type: String },
  package: { type: String },
  logoUrl: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('JobOpening', JobOpeningSchema);
