const express = require('express');
const router = express.Router();
const JobOpening = require('../models/JobOpening');
const auth = require('../middleware/authMiddleware');

// GET /api/jobs
router.get('/', async (req, res) => {
  const jobs = await JobOpening.find().sort({ createdAt: -1 });
  res.json(jobs);
});

// POST /api/jobs (protected)
router.post('/', auth, async (req, res) => {
  const { companyName, role, description, location, package: pkg, logoUrl } = req.body;
  try {
    const job = new JobOpening({ companyName, role, description, location, package: pkg, logoUrl });
    await job.save();
    res.status(201).json(job);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: 'Invalid data' });
  }
});

module.exports = router;
