const mongoose = require('mongoose');

const HiringChallengeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  companyName: { type: String, required: true },
  location: { type: String },
  description: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('HiringChallenge', HiringChallengeSchema);
